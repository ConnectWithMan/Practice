import React from 'react';
import { ResolvedQuestionMetadata, ResolvedTestMetadata } from '../utils/examMetadata';

interface QuestionMetadataStripProps {
  meta: ResolvedQuestionMetadata;
  /** Compact 2-line strip for tight spaces (e.g. Test Runner header) vs full 2-row specification strip */
  compact?: boolean;
  /** Optional extra trailing item such as "Time: 1m 14s" */
  extraRight?: React.ReactNode;
}

const difficultyTone: Record<string, string> = {
  Easy: 'text-[#107C10] dark:text-[#54B054]',
  Moderate: 'text-[#BC4B09] dark:text-[#F4A261]',
  Challenging: 'text-[#C50F1F] dark:text-[#F1707B]',
};

/**
 * Zero-pill, clean Fluent 2 inline metadata strip for every question.
 * Displays: Exam name, Subject, Chapter, Topic, Question Type, Difficulty,
 * Marks & Negative Marking rule, PYQ Source & Year, and JEE Main / Advanced Syllabus Mapping.
 */
export function QuestionMetadataStrip({
  meta,
  compact = false,
  extraRight,
}: QuestionMetadataStripProps) {
  return (
    <div className={compact ? 'space-y-1' : 'space-y-1.5'}>
      {/* Line 1: Exam · Subject / Chapter / Topic */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] leading-snug">
          <span className="font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
            {meta.examName}
          </span>
          <span className="text-[#C7C7C7] dark:text-[#555]">·</span>
          <span className="font-semibold text-[#242424] dark:text-white">{meta.subject}</span>
          <span className="text-[#C7C7C7] dark:text-[#555]">/</span>
          <span className="font-medium text-[#424242] dark:text-[#D6D6D6]">{meta.chapter}</span>
          {meta.topic && meta.topic !== meta.chapter && (
            <>
              <span className="text-[#C7C7C7] dark:text-[#555]">/</span>
              <span className="text-[#616161] dark:text-[#ADADAD]">{meta.topic}</span>
            </>
          )}
        </div>
        {extraRight && <div className="shrink-0">{extraRight}</div>}
      </div>

      {/* Line 2: Type · Difficulty · Marks/Negative · Source & Year · Syllabus Mapping */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#616161] dark:text-[#ADADAD] tabular-nums">
        <span className="font-medium text-[#242424] dark:text-[#E0E0E0]">
          {meta.questionTypeLabel}
        </span>
        <span className="text-[#D1D1D1] dark:text-[#474747]">·</span>
        <span className={`font-semibold ${difficultyTone[meta.difficulty] || ''}`}>
          {meta.difficulty}
        </span>
        <span className="text-[#D1D1D1] dark:text-[#474747]">·</span>
        <span>
          Marks:{' '}
          <strong className="font-semibold text-[#242424] dark:text-white">
            {meta.markingRule}
          </strong>
          {!compact && meta.negativeMarks === 0 && ' (No negative)'}
        </span>
        <span className="text-[#D1D1D1] dark:text-[#474747]">·</span>
        <span>
          {meta.isPyq ? 'PYQ: ' : 'Source: '}
          <strong className="font-medium text-[#424242] dark:text-[#D6D6D6]">
            {meta.sourceAndYear}
          </strong>
        </span>
        <span className="text-[#D1D1D1] dark:text-[#474747]">·</span>
        <span title={meta.syllabus.unitLabel}>
          Syllabus:{' '}
          <strong className="font-medium text-[#0F6CBD] dark:text-[#479EF5]">
            {meta.syllabus.track}
          </strong>{' '}
          <span className="text-[#616161] dark:text-[#ADADAD]">
            ({meta.syllabus.unitCode} · {meta.syllabus.unitName} · {meta.syllabus.classLevel})
          </span>
        </span>
      </div>
    </div>
  );
}

interface TestMetadataStripProps {
  meta: ResolvedTestMetadata;
  durationMinutes: number;
  compact?: boolean;
}

/**
 * Zero-pill, structured Fluent 2 metadata block for every test card & test header.
 * Displays: Exam name, Subjects, Chapters & Topics, Question Types, Difficulty,
 * Marks & Negative Marking rules, Source & Year, and JEE Main / Advanced Syllabus Mapping.
 */
export function TestMetadataStrip({
  meta,
  durationMinutes,
  compact = false,
}: TestMetadataStripProps) {
  if (compact) {
    return (
      <div className="space-y-1 text-[11px] text-[#616161] dark:text-[#ADADAD] tabular-nums">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span className="font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
            {meta.examName}
          </span>
          <span className="text-[#D1D1D1] dark:text-[#474747]">·</span>
          <span className="font-medium text-[#242424] dark:text-[#E0E0E0]">
            {meta.subjectSummary}
          </span>
          <span className="text-[#D1D1D1] dark:text-[#474747]">·</span>
          <span className={`font-semibold ${difficultyTone[meta.difficulty] || ''}`}>
            {meta.difficulty}
          </span>
          <span className="text-[#D1D1D1] dark:text-[#474747]">·</span>
          <span>
            {durationMinutes} min · {meta.totalMarks} marks ({meta.markingRule})
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span>
            Types:{' '}
            <strong className="font-medium text-[#424242] dark:text-[#D6D6D6]">
              {meta.questionTypeBreakdown}
            </strong>
          </span>
          <span className="text-[#D1D1D1] dark:text-[#474747]">·</span>
          <span>
            Chapters: <strong className="font-medium text-[#424242] dark:text-[#D6D6D6]">{meta.chapterSummary}</strong>
          </span>
          <span className="text-[#D1D1D1] dark:text-[#474747]">·</span>
          <span>
            {meta.isPyq ? 'PYQ: ' : 'Source: '}
            <strong className="font-medium text-[#424242] dark:text-[#D6D6D6]">
              {meta.sourceAndYear}
            </strong>
          </span>
          <span className="text-[#D1D1D1] dark:text-[#474747]">·</span>
          <span>
            Syllabus:{' '}
            <strong className="font-medium text-[#0F6CBD] dark:text-[#479EF5]">
              {meta.syllabusTrack}
            </strong>
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-2 pt-2.5 border-t border-[#EBEBEB] dark:border-[#333333] text-[11px] tabular-nums">
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-wider text-[#707070] dark:text-[#999999]">
          Exam &amp; Subjects
        </div>
        <div className="mt-0.5 text-[#242424] dark:text-[#E0E0E0] font-medium">
          <span className="text-[#0F6CBD] dark:text-[#479EF5] font-semibold">{meta.examName}</span>
          {' · '}
          {meta.subjectSummary}
        </div>
      </div>
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-wider text-[#707070] dark:text-[#999999]">
          Chapters &amp; Topics
        </div>
        <div className="mt-0.5 text-[#424242] dark:text-[#D6D6D6]">
          {meta.chapterSummary}
          {meta.topics.length > 0 && (
            <span className="text-[#616161] dark:text-[#ADADAD]"> · {meta.topics.length} topics</span>
          )}
        </div>
      </div>
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-wider text-[#707070] dark:text-[#999999]">
          Format, Difficulty &amp; Marking
        </div>
        <div className="mt-0.5 text-[#424242] dark:text-[#D6D6D6]">
          <span>{meta.questionTypeBreakdown}</span>
          {' · '}
          <span className={`font-semibold ${difficultyTone[meta.difficulty] || ''}`}>
            {meta.difficulty}
          </span>
          {' · '}
          <span className="font-semibold text-[#242424] dark:text-white">
            {meta.markingRule}
          </span>
        </div>
      </div>
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-wider text-[#707070] dark:text-[#999999]">
          Source, Year &amp; Syllabus
        </div>
        <div className="mt-0.5 text-[#424242] dark:text-[#D6D6D6]">
          <span>{meta.sourceAndYear}</span>
          {' · '}
          <span className="font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
            {meta.syllabusTrack}
          </span>
        </div>
      </div>
    </div>
  );
}
