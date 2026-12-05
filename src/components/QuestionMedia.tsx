import React from 'react';
import type { Question } from '../types/exam';
import { MathText } from './MathText';

interface QuestionMediaProps {
  question: Question;
  compact?: boolean;
}

export function QuestionMedia({ question, compact = false }: QuestionMediaProps) {
  const hasImage = Boolean(question.imageUrl);
  const hasMatchTable = Boolean(question.matchTable);
  const hasDataTable = Boolean(question.dataTable);

  if (!hasImage && !hasMatchTable && !hasDataTable) return null;

  return (
    <div className={compact ? 'mt-3 space-y-3' : 'mt-4 space-y-4'}>
      {question.imageUrl && (
        <div className="rounded-lg border border-[#E0E0E0] dark:border-[#383838] bg-white p-3 sm:p-4 flex justify-center overflow-x-auto">
          <img
            src={question.imageUrl}
            alt={`Diagram for ${question.chapter}`}
            loading="lazy"
            className={
              compact
                ? 'max-h-[300px] w-auto max-w-full object-contain'
                : 'max-h-[420px] w-auto max-w-full object-contain'
            }
          />
        </div>
      )}

      {question.dataTable && (
        <div className="rounded-lg border border-[#D1D1D1] dark:border-[#383838] overflow-x-auto bg-white dark:bg-[#1B1B1B]">
          {question.dataTable.caption && (
            <div className="px-3.5 py-2 bg-[#F5F7FA] dark:bg-[#242424] border-b border-[#E0E0E0] dark:border-[#383838] text-xs font-semibold text-[#242424] dark:text-white text-center">
              <MathText text={question.dataTable.caption} />
            </div>
          )}
          <table className="w-full text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-[#F5F7FA] dark:bg-[#242424] border-b border-[#D1D1D1] dark:border-[#383838] text-[#242424] dark:text-white">
                {question.dataTable.headers.map((header, hIdx) => (
                  <th
                    key={hIdx}
                    className="py-2.5 px-3.5 text-left font-semibold border-r last:border-r-0 border-[#E0E0E0] dark:border-[#383838]"
                  >
                    <MathText text={header} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0E0E0] dark:divide-[#333333]">
              {question.dataTable.rows.map((row, rIdx) => (
                <tr key={rIdx} className="align-middle">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="py-2.5 px-3.5 border-r last:border-r-0 border-[#E0E0E0] dark:border-[#383838] text-[#242424] dark:text-[#E5E5E5]"
                    >
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {question.matchTable && (() => {
        const {
          leftTitle = 'List-I',
          rightTitle = 'List-II',
          leftItems,
          rightItems,
        } = question.matchTable;
        const rowCount = Math.max(leftItems.length, rightItems.length);

        return (
          <div className="rounded-lg border border-[#D1D1D1] dark:border-[#383838] overflow-x-auto bg-white dark:bg-[#1B1B1B]">
            <table className="w-full text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-[#F5F7FA] dark:bg-[#242424] border-b border-[#D1D1D1] dark:border-[#383838] text-[#242424] dark:text-white">
                  <th className="py-2.5 px-3.5 text-left font-semibold border-r border-[#E0E0E0] dark:border-[#383838] w-1/2">
                    {leftTitle}
                  </th>
                  <th className="py-2.5 px-3.5 text-left font-semibold w-1/2">
                    {rightTitle}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E0E0] dark:divide-[#333333]">
                {Array.from({ length: rowCount }).map((_, rIdx) => {
                  const left = leftItems[rIdx];
                  const right = rightItems[rIdx];
                  return (
                    <tr key={rIdx} className="align-top">
                      <td className="p-3 border-r border-[#E0E0E0] dark:border-[#383838] text-[#242424] dark:text-[#E5E5E5]">
                        {left && (
                          <div className="flex items-start gap-2.5">
                            <span className="font-mono font-semibold text-xs text-[#0F6CBD] dark:text-[#479EF5] shrink-0 mt-0.5">
                              {left.label}
                            </span>
                            <div className="flex-1 min-w-0 space-y-2">
                              {left.text && <MathText text={left.text} />}
                              {left.imageUrl && (
                                <div className="inline-block rounded border border-[#E5E7EB] bg-white p-2">
                                  <img
                                    src={left.imageUrl}
                                    alt={`${leftTitle} ${left.label}`}
                                    loading="lazy"
                                    className={
                                      compact
                                        ? 'max-h-[140px] w-auto max-w-full object-contain'
                                        : 'max-h-[190px] w-auto max-w-full object-contain'
                                    }
                                  />
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </td>
                      <td className="p-3 text-[#242424] dark:text-[#E5E5E5]">
                        {right && (
                          <div className="flex items-start gap-2.5">
                            <span className="font-mono font-semibold text-xs text-[#0F6CBD] dark:text-[#479EF5] shrink-0 mt-0.5">
                              {right.label}
                            </span>
                            <div className="flex-1 min-w-0 space-y-2">
                              {right.text && <MathText text={right.text} />}
                              {right.imageUrl && (
                                <div className="inline-block rounded border border-[#E5E7EB] bg-white p-2">
                                  <img
                                    src={right.imageUrl}
                                    alt={`${rightTitle} ${right.label}`}
                                    loading="lazy"
                                    className={
                                      compact
                                        ? 'max-h-[140px] w-auto max-w-full object-contain'
                                        : 'max-h-[190px] w-auto max-w-full object-contain'
                                    }
                                  />
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );
      })()}
    </div>
  );
}
