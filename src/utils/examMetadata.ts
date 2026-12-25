import { DifficultyLevel, Exam, ExamTest, Question, QuestionType, SyllabusTrack } from '../types/exam';
import {
  getQuestionNegativeMarks,
  getQuestionPositiveMarks,
} from '../data/seedCatalog';
import { ResolvedSyllabusMapping, resolveSyllabusMapping } from '../data/jeeSyllabus';
import { resolveBitsatSyllabusUnit } from '../data/bitsatSyllabus';

export interface ResolvedQuestionMetadata {
  examId: string;
  examName: string;
  examShortName: string;
  subject: string;
  chapter: string;
  topic: string;
  section: string;
  questionType: QuestionType;
  questionTypeLabel: string;
  difficulty: DifficultyLevel;
  positiveMarks: number;
  negativeMarks: number;
  markingRule: string;
  markingRuleDetailed: string;
  isPyq: boolean;
  source: string;
  year?: number;
  sourceAndYear: string;
  syllabus: ResolvedSyllabusMapping;
}

export interface ResolvedTestMetadata {
  examId: string;
  examName: string;
  examShortName: string;
  testTypeLabel: string;
  subjects: string[];
  subjectSummary: string;
  chapters: string[];
  chapterSummary: string;
  topics: string[];
  topicSummary: string;
  questionCount: number;
  questionTypeBreakdown: string;
  difficulty: DifficultyLevel;
  positiveMarks: number;
  negativeMarks: number;
  totalMarks: number;
  markingRule: string;
  markingRuleDetailed: string;
  isPyq: boolean;
  source: string;
  year?: number;
  sourceAndYear: string;
  syllabusTrack: SyllabusTrack;
  syllabusLabel: string;
}

function getExamDisplay(examId: string, exams: Exam[]): { name: string; shortName: string } {
  const found = exams.find((e) => e.id === examId);
  if (found) {
    return { name: found.name, shortName: found.shortName };
  }
  if (examId.toLowerCase().includes('bitsat')) {
    return { name: 'BITSAT 2027', shortName: 'BITSAT' };
  }
  if (examId.toLowerCase().includes('adv')) {
    return { name: 'JEE Advanced', shortName: 'JEE Adv' };
  }
  if (examId.toLowerCase().includes('main')) {
    return { name: 'JEE Main', shortName: 'JEE Main' };
  }
  return { name: 'Competitive Exam', shortName: examId };
}

export function formatQuestionTypeLabel(q: Pick<Question, 'questionType' | 'questionFormatLabel'>): string {
  if (q.questionFormatLabel && q.questionFormatLabel.trim().length > 0) {
    return q.questionFormatLabel.trim();
  }
  if (q.questionType === 'numerical') return 'Numerical Value';
  if (q.questionType === 'multi_mcq') return 'One or More Correct MCQ';
  return 'Single Choice MCQ';
}

export function formatMarkingRule(positive: number, negative: number): {
  short: string;
  detailed: string;
} {
  const negText = negative > 0 ? `-${negative}` : '0';
  const short = `+${positive} / ${negText}`;
  const detailed =
    negative > 0
      ? `+${positive} correct, -${negative} wrong, 0 skipped`
      : `+${positive} correct, no negative marking`;
  return { short, detailed };
}

function extractShiftOrPaper(title: string): string | null {
  // Matches e.g. "4 Apr Shift 1", "22 Jan Shift 2", "Paper 1", "Paper 2"
  const shiftMatch = title.match(/\b(\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+Shift\s*\d)\b/i);
  if (shiftMatch) return shiftMatch[1];
  const paperMatch = title.match(/\b(Paper\s*[12])\b/i);
  if (paperMatch) return paperMatch[1];
  return null;
}

export function resolveQuestionSource(
  q: Question,
  parentTest: ExamTest | undefined,
  examName: string
): { isPyq: boolean; source: string; year?: number; sourceAndYear: string } {
  const year = q.year ?? parentTest?.year;
  const isPyq =
    parentTest?.type === 'pyq' ||
    Boolean(q.source && /pyq|nta|iit|official|shift|paper/i.test(q.source)) ||
    Boolean(q.testId && /pyq|shift|paper/i.test(q.testId)) ||
    (Boolean(year) && !parentTest);

  if (q.source && q.source.trim().length > 0) {
    const cleanSource = q.source.trim();
    const hasYear = year ? cleanSource.includes(String(year)) : false;
    return {
      isPyq,
      source: cleanSource,
      year,
      sourceAndYear: year && !hasYear ? `${cleanSource} · ${year}` : cleanSource,
    };
  }

  if (parentTest?.source && parentTest.source.trim().length > 0) {
    const cleanSource = parentTest.source.trim();
    const hasYear = year ? cleanSource.includes(String(year)) : false;
    return {
      isPyq,
      source: cleanSource,
      year,
      sourceAndYear: year && !hasYear ? `${cleanSource} · ${year}` : cleanSource,
    };
  }

  const isAdv = q.examId.toLowerCase().includes('adv');

  if (isPyq) {
    const body = isAdv ? 'IIT Official PYQ' : 'NTA Official PYQ';
    const shiftOrPaper = parentTest ? extractShiftOrPaper(parentTest.title) : null;
    const source = shiftOrPaper ? `${body} (${shiftOrPaper})` : `${body} (${examName})`;
    const sourceAndYear = year ? `${source} · ${year}` : source;
    return { isPyq: true, source, year, sourceAndYear };
  }

  const source = parentTest
    ? `Famral Practice · ${parentTest.type === 'mock_subject' ? 'Subject Drill' : 'Full-Length Mock'}`
    : 'Famral Curated Practice Bank';
  const sourceAndYear = year ? `${source} · ${year}` : source;
  return { isPyq: false, source, year, sourceAndYear };
}

export function resolveQuestionMetadata(
  q: Question,
  exams: Exam[],
  tests: ExamTest[]
): ResolvedQuestionMetadata {
  const parentTest = q.testId ? tests.find((t) => t.id === q.testId) : undefined;
  const { name: examName, shortName: examShortName } = getExamDisplay(q.examId, exams);
  const questionType: QuestionType = q.questionType ?? 'mcq';
  const questionTypeLabel = formatQuestionTypeLabel(q);
  const positiveMarks = getQuestionPositiveMarks(q, parentTest);
  const negativeMarks = getQuestionNegativeMarks(q, parentTest);
  const { short: markingRule, detailed: markingRuleDetailed } = formatMarkingRule(
    positiveMarks,
    negativeMarks
  );
  const sourceInfo = resolveQuestionSource(q, parentTest, examName);
  const isBitsatQ =
    q.examId.toLowerCase().includes('bitsat') || q.syllabusTrack === 'BITSAT';
  const syllabus = isBitsatQ
    ? resolveBitsatSyllabusUnit({
        subject: q.subject,
        chapter: q.chapter,
        topic: q.topic,
        explicitUnit: q.syllabusUnit,
        explicitClassLevel: q.classLevel,
      })
    : resolveSyllabusMapping({
        subject: q.subject,
        chapter: q.chapter,
        topic: q.topic,
        examId: q.examId,
        explicitTrack: q.syllabusTrack,
        explicitUnit: q.syllabusUnit,
        explicitClassLevel: q.classLevel,
      });

  return {
    examId: q.examId,
    examName,
    examShortName,
    subject: q.subject || 'General',
    chapter: q.chapter || 'Core Concepts',
    topic: q.topic || q.chapter || 'Core Concepts',
    section: q.section || q.subject || 'General',
    questionType,
    questionTypeLabel,
    difficulty: q.difficulty || 'Moderate',
    positiveMarks,
    negativeMarks,
    markingRule,
    markingRuleDetailed,
    isPyq: sourceInfo.isPyq,
    source: sourceInfo.source,
    year: sourceInfo.year,
    sourceAndYear: sourceInfo.sourceAndYear,
    syllabus,
  };
}

export function resolveTestMetadata(
  test: ExamTest,
  exams: Exam[],
  testQuestions: Question[]
): ResolvedTestMetadata {
  const { name: examName, shortName: examShortName } = getExamDisplay(test.examId, exams);
  const isPyq = test.type === 'pyq';
  const isAdv = test.examId.toLowerCase().includes('adv');
  const isBitsat = test.examId.toLowerCase().includes('bitsat');

  const testTypeLabel =
    test.type === 'pyq'
      ? 'Previous Year Paper (PYQ)'
      : test.type === 'mock_subject'
      ? 'Subject-Wise Mock'
      : 'Full-Length Mock Test';

  // Subjects
  const subjectSet = new Set<string>();
  if (test.subject) subjectSet.add(test.subject);
  test.sections.forEach((s) => {
    if (s.trim()) subjectSet.add(s.trim());
  });
  testQuestions.forEach((q) => {
    if (q.subject) subjectSet.add(q.subject);
  });
  const subjects = Array.from(subjectSet);
  const subjectSummary =
    subjects.length === 0
      ? isBitsat
        ? 'Physics, Chemistry, English, LR & Mathematics'
        : 'Physics, Chemistry & Mathematics'
      : subjects.length <= 3
      ? subjects.join(', ')
      : `${subjects.slice(0, 2).join(', ')} +${subjects.length - 2} more`;

  // Chapters
  const chapterSet = new Set<string>();
  if (test.chapter) chapterSet.add(test.chapter);
  testQuestions.forEach((q) => {
    if (q.chapter) chapterSet.add(q.chapter);
  });
  const chapters = Array.from(chapterSet);
  let chapterSummary: string;
  if (chapters.length === 0) {
    chapterSummary = test.type === 'mock_subject' ? 'Core Subject Chapters' : 'Complete Full Syllabus';
  } else if (chapters.length === 1) {
    chapterSummary = chapters[0];
  } else if (chapters.length <= 3) {
    chapterSummary = chapters.join(', ');
  } else {
    chapterSummary = `${chapters.length} chapters (${chapters.slice(0, 2).join(', ')} +${chapters.length - 2})`;
  }

  // Topics
  const topicSet = new Set<string>();
  if (test.topic) topicSet.add(test.topic);
  testQuestions.forEach((q) => {
    if (q.topic) topicSet.add(q.topic);
  });
  const topics = Array.from(topicSet);
  let topicSummary: string;
  if (topics.length === 0) {
    topicSummary = 'Multi-topic exam coverage';
  } else if (topics.length === 1) {
    topicSummary = topics[0];
  } else if (topics.length <= 2) {
    topicSummary = topics.join(', ');
  } else {
    topicSummary = `${topics.length} topics (${topics.slice(0, 2).join(', ')} +${topics.length - 2})`;
  }

  // Question Type breakdown
  let mcqCount = 0;
  let multiMcqCount = 0;
  let numericalCount = 0;
  for (const q of testQuestions) {
    if (q.questionType === 'numerical') numericalCount += 1;
    else if (q.questionType === 'multi_mcq') multiMcqCount += 1;
    else mcqCount += 1;
  }

  const typeParts: string[] = [];
  if (mcqCount > 0) typeParts.push(`${mcqCount} Single MCQ`);
  if (multiMcqCount > 0) typeParts.push(`${multiMcqCount} Multi-MCQ`);
  if (numericalCount > 0) typeParts.push(`${numericalCount} Numerical`);

  const questionTypeBreakdown =
    typeParts.length > 0
      ? typeParts.join(' · ')
      : isBitsat
      ? 'Single Choice MCQ (+3 / -1)'
      : isAdv
      ? 'Single MCQ, Multi-MCQ & Numerical'
      : 'Single MCQ & Numerical Value';

  // Marking rules
  const { short: baseShort, detailed: baseDetailed } = formatMarkingRule(
    test.positiveMarks,
    test.negativeMarks
  );
  const markingRule = test.markingSummary ? test.markingSummary : baseShort;
  const markingRuleDetailed = test.markingSummary
    ? `${test.markingSummary} (${test.totalMarks} total marks)`
    : `${baseDetailed} (${test.totalMarks} total marks)`;

  // Source & year
  const shiftOrPaper = extractShiftOrPaper(test.title);
  let source: string;
  if (test.source && test.source.trim().length > 0) {
    source = test.source.trim();
  } else if (isPyq) {
    const body = isAdv ? 'IIT Official PYQ' : 'NTA Official PYQ';
    source = shiftOrPaper ? `${body} (${shiftOrPaper})` : `${body} (${examName})`;
  } else {
    source = `Famral Practice Official ${test.type === 'mock_subject' ? 'Subject Drill' : 'Mock'}`;
  }
  const sourceAndYear = test.year ? `${source} · ${test.year}` : source;

  // Syllabus mapping
  let syllabusTrack: SyllabusTrack =
    test.syllabusTrack ?? (isBitsat ? 'BITSAT' : isAdv ? 'JEE Advanced' : 'JEE Main');
  if (!isBitsat && !test.syllabusTrack && testQuestions.length > 0) {
    let hasMainOnly = false;
    let hasAdvOnly = false;
    for (const q of testQuestions) {
      const m = resolveSyllabusMapping({
        subject: q.subject,
        chapter: q.chapter,
        topic: q.topic,
        examId: q.examId,
      });
      if (m.track === 'JEE Main') hasMainOnly = true;
      if (m.track === 'JEE Advanced') hasAdvOnly = true;
    }
    if (hasMainOnly && hasAdvOnly) {
      syllabusTrack = 'JEE Main & Advanced';
    }
  }

  const syllabusLabel = test.syllabusUnit
    ? `${syllabusTrack} · ${test.syllabusUnit}`
    : isBitsat
    ? 'BITSAT Official Syllabus (PCM, English & Logical Reasoning)'
    : isAdv
    ? `${syllabusTrack} Official Syllabus (Class 11 & 12 PCM)`
    : `${syllabusTrack} NTA Official Syllabus (Class 11 & 12 PCM)`;

  return {
    examId: test.examId,
    examName,
    examShortName,
    testTypeLabel,
    subjects,
    subjectSummary,
    chapters,
    chapterSummary,
    topics,
    topicSummary,
    questionCount: testQuestions.length,
    questionTypeBreakdown,
    difficulty: test.difficulty,
    positiveMarks: test.positiveMarks,
    negativeMarks: test.negativeMarks,
    totalMarks: test.totalMarks,
    markingRule,
    markingRuleDetailed,
    isPyq,
    source,
    year: test.year,
    sourceAndYear,
    syllabusTrack,
    syllabusLabel,
  };
}
