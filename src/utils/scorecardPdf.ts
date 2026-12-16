import {
  formatOfficialAnswerKey,
  getQuestionNegativeMarks,
  getQuestionPositiveMarks,
  isAnswerCorrect,
  isQuestionAnswered,
  parseMultiSelection,
} from '../data/seedCatalog';
import type { ExamTest, Question, TestAttempt } from '../types/exam';
import type { ResolvedTestMetadata } from './examMetadata';
import {
  AttemptPerformanceAnalysis,
  formatSecondsShort,
} from './performanceAnalytics';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export interface ScorecardPdfInput {
  attempt: TestAttempt;
  test?: ExamTest;
  testMeta: ResolvedTestMetadata | null;
  testQuestions: Question[];
  analysis: AttemptPerformanceAnalysis;
  candidateName?: string;
  candidateEmail?: string;
}

type Rgb = readonly [number, number, number];
type FontKey = 'F1' | 'F2';
type TextAlign = 'left' | 'center' | 'right';

const MM = 72 / 25.4; // points per millimeter
const PAGE_W_MM = 210;
const PAGE_H_MM = 297;
const PAGE_W_PT = PAGE_W_MM * MM;
const PAGE_H_PT = PAGE_H_MM * MM;

const BRAND: Rgb = [15, 108, 189];
const HEADER_DARK: Rgb = [36, 52, 71];
const INK_1: Rgb = [36, 36, 36];
const INK_2: Rgb = [66, 66, 66];
const INK_3: Rgb = [97, 97, 97];
const WHITE: Rgb = [255, 255, 255];
const SURFACE: Rgb = [245, 247, 250];
const ZEBRA: Rgb = [250, 251, 253];
const BORDER: Rgb = [216, 224, 232];
const GREEN: Rgb = [16, 124, 16];
const AMBER: Rgb = [188, 75, 9];
const RED: Rgb = [197, 15, 31];

/**
 * Sanitize text to clean printable ASCII so standard Type1 Helvetica renders
 * crisply in every PDF reader with zero external font dependencies.
 */
function toPdfText(input: string | number | undefined | null): string {
  if (input === undefined || input === null) return '';
  return String(input)
    .replace(/[\u2013\u2014\u2212]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00B7/g, '|')
    .replace(/\u2192/g, '->')
    .replace(/\u2264/g, '<=')
    .replace(/\u2265/g, '>=')
    .replace(/\u00D7/g, 'x')
    .replace(/\u00B1/g, '+/-')
    .replace(/\u2713|\u2714/g, 'OK')
    .replace(/\u2717|\u2718/g, 'X')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapePdfString(str: string): string {
  return str.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function fmt(n: number): string {
  return Number(n.toFixed(2)).toString();
}

function rgbFill(c: Rgb): string {
  return `${fmt(c[0] / 255)} ${fmt(c[1] / 255)} ${fmt(c[2] / 255)} rg`;
}

function rgbStroke(c: Rgb): string {
  return `${fmt(c[0] / 255)} ${fmt(c[1] / 255)} ${fmt(c[2] / 255)} RG`;
}

/** Approximate Helvetica glyph width in mm for accurate alignment and wrapping. */
function measureTextMm(str: string, sizePt: number, font: FontKey): number {
  let units = 0;
  for (let i = 0; i < str.length; i += 1) {
    const ch = str[i];
    if ('ilI.,:;\'!| '.includes(ch)) units += 0.28;
    else if ('fjrt()[]{}-/'.includes(ch)) units += 0.35;
    else if ('MW@%'.includes(ch)) units += 0.88;
    else if (ch >= 'A' && ch <= 'Z') units += 0.68;
    else if (ch >= '0' && ch <= '9') units += 0.56;
    else if ('mw'.includes(ch)) units += 0.78;
    else units += 0.52;
  }
  const boldFactor = font === 'F2' ? 1.05 : 1.0;
  return (units * sizePt * boldFactor) / MM;
}

function truncateTextMm(str: string, maxWidthMm: number, sizePt: number, font: FontKey): string {
  if (measureTextMm(str, sizePt, font) <= maxWidthMm) return str;
  const ellipsis = '...';
  const ellipsisW = measureTextMm(ellipsis, sizePt, font);
  let out = '';
  for (let i = 0; i < str.length; i += 1) {
    const next = out + str[i];
    if (measureTextMm(next, sizePt, font) + ellipsisW > maxWidthMm) break;
    out = next;
  }
  return out.trimEnd() + ellipsis;
}

function wrapTextMm(str: string, maxWidthMm: number, sizePt: number, font: FontKey): string[] {
  const words = str.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (measureTextMm(candidate, sizePt, font) <= maxWidthMm) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [''];
}

/**
 * Lightweight, zero-dependency PDF 1.4 vector document builder.
 * Uses top-down millimeter coordinates and outputs a standards-compliant PDF binary.
 */
class SimplePdfDoc {
  private pages: string[][] = [[]];
  private currentPageIndex = 0;

  get pageCount(): number {
    return this.pages.length;
  }

  private get stream(): string[] {
    return this.pages[this.currentPageIndex];
  }

  addPage(): void {
    this.pages.push([]);
    this.currentPageIndex = this.pages.length - 1;
  }

  setPage(index: number): void {
    this.currentPageIndex = index;
  }

  fillRect(xMm: number, yMm: number, wMm: number, hMm: number, color: Rgb): void {
    const x = xMm * MM;
    const y = PAGE_H_PT - (yMm + hMm) * MM;
    this.stream.push(
      `${rgbFill(color)} ${fmt(x)} ${fmt(y)} ${fmt(wMm * MM)} ${fmt(hMm * MM)} re f`
    );
  }

  fillStrokeRect(
    xMm: number,
    yMm: number,
    wMm: number,
    hMm: number,
    fillColor: Rgb,
    strokeColor: Rgb,
    lineWidthMm = 0.22
  ): void {
    const x = xMm * MM;
    const y = PAGE_H_PT - (yMm + hMm) * MM;
    this.stream.push(
      `${rgbFill(fillColor)} ${rgbStroke(strokeColor)} ${fmt(lineWidthMm * MM)} w ${fmt(x)} ${fmt(y)} ${fmt(wMm * MM)} ${fmt(hMm * MM)} re B`
    );
  }

  line(x1Mm: number, y1Mm: number, x2Mm: number, y2Mm: number, color: Rgb, lineWidthMm = 0.25): void {
    const x1 = x1Mm * MM;
    const y1 = PAGE_H_PT - y1Mm * MM;
    const x2 = x2Mm * MM;
    const y2 = PAGE_H_PT - y2Mm * MM;
    this.stream.push(
      `${rgbStroke(color)} ${fmt(lineWidthMm * MM)} w ${fmt(x1)} ${fmt(y1)} m ${fmt(x2)} ${fmt(y2)} l S`
    );
  }

  text(
    raw: string,
    xMm: number,
    baselineYMm: number,
    opts: {
      font?: FontKey;
      size?: number;
      color?: Rgb;
      align?: TextAlign;
      maxWidthMm?: number;
    } = {}
  ): void {
    const font = opts.font ?? 'F1';
    const size = opts.size ?? 8.5;
    const color = opts.color ?? INK_1;
    const align = opts.align ?? 'left';
    let str = toPdfText(raw);
    if (opts.maxWidthMm && opts.maxWidthMm > 0) {
      str = truncateTextMm(str, opts.maxWidthMm, size, font);
    }
    const textWidthMm = measureTextMm(str, size, font);
    let drawXMm = xMm;
    if (align === 'right') drawXMm = xMm - textWidthMm;
    else if (align === 'center') drawXMm = xMm - textWidthMm / 2;

    const xPt = drawXMm * MM;
    const yPt = PAGE_H_PT - baselineYMm * MM;
    this.stream.push(
      `BT /${font} ${fmt(size)} Tf ${rgbFill(color)} 1 0 0 1 ${fmt(xPt)} ${fmt(yPt)} Tm (${escapePdfString(str)}) Tj ET`
    );
  }

  toUint8Array(): Uint8Array {
    const encoder = new TextEncoder();
    const parts: Uint8Array[] = [];
    const offsets: number[] = [0]; // object 0 is the free entry
    let byteCursor = 0;

    const pushAscii = (s: string) => {
      const bytes = encoder.encode(s);
      parts.push(bytes);
      byteCursor += bytes.length;
    };

    const pageCount = this.pages.length;
    // Object numbering:
    // 1: Catalog
    // 2: Pages
    // 3: Font F1 (Helvetica)
    // 4: Font F2 (Helvetica-Bold)
    // For each page i in 0..pageCount-1:
    //   pageObj = 5 + i * 2
    //   contentObj = 6 + i * 2
    const pageObjIds = Array.from({ length: pageCount }, (_, i) => 5 + i * 2);

    pushAscii('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

    const writeObject = (id: number, body: string) => {
      offsets[id] = byteCursor;
      pushAscii(`${id} 0 obj\n${body}\nendobj\n`);
    };

    writeObject(1, '<< /Type /Catalog /Pages 2 0 R >>');
    writeObject(
      2,
      `<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageCount} >>`
    );
    writeObject(
      3,
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'
    );
    writeObject(
      4,
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'
    );

    for (let i = 0; i < pageCount; i += 1) {
      const pageId = 5 + i * 2;
      const contentId = 6 + i * 2;
      const streamBody = this.pages[i].join('\n');
      const streamByteLen = encoder.encode(streamBody).length;

      writeObject(
        pageId,
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${fmt(PAGE_W_PT)} ${fmt(PAGE_H_PT)}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>`
      );
      writeObject(
        contentId,
        `<< /Length ${streamByteLen} >>\nstream\n${streamBody}\nendstream`
      );
    }

    const totalObjects = 4 + pageCount * 2;
    const xrefOffset = byteCursor;
    pushAscii(`xref\n0 ${totalObjects + 1}\n`);
    pushAscii('0000000000 65535 f \n');
    for (let id = 1; id <= totalObjects; id += 1) {
      pushAscii(`${String(offsets[id]).padStart(10, '0')} 00000 n \n`);
    }
    pushAscii(
      `trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
    );

    const totalLen = parts.reduce((acc, p) => acc + p.length, 0);
    const out = new Uint8Array(totalLen);
    let offset = 0;
    for (const p of parts) {
      out.set(p, offset);
      offset += p.length;
    }
    return out;
  }
}

interface TableColumn {
  header: string;
  widthMm: number;
  align?: TextAlign;
  bold?: boolean;
}

interface TableCell {
  text: string;
  color?: Rgb;
  bold?: boolean;
}

function formatDurationFull(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${hrs}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
  }
  return `${mins}m ${String(secs).padStart(2, '0')}s`;
}

function formatUserResponseForPdf(q: Question, chosen: number | string | undefined): string {
  if (!isQuestionAnswered(chosen)) return '--';
  if (q.questionType === 'numerical') {
    return toPdfText(String(chosen));
  }
  if (q.questionType === 'multi_mcq') {
    const picks = parseMultiSelection(chosen);
    if (picks.length === 0) return '--';
    return picks.map((i) => OPTION_LABELS[i] ?? String(i + 1)).join(', ');
  }
  if (typeof chosen === 'number' && chosen >= 0 && chosen < OPTION_LABELS.length) {
    return OPTION_LABELS[chosen];
  }
  return toPdfText(String(chosen));
}

function formatQuestionTypeShort(q: Question): string {
  if (q.questionType === 'numerical') return 'Numerical';
  if (q.questionType === 'multi_mcq') return 'Multi-MCQ';
  return 'MCQ';
}

function buildSafeFilename(title: string): string {
  const slug = toPdfText(title)
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 64);
  const dateStamp = new Date().toISOString().slice(0, 10);
  return `${slug || 'Exam'}_Scorecard_${dateStamp}.pdf`;
}

export function downloadScorecardPdf({
  attempt,
  test,
  testMeta,
  testQuestions,
  analysis,
  candidateName,
  candidateEmail,
}: ScorecardPdfInput): string {
  const doc = new SimplePdfDoc();
  const margin = 14;
  const contentW = PAGE_W_MM - margin * 2; // 182 mm
  const bottomLimit = PAGE_H_MM - 18;

  const { summary, subjects, chapters, weakChapters, strongChapters } = analysis;
  const generatedDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  // Top brand accent bar
  doc.fillRect(0, 0, PAGE_W_MM, 2.5, BRAND);

  // Header block
  let y = 11.5;
  doc.text('FAMRAL PRACTICE  |  DETAILED EXAM SCORECARD', margin, y, {
    font: 'F2',
    size: 8.5,
    color: BRAND,
  });
  doc.text(`Generated: ${generatedDate}`, PAGE_W_MM - margin, y, {
    font: 'F1',
    size: 8.5,
    color: INK_3,
    align: 'right',
  });

  y += 6.5;
  const titleLines = wrapTextMm(toPdfText(attempt.testTitle), contentW, 14.5, 'F2');
  for (const line of titleLines) {
    doc.text(line, margin, y, { font: 'F2', size: 14.5, color: INK_1 });
    y += 5.8;
  }

  // Candidate & Test specification line
  const metaParts: string[] = [];
  if (testMeta?.examName) metaParts.push(toPdfText(testMeta.examName));
  if (candidateName) {
    metaParts.push(
      `Candidate: ${toPdfText(candidateName)}${candidateEmail ? ` (${toPdfText(candidateEmail)})` : ''}`
    );
  }
  metaParts.push(
    `Duration: ${formatDurationFull(attempt.elapsedSeconds)}${test ? ` / ${test.durationMinutes}m` : ''}`
  );
  metaParts.push(`${summary.totalQuestions} Questions`);
  metaParts.push(`${summary.attemptRate}% Attempted`);

  const metaLines = wrapTextMm(metaParts.join('  |  '), contentW, 8.2, 'F1');
  y += 0.5;
  for (const line of metaLines) {
    doc.text(line, margin, y, { font: 'F1', size: 8.2, color: INK_3 });
    y += 4;
  }

  y += 1.5;
  doc.line(margin, y, PAGE_W_MM - margin, y, BORDER, 0.3);
  y += 5;

  // 1. 5-Column Executive Score Summary Strip
  const kpiGap = 2.5;
  const kpiW = (contentW - kpiGap * 4) / 5;
  const kpiH = 19.5;
  const kpiTiles: Array<{ label: string; value: string; sub: string; color: Rgb }> = [
    {
      label: 'NET SCORE',
      value: `${summary.netScore} / ${summary.maxScore}`,
      sub: `${summary.scorePercent}% (+${summary.grossPositiveMarks}/-${summary.negativeMarksLost})`,
      color: BRAND,
    },
    {
      label: 'ACCURACY',
      value: `${summary.accuracy}%`,
      sub: `${summary.correctCount} right / ${summary.correctCount + summary.incorrectCount} att.`,
      color: GREEN,
    },
    {
      label: 'RESPONSE SPLIT',
      value: `${summary.correctCount}C / ${summary.incorrectCount}W / ${summary.unansweredCount}S`,
      sub: `${summary.attemptRate}% attempt rate`,
      color: INK_1,
    },
    {
      label: 'AVG TIME / Q',
      value: formatSecondsShort(summary.avgTimePerQuestion),
      sub: `Total ${formatDurationFull(summary.elapsedSeconds)}`,
      color: INK_1,
    },
    {
      label: 'EST. STANDING',
      value: `${attempt.percentile}%ile`,
      sub: `Est. AIR #${attempt.rank.toLocaleString()}`,
      color: INK_1,
    },
  ];

  kpiTiles.forEach((tile, idx) => {
    const x = margin + idx * (kpiW + kpiGap);
    doc.fillStrokeRect(x, y, kpiW, kpiH, SURFACE, BORDER, 0.22);
    doc.text(tile.label, x + 2.4, y + 4.8, {
      font: 'F2',
      size: 6.5,
      color: INK_3,
      maxWidthMm: kpiW - 4.8,
    });
    doc.text(tile.value, x + 2.4, y + 11.4, {
      font: 'F2',
      size: 10,
      color: tile.color,
      maxWidthMm: kpiW - 4.8,
    });
    doc.text(tile.sub, x + 2.4, y + 16.5, {
      font: 'F1',
      size: 6.6,
      color: INK_3,
      maxWidthMm: kpiW - 4.8,
    });
  });

  y += kpiH + 7;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > bottomLimit) {
      doc.addPage();
      y = 16;
    }
  };

  const addSectionHeading = (heading: string, subtitle?: string) => {
    ensureSpace(22);
    doc.text(heading, margin, y, { font: 'F2', size: 10.5, color: INK_1 });
    y += 4.3;
    if (subtitle) {
      doc.text(subtitle, margin, y, {
        font: 'F1',
        size: 7.8,
        color: INK_3,
        maxWidthMm: contentW,
      });
      y += 4.2;
    }
  };

  const drawTable = (opts: {
    columns: TableColumn[];
    rows: TableCell[][];
    footerRow?: TableCell[];
    headFill: Rgb;
    fontSize?: number;
    rowHeightMm?: number;
  }) => {
    const { columns, rows, footerRow, headFill } = opts;
    const fontSize = opts.fontSize ?? 7.8;
    const headH = 6.8;
    const rowH = opts.rowHeightMm ?? 6.2;

    const drawHeaderRow = () => {
      doc.fillStrokeRect(margin, y, contentW, headH, headFill, headFill, 0.2);
      let cx = margin;
      for (const col of columns) {
        const align = col.align ?? 'left';
        const tx =
          align === 'right'
            ? cx + col.widthMm - 2
            : align === 'center'
            ? cx + col.widthMm / 2
            : cx + 2;
        doc.text(col.header, tx, y + headH - 2.2, {
          font: 'F2',
          size: fontSize,
          color: WHITE,
          align,
          maxWidthMm: col.widthMm - 4,
        });
        cx += col.widthMm;
      }
      y += headH;
    };

    ensureSpace(headH + rowH * 2);
    drawHeaderRow();

    rows.forEach((cells, rIdx) => {
      if (y + rowH > bottomLimit) {
        doc.addPage();
        y = 16;
        drawHeaderRow();
      }
      const bg = rIdx % 2 === 1 ? ZEBRA : WHITE;
      doc.fillStrokeRect(margin, y, contentW, rowH, bg, BORDER, 0.18);

      let cx = margin;
      columns.forEach((col, cIdx) => {
        if (cIdx > 0) {
          doc.line(cx, y, cx, y + rowH, BORDER, 0.15);
        }
        const cell = cells[cIdx] ?? { text: '' };
        const align = col.align ?? 'left';
        const tx =
          align === 'right'
            ? cx + col.widthMm - 2
            : align === 'center'
            ? cx + col.widthMm / 2
            : cx + 2;
        doc.text(cell.text, tx, y + rowH - 2, {
          font: cell.bold || col.bold ? 'F2' : 'F1',
          size: fontSize,
          color: cell.color ?? (col.bold ? INK_1 : INK_2),
          align,
          maxWidthMm: col.widthMm - 3.6,
        });
        cx += col.widthMm;
      });
      y += rowH;
    });

    if (footerRow) {
      if (y + rowH > bottomLimit) {
        doc.addPage();
        y = 16;
        drawHeaderRow();
      }
      doc.fillStrokeRect(margin, y, contentW, rowH + 0.4, SURFACE, BORDER, 0.22);
      let cx = margin;
      columns.forEach((col, cIdx) => {
        if (cIdx > 0) {
          doc.line(cx, y, cx, y + rowH + 0.4, BORDER, 0.15);
        }
        const cell = footerRow[cIdx] ?? { text: '' };
        const align = col.align ?? 'left';
        const tx =
          align === 'right'
            ? cx + col.widthMm - 2
            : align === 'center'
            ? cx + col.widthMm / 2
            : cx + 2;
        doc.text(cell.text, tx, y + rowH - 1.8, {
          font: 'F2',
          size: fontSize,
          color: cell.color ?? INK_1,
          align,
          maxWidthMm: col.widthMm - 3.6,
        });
        cx += col.widthMm;
      });
      y += rowH + 0.4;
    }

    y += 5.5;
  };

  // 2. Subject-Wise Performance Table
  addSectionHeading(
    '1. Subject-Wise Performance Breakdown',
    'Score, accuracy, negative marks lost, and pacing across each subject.'
  );

  drawTable({
    headFill: BRAND,
    fontSize: 7.8,
    rowHeightMm: 6.4,
    columns: [
      { header: 'Subject', widthMm: 34, bold: true },
      { header: 'Split (C/W/S)', widthMm: 25, align: 'center' },
      { header: 'Score', widthMm: 23, align: 'right', bold: true },
      { header: 'Score %', widthMm: 19, align: 'right' },
      { header: 'Accuracy', widthMm: 20, align: 'right' },
      { header: 'Neg. Lost', widthMm: 19, align: 'right' },
      { header: 'Avg / Q', widthMm: 20, align: 'right' },
      { header: 'Total Time', widthMm: 22, align: 'right' },
    ],
    rows: subjects.map((row) => [
      { text: row.subject },
      { text: `${row.correct} / ${row.incorrect} / ${row.unanswered}` },
      { text: `${row.score} / ${row.maxScore}` },
      { text: `${row.scorePercent}%` },
      { text: `${row.accuracy}%`, color: BRAND, bold: true },
      {
        text: row.negativeMarksLost > 0 ? `-${row.negativeMarksLost}` : '0',
        color: row.negativeMarksLost > 0 ? RED : INK_3,
      },
      { text: formatSecondsShort(row.avgTimeSec) },
      { text: formatSecondsShort(row.totalTimeSec) },
    ]),
    footerRow: [
      { text: 'Overall Total' },
      { text: `${summary.correctCount} / ${summary.incorrectCount} / ${summary.unansweredCount}` },
      { text: `${summary.netScore} / ${summary.maxScore}` },
      { text: `${summary.scorePercent}%` },
      { text: `${summary.accuracy}%`, color: BRAND },
      {
        text: summary.negativeMarksLost > 0 ? `-${summary.negativeMarksLost}` : '0',
        color: summary.negativeMarksLost > 0 ? RED : INK_1,
      },
      { text: formatSecondsShort(summary.avgTimePerQuestion) },
      { text: formatSecondsShort(summary.elapsedSeconds) },
    ],
  });

  // 3. Pacing Efficiency Audit Strip
  ensureSpace(18);
  const auditGap = 2.5;
  const auditW = (contentW - auditGap * 3) / 4;
  const auditH = 14.2;
  const auditItems: Array<{ label: string; value: string; color: Rgb }> = [
    {
      label: 'AVG TIME ON CORRECT',
      value: formatSecondsShort(summary.avgTimeCorrect),
      color: GREEN,
    },
    {
      label: 'AVG TIME ON WRONG',
      value: formatSecondsShort(summary.avgTimeWrong),
      color: RED,
    },
    {
      label: 'TIME ON WRONG + SKIPPED',
      value: formatSecondsShort(summary.wastedTimeSeconds),
      color: AMBER,
    },
    {
      label: 'SLOWEST QUESTION',
      value: summary.slowestQuestion
        ? `${summary.slowestQuestion.label} (${formatSecondsShort(summary.slowestQuestion.seconds)})`
        : '--',
      color: INK_1,
    },
  ];

  auditItems.forEach((item, idx) => {
    const x = margin + idx * (auditW + auditGap);
    doc.fillStrokeRect(x, y, auditW, auditH, SURFACE, BORDER, 0.2);
    doc.text(item.label, x + 2.4, y + 4.7, {
      font: 'F2',
      size: 6.3,
      color: INK_3,
      maxWidthMm: auditW - 4.8,
    });
    doc.text(item.value, x + 2.4, y + 10.8, {
      font: 'F2',
      size: 9.2,
      color: item.color,
      maxWidthMm: auditW - 4.8,
    });
  });

  y += auditH + 7;

  // 4. Chapter-Wise Mastery Breakdown
  if (chapters.length > 0) {
    addSectionHeading(
      '2. Chapter-Wise Mastery & Syllabus Breakdown',
      `Priority revision chapters (<75% accuracy): ${weakChapters.length}  |  Strong chapters (75%+ accuracy): ${strongChapters.length}`
    );

    drawTable({
      headFill: HEADER_DARK,
      fontSize: 7.2,
      rowHeightMm: 5.8,
      columns: [
        { header: 'Chapter', widthMm: 38, bold: true },
        { header: 'Subject', widthMm: 22 },
        { header: 'Syllabus Unit', widthMm: 44 },
        { header: 'C/W/S', widthMm: 16, align: 'center' },
        { header: 'Score', widthMm: 16, align: 'right' },
        { header: 'Acc.', widthMm: 13, align: 'right' },
        { header: 'Avg/Q', widthMm: 14, align: 'right' },
        { header: 'Mastery', widthMm: 19, align: 'center', bold: true },
      ],
      rows: chapters.map((ch) => {
        const statusColor =
          ch.status === 'Strong'
            ? GREEN
            : ch.status === 'Developing'
            ? AMBER
            : ch.status === 'Weak'
            ? RED
            : INK_3;
        return [
          { text: ch.chapter },
          { text: ch.subject },
          { text: `${ch.syllabusTrack} - ${ch.syllabusUnit}` },
          { text: `${ch.correct}/${ch.incorrect}/${ch.unanswered}` },
          { text: `${ch.score}/${ch.maxScore}` },
          { text: ch.attempted > 0 ? `${ch.accuracy}%` : '--' },
          { text: formatSecondsShort(ch.avgTimeSec) },
          { text: ch.status, color: statusColor, bold: true },
        ];
      }),
    });
  }

  // 5. Question-by-Question Response Sheet & Official Answer Key
  if (testQuestions.length > 0) {
    addSectionHeading(
      '3. Question-by-Question Response Sheet & Official Key',
      'Complete audit of your responses, official answer key, marks awarded, and time spent per question.'
    );

    drawTable({
      headFill: BRAND,
      fontSize: 7,
      rowHeightMm: 5.5,
      columns: [
        { header: 'Q#', widthMm: 11, bold: true },
        { header: 'Subject', widthMm: 21 },
        { header: 'Chapter', widthMm: 44 },
        { header: 'Type', widthMm: 18 },
        { header: 'Your Ans', widthMm: 19, align: 'center' },
        { header: 'Official Key', widthMm: 21, align: 'center' },
        { header: 'Status', widthMm: 18, align: 'center', bold: true },
        { header: 'Marks', widthMm: 14, align: 'right', bold: true },
        { header: 'Time', widthMm: 16, align: 'right' },
      ],
      rows: testQuestions.map((q, idx) => {
        const chosen = attempt.answers[q.id];
        const answered = isQuestionAnswered(chosen);
        const correct = isAnswerCorrect(q, chosen);
        const qPos = getQuestionPositiveMarks(q, test);
        const qNeg = getQuestionNegativeMarks(q, test);
        const marksAwarded = q.isDropped ? qPos : !answered ? 0 : correct ? qPos : -qNeg;
        const outcomeLabel = q.isDropped
          ? 'Dropped'
          : !answered
          ? 'Skipped'
          : correct
          ? 'Correct'
          : 'Incorrect';
        const outcomeColor =
          outcomeLabel === 'Correct' || outcomeLabel === 'Dropped'
            ? GREEN
            : outcomeLabel === 'Incorrect'
            ? RED
            : INK_3;
        const marksColor = marksAwarded > 0 ? GREEN : marksAwarded < 0 ? RED : INK_3;
        const timeSec = attempt.questionTimes[q.id] || 0;

        return [
          { text: `Q${idx + 1}` },
          { text: q.subject },
          { text: q.chapter },
          { text: formatQuestionTypeShort(q) },
          { text: formatUserResponseForPdf(q, chosen) },
          { text: formatOfficialAnswerKey(q) },
          { text: outcomeLabel, color: outcomeColor, bold: true },
          {
            text: marksAwarded > 0 ? `+${marksAwarded}` : String(marksAwarded),
            color: marksColor,
            bold: true,
          },
          { text: formatSecondsShort(timeSec) },
        ];
      }),
    });
  }

  // Stamp page footers across all pages
  const totalPages = doc.pageCount;
  const footerTitle = toPdfText(attempt.testTitle).slice(0, 68);
  for (let i = 0; i < totalPages; i += 1) {
    doc.setPage(i);
    doc.line(margin, PAGE_H_MM - 11.5, PAGE_W_MM - margin, PAGE_H_MM - 11.5, BORDER, 0.22);
    doc.text(`Famral Practice  |  ${footerTitle}`, margin, PAGE_H_MM - 7.5, {
      font: 'F1',
      size: 7.4,
      color: INK_3,
    });
    doc.text(`Page ${i + 1} of ${totalPages}`, PAGE_W_MM - margin, PAGE_H_MM - 7.5, {
      font: 'F1',
      size: 7.4,
      color: INK_3,
      align: 'right',
    });
  }

  const pdfBytes = doc.toUint8Array();
  const blob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const filename = buildSafeFilename(attempt.testTitle);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  return filename;
}
