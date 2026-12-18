import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  HelpCircle,
  Info,
  Lightbulb,
  Menu,
  Printer,
  Search,
  Target,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  NoteRichText,
  formatFormulaForClipboard,
  parseFormulaEntry,
  splitLeadLabel,
} from '../components/NoteRichText';
import { NoteChapterDrills } from '../components/NoteChapterDrills';
import {
  makeFormulaBookmarkKey,
  resolveBookmarkedFormulas,
} from '../utils/noteQuestionMatcher';
import {
  JEE_CHAPTER_NOTES,
  JEE_NOTE_UNITS,
  type JeeChapterNote,
  type JeeNoteSubject,
} from '../data/jeeNotesData';

interface NotesPageProps {
  initialSubject?: JeeNoteSubject;
  initialSlug?: string;
}

type SubjectFilter = 'All' | JeeNoteSubject;

const SUBJECT_TABS: SubjectFilter[] = ['All', 'Physics', 'Chemistry', 'Mathematics'];

function getCalloutPresentation(kind: string) {
  const normalized = kind.toLowerCase();
  if (normalized === 'warning' || normalized === 'trap') {
    return {
      label: 'Exam Trap',
      icon: AlertTriangle,
      boxClass:
        'bg-[#FFF9F5] dark:bg-[#2B1F16] border-[#F2C9A8] dark:border-[#6B4425] text-[#8A3B00] dark:text-[#F6B27A]',
      bodyClass: 'text-[#424242] dark:text-[#E5E5E5]',
    };
  }
  if (normalized === 'tip' || normalized === 'trick') {
    return {
      label: 'Problem-Solving Tip',
      icon: Lightbulb,
      boxClass:
        'bg-[#F1FAF1] dark:bg-[#132917] border-[#B4DFB4] dark:border-[#2A5931] text-[#107C10] dark:text-[#6CCB5F]',
      bodyClass: 'text-[#424242] dark:text-[#E5E5E5]',
    };
  }
  return {
    label: 'Key Concept',
    icon: Info,
    boxClass:
      'bg-[#F5F9FD] dark:bg-[#132336] border-[#BDD6F2] dark:border-[#254A73] text-[#0F6CBD] dark:text-[#62ABF5]',
    bodyClass: 'text-[#424242] dark:text-[#E5E5E5]',
  };
}

export function NotesPage({ initialSubject, initialSlug }: NotesPageProps) {
  const {
    navigate,
    completedChapterIds,
    bookmarkedFormulaKeys,
    isChapterCompleted,
    isFormulaBookmarked,
    toggleChapterCompleted,
    toggleFormulaBookmark,
  } = useApp();
  const readerTopRef = useRef<HTMLDivElement>(null);

  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>(initialSubject || 'All');
  const [unitFilter, setUnitFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mobileDirectoryOpen, setMobileDirectoryOpen] = useState<boolean>(false);
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [copiedFormulaKey, setCopiedFormulaKey] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'reader' | 'bookmarks'>('reader');

  const resolvedInitialNote = useMemo(() => {
    if (initialSlug) {
      const exact = JEE_CHAPTER_NOTES.find(
        (n) => n.slug === initialSlug || n.chapterSlug === initialSlug || n.id === initialSlug
      );
      if (exact) return exact;
    }
    if (initialSubject) {
      const firstForSubject = JEE_CHAPTER_NOTES.find((n) => n.subject === initialSubject);
      if (firstForSubject) return firstForSubject;
    }
    return JEE_CHAPTER_NOTES[0];
  }, [initialSlug, initialSubject]);

  const [activeNoteId, setActiveNoteId] = useState<string>(resolvedInitialNote.id);

  // Sync external deep links (#/notes/:slug or #/notes/:subject)
  useEffect(() => {
    if (initialSlug) {
      const match = JEE_CHAPTER_NOTES.find(
        (n) => n.slug === initialSlug || n.chapterSlug === initialSlug || n.id === initialSlug
      );
      if (match) {
        setActiveNoteId(match.id);
        setSubjectFilter(match.subject);
        setUnitFilter('all');
        setOpenHints({});
        return;
      }
    }
    if (initialSubject) {
      setSubjectFilter(initialSubject);
      setUnitFilter('all');
      const first = JEE_CHAPTER_NOTES.find((n) => n.subject === initialSubject);
      if (first) setActiveNoteId(first.id);
      setOpenHints({});
    }
  }, [initialSlug, initialSubject]);

  const unitMap = useMemo(() => {
    return new Map(JEE_NOTE_UNITS.map((u) => [`${u.subject}:${u.id}`, u]));
  }, []);

  const subjectCounts = useMemo(() => {
    const counts: Record<SubjectFilter, number> = {
      All: JEE_CHAPTER_NOTES.length,
      Physics: 0,
      Chemistry: 0,
      Mathematics: 0,
    };
    for (const note of JEE_CHAPTER_NOTES) {
      counts[note.subject] += 1;
    }
    return counts;
  }, []);

  const availableUnits = useMemo(() => {
    if (subjectFilter === 'All') return JEE_NOTE_UNITS;
    return JEE_NOTE_UNITS.filter((u) => u.subject === subjectFilter);
  }, [subjectFilter]);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JEE_CHAPTER_NOTES.filter((note) => {
      if (subjectFilter !== 'All' && note.subject !== subjectFilter) return false;
      if (unitFilter !== 'all' && `${note.subject}:${note.unitId}` !== unitFilter) return false;
      if (!q) return true;
      const unitName = unitMap.get(`${note.subject}:${note.unitId}`)?.name || '';
      if (
        note.title.toLowerCase().includes(q) ||
        note.summary.toLowerCase().includes(q) ||
        note.subject.toLowerCase().includes(q) ||
        unitName.toLowerCase().includes(q) ||
        note.topics.some((t) => t.toLowerCase().includes(q)) ||
        note.tags.some((t) => t.toLowerCase().includes(q))
      ) {
        return true;
      }
      return note.sections.some(
        (sec) =>
          sec.heading.toLowerCase().includes(q) ||
          sec.formulas?.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [subjectFilter, unitFilter, searchQuery, unitMap]);

  const activeNote: JeeChapterNote = useMemo(() => {
    return (
      JEE_CHAPTER_NOTES.find((n) => n.id === activeNoteId) ||
      filteredChapters[0] ||
      JEE_CHAPTER_NOTES[0]
    );
  }, [activeNoteId, filteredChapters]);

  const activeUnit = unitMap.get(`${activeNote.subject}:${activeNote.unitId}`);

  const activeFilteredIndex = filteredChapters.findIndex((n) => n.id === activeNote.id);
  const prevChapter =
    activeFilteredIndex > 0 ? filteredChapters[activeFilteredIndex - 1] : null;
  const nextChapter =
    activeFilteredIndex >= 0 && activeFilteredIndex < filteredChapters.length - 1
      ? filteredChapters[activeFilteredIndex + 1]
      : null;

  const groupedChapters = useMemo(() => {
    const groups: Array<{ key: string; subject: JeeNoteSubject; unitName: string; items: JeeChapterNote[] }> = [];
    const lookup = new Map<string, number>();

    for (const ch of filteredChapters) {
      const key = `${ch.subject}:${ch.unitId}`;
      const existingIdx = lookup.get(key);
      if (existingIdx !== undefined) {
        groups[existingIdx].items.push(ch);
      } else {
        const unitName = unitMap.get(key)?.name || ch.unitId;
        lookup.set(key, groups.length);
        groups.push({ key, subject: ch.subject, unitName, items: [ch] });
      }
    }
    return groups;
  }, [filteredChapters, unitMap]);

  const savedFormulas = useMemo(
    () => resolveBookmarkedFormulas(bookmarkedFormulaKeys),
    [bookmarkedFormulaKeys]
  );

  const filteredSavedFormulas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return savedFormulas.filter((item) => {
      if (subjectFilter !== 'All' && item.note.subject !== subjectFilter) return false;
      if (unitFilter !== 'all' && `${item.note.subject}:${item.note.unitId}` !== unitFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.note.title.toLowerCase().includes(q) ||
        item.sectionHeading.toLowerCase().includes(q) ||
        item.formula.toLowerCase().includes(q)
      );
    });
  }, [savedFormulas, subjectFilter, unitFilter, searchQuery]);

  const completedCount = useMemo(() => {
    const validIds = new Set(JEE_CHAPTER_NOTES.map((n) => n.id));
    return completedChapterIds.filter((id) => validIds.has(id)).length;
  }, [completedChapterIds]);

  const completionPct = Math.round((completedCount / JEE_CHAPTER_NOTES.length) * 100);

  const handleSelectChapter = (note: JeeChapterNote) => {
    setActiveNoteId(note.id);
    setViewMode('reader');
    setOpenHints({});
    setMobileDirectoryOpen(false);
    navigate({ view: 'notes', subject: note.subject, slug: note.slug });
    window.requestAnimationFrame(() => {
      readerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleSubjectTab = (subject: SubjectFilter) => {
    setSubjectFilter(subject);
    setUnitFilter('all');
    if (subject !== 'All') {
      const currentMatches = activeNote.subject === subject;
      if (!currentMatches) {
        const first = JEE_CHAPTER_NOTES.find((n) => n.subject === subject);
        if (first) {
          setActiveNoteId(first.id);
          setOpenHints({});
        }
      }
    }
  };

  const handleCopyFormula = async (key: string, formula: string) => {
    try {
      await navigator.clipboard.writeText(formatFormulaForClipboard(formula));
      setCopiedFormulaKey(key);
      window.setTimeout(() => {
        setCopiedFormulaKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      // Clipboard write unavailable in restricted context
    }
  };

  const toggleHint = (key: string) => {
    setOpenHints((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleSectionHints = (secIdx: number, count: number, expand: boolean) => {
    setOpenHints((prev) => {
      const next = { ...prev };
      for (let qIdx = 0; qIdx < count; qIdx += 1) {
        next[`${activeNote.id}-${secIdx}-q-${qIdx}`] = expand;
      }
      return next;
    });
  };

  const scrollToSection = (idx: number) => {
    const el = document.getElementById(`note-section-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const directoryContent = (
    <div className="space-y-4">
      {groupedChapters.length === 0 ? (
        <div className="py-8 px-3 text-center">
          <p className="text-sm font-medium text-[#242424] dark:text-white">
            No matching chapters
          </p>
          <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-1">
            Try clearing your search or switching subject filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSubjectFilter('All');
              setUnitFilter('all');
            }}
            className="fluent-btn-secondary mt-3 px-3 py-1.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        groupedChapters.map((group) => (
          <div key={group.key}>
            <div className="px-2.5 pb-1.5 flex items-center justify-between gap-2 text-[11px] font-semibold text-[#616161] dark:text-[#ADADAD]">
              <span className="truncate">{group.unitName}</span>
              <span className="shrink-0 tabular-nums">{group.subject}</span>
            </div>
            <div className="space-y-0.5">
              {group.items.map((note) => {
                const isSelected = viewMode === 'reader' && note.id === activeNote.id;
                const isDone = isChapterCompleted(note.id);
                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => handleSelectChapter(note)}
                    className={`w-full text-left px-2.5 py-2 rounded-md text-[13px] transition-colors flex items-start gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#62ABF5] font-semibold'
                        : 'text-[#242424] dark:text-[#E5E5E5] hover:bg-[#F5F5F5] dark:hover:bg-[#2E2E2E]'
                    }`}
                  >
                    <span className="font-mono text-[11px] tabular-nums shrink-0 mt-0.5 opacity-80">
                      {note.number}.
                    </span>
                    <span className="min-w-0 flex-1 leading-snug">{note.title}</span>
                    {isDone && (
                      <CheckCircle2
                        aria-label="Chapter completed"
                        className="w-3.5 h-3.5 text-[#107C10] dark:text-[#54B054] shrink-0 mt-0.5"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))
      )}
    </div>
  );

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header & Subject Filter Controls */}
      <section className="fluent-card p-5 sm:p-6 print:hidden space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#616161] dark:text-[#ADADAD]">
              <span>JEE Main &amp; Advanced</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">63 Chapters</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#107C10] dark:text-[#54B054] tabular-nums">
                {completedCount}/{JEE_CHAPTER_NOTES.length} Completed ({completionPct}%)
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{savedFormulas.length} Saved Formulas</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#242424] dark:text-white">
              JEE Study Notes
            </h1>
            <p className="text-sm text-[#424242] dark:text-[#D6D6D6] leading-relaxed">
              Structured chapter revision notes with verified formulas, bookmarked formula sheets, completion tracking, and chapter-matched JEE practice drills.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileDirectoryOpen((prev) => !prev)}
              className="lg:hidden fluent-btn-secondary h-9 px-3.5 text-xs inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
              <span>Chapters ({filteredChapters.length})</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setViewMode((prev) => (prev === 'bookmarks' ? 'reader' : 'bookmarks'))
              }
              className={`h-9 px-3.5 text-xs rounded border font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                viewMode === 'bookmarks'
                  ? 'border-[#0F6CBD] dark:border-[#479EF5] bg-[#EBF3FC] dark:bg-[#0E2A47] text-[#0F6CBD] dark:text-[#62ABF5] font-semibold'
                  : 'border-[#D1D1D1] dark:border-[#424242] bg-white dark:bg-[#242424] text-[#242424] dark:text-white hover:bg-[#F5F5F5] dark:hover:bg-[#333333]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${viewMode === 'bookmarks' || savedFormulas.length > 0 ? 'fill-current text-[#0F6CBD] dark:text-[#479EF5]' : ''}`} />
              <span className="tabular-nums">Saved Formulas ({savedFormulas.length})</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="fluent-btn-secondary h-9 px-3.5 text-xs inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Notes</span>
            </button>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="pt-4 border-t border-[#E0E0E0] dark:border-[#383838] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Interactive Subject Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Filter study notes by subject"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#F0F0F0] dark:bg-[#1B1B1B] border border-[#E0E0E0] dark:border-[#333333] w-fit"
          >
            {SUBJECT_TABS.map((subject) => {
              const active = subjectFilter === subject;
              return (
                <button
                  key={subject}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSubjectTab(subject)}
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    active
                      ? 'bg-white dark:bg-[#292929] text-[#242424] dark:text-white shadow-[0_1px_2px_rgba(0,0,0,0.1)] font-semibold'
                      : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white'
                  }`}
                >
                  {subject} ({subjectCounts[subject]})
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 lg:max-w-xl">
            <select
              value={unitFilter}
              onChange={(e) => setUnitFilter(e.target.value)}
              aria-label="Filter by syllabus unit"
              className="fluent-input h-9 px-3 text-xs sm:w-56 shrink-0"
            >
              <option value="all">All Units ({availableUnits.length})</option>
              {availableUnits.map((u) => (
                <option key={`${u.subject}:${u.id}`} value={`${u.subject}:${u.id}`}>
                  {subjectFilter === 'All' ? `${u.subject} — ${u.shortName}` : u.name}
                </option>
              ))}
            </select>

            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-[#616161] dark:text-[#ADADAD] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search chapter, topic, or formula..."
                aria-label="Search JEE study notes"
                className="fluent-input w-full h-9 pl-9 pr-8 text-xs placeholder:text-[#707070] dark:placeholder:text-[#9E9E9E]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Collapsible Directory */}
      {mobileDirectoryOpen && (
        <section className="lg:hidden fluent-card p-4 print:hidden">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E0E0E0] dark:border-[#383838]">
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Chapter Directory ({filteredChapters.length})
            </h2>
            <button
              type="button"
              onClick={() => setMobileDirectoryOpen(false)}
              aria-label="Close chapter directory"
              className="p-1 rounded text-[#616161] dark:text-[#ADADAD] hover:bg-[#F0F0F0] dark:hover:bg-[#333333] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="max-h-96 overflow-y-auto pr-1">{directoryContent}</div>
        </section>
      )}

      {/* Main 2-Column Workspace: Sticky Chapter Rail + Rich Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-[310px_minmax(0,1fr)] gap-6 items-start">
        {/* Desktop Chapter Rail */}
        <aside
          aria-label="JEE Chapters Directory"
          className="hidden lg:block print:hidden fluent-card p-4 sticky top-20 max-h-[calc(100vh-6.5rem)] overflow-y-auto"
        >
          <div className="pb-3 mb-3 border-b border-[#E0E0E0] dark:border-[#383838] space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold text-[#242424] dark:text-white">
                Chapters
              </h2>
              <span className="text-xs text-[#616161] dark:text-[#ADADAD] tabular-nums">
                {completedCount}/{JEE_CHAPTER_NOTES.length} done
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={completedCount}
              aria-valuemin={0}
              aria-valuemax={JEE_CHAPTER_NOTES.length}
              aria-label="Chapters completion progress"
              className="h-1.5 w-full rounded-full bg-[#EAEAEA] dark:bg-[#333333] overflow-hidden"
            >
              <div
                className="h-full bg-[#107C10] dark:bg-[#54B054] transition-all duration-300"
                style={{ width: `${completionPct}%` }}
              />
            </div>
          </div>
          {directoryContent}
        </aside>

        {/* Active Study Note Reader OR Bookmarked Formulas Sheet */}
        {viewMode === 'bookmarks' ? (
          <section
            ref={readerTopRef}
            className="fluent-card p-5 sm:p-8 min-w-0 scroll-mt-20 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E0E0E0] dark:border-[#383838]">
              <div>
                <p className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                  Personal Revision Sheet
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#242424] dark:text-white mt-0.5">
                  Bookmarked Formulas ({filteredSavedFormulas.length})
                </h2>
                <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-1">
                  Quick-access formulas saved across Physics, Chemistry, and Mathematics notes. Filter by subject or search above.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewMode('reader')}
                className="fluent-btn-secondary h-9 px-3.5 text-xs inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Chapter Note</span>
              </button>
            </div>

            {filteredSavedFormulas.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <Bookmark className="w-7 h-7 text-[#0F6CBD] dark:text-[#479EF5] mx-auto" />
                <p className="text-sm font-semibold text-[#242424] dark:text-white">
                  {savedFormulas.length === 0
                    ? 'No bookmarked formulas yet'
                    : 'No saved formulas match your filters'}
                </p>
                <p className="text-xs text-[#616161] dark:text-[#ADADAD] max-w-md mx-auto">
                  {savedFormulas.length === 0
                    ? 'Click the bookmark icon on any formula card while reading a chapter to pin it to your personal revision sheet.'
                    : 'Try clearing the subject, unit, or search filters to view all saved formulas.'}
                </p>
                <button
                  type="button"
                  onClick={() => setViewMode('reader')}
                  className="fluent-btn-primary h-9 px-4 text-xs cursor-pointer"
                >
                  Browse Chapter Notes
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredSavedFormulas.map((item) => {
                  const parsed = parseFormulaEntry(item.formula);
                  const copyKey = `saved-${item.bookmarkKey}`;
                  const isCopied = copiedFormulaKey === copyKey;
                  return (
                    <div
                      key={item.bookmarkKey}
                      className="rounded-md border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1B1B1B] px-4 py-3.5 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#616161] dark:text-[#ADADAD]">
                        <div className="min-w-0 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                            {item.note.subject}
                          </span>
                          <span aria-hidden="true">·</span>
                          <button
                            type="button"
                            onClick={() => handleSelectChapter(item.note)}
                            className="font-semibold text-[#242424] dark:text-white hover:text-[#0F6CBD] dark:hover:text-[#479EF5] hover:underline cursor-pointer text-left"
                          >
                            {item.note.number}. {item.note.title}
                          </button>
                          <span aria-hidden="true">·</span>
                          <span>
                            <NoteRichText text={item.sectionHeading} />
                          </span>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => void handleCopyFormula(copyKey, item.formula)}
                            title="Copy formula"
                            aria-label="Copy formula"
                            className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:text-[#0F6CBD] dark:hover:text-[#479EF5] hover:bg-[#EAEAEA] dark:hover:bg-[#2E2E2E] cursor-pointer"
                          >
                            {isCopied ? (
                              <Check className="w-3.5 h-3.5 text-[#107C10] dark:text-[#54B054]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => void toggleFormulaBookmark(item.bookmarkKey)}
                            title="Remove formula bookmark"
                            aria-label="Remove formula bookmark"
                            className="p-1.5 rounded text-[#0F6CBD] dark:text-[#479EF5] hover:bg-[#EAEAEA] dark:hover:bg-[#2E2E2E] cursor-pointer"
                          >
                            <Bookmark className="w-3.5 h-3.5 fill-current" />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {parsed.clauses.map((clause, cIdx) => (
                          <div
                            key={cIdx}
                            className={
                              cIdx > 0
                                ? 'pt-2 border-t border-[#E6E6E6] dark:border-[#2E2E2E]'
                                : ''
                            }
                          >
                            {clause.label && (
                              <p className="text-[11px] font-semibold text-[#0F6CBD] dark:text-[#62ABF5] mb-0.5 leading-snug">
                                <NoteRichText text={clause.label} />
                              </p>
                            )}
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                              <code className="font-sans text-[14px] sm:text-[15px] font-medium tracking-[0.01em] leading-relaxed text-[#1A1A1A] dark:text-[#F5F5F5] break-words tabular-nums">
                                <NoteRichText text={clause.expression} isFormula />
                              </code>
                              {clause.note && (
                                <span className="text-xs text-[#616161] dark:text-[#ADADAD] leading-snug">
                                  <NoteRichText text={clause.note} />
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        ) : (
        <article
          ref={readerTopRef}
          className="fluent-card p-5 sm:p-8 min-w-0 scroll-mt-20"
        >
          {/* Reader Header */}
          <header className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#616161] dark:text-[#ADADAD]">
                <span className="font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
                  {activeNote.subject}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeUnit?.name || activeNote.unitId}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Chapter {activeNote.number}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeNote.sections.length} Sections</span>
              </div>

              <div className="flex flex-wrap items-center gap-2 print:hidden">
                <button
                  type="button"
                  onClick={() => void toggleChapterCompleted(activeNote.id)}
                  className={`h-8 px-3 text-xs rounded border font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isChapterCompleted(activeNote.id)
                      ? 'border-[#9FD89F] dark:border-[#245A24] bg-[#F1FAF1] dark:bg-[#133213] text-[#107C10] dark:text-[#54B054] font-semibold'
                      : 'border-[#D1D1D1] dark:border-[#424242] bg-white dark:bg-[#242424] text-[#242424] dark:text-white hover:bg-[#F5F5F5] dark:hover:bg-[#333333]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {isChapterCompleted(activeNote.id) ? 'Completed' : 'Mark Completed'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById('note-practice-drills')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="fluent-btn-secondary h-8 px-3 text-xs inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Target className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
                  <span>Chapter Drills</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigate({
                      view: 'practice',
                      examId: 'jee-main',
                      subject: activeNote.subject,
                    })
                  }
                  className="fluent-btn-secondary h-8 px-3 text-xs inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
                  <span>Question Bank</span>
                </button>
              </div>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#242424] dark:text-white">
              {activeNote.number}. {activeNote.title}
            </h2>

            <p className="text-[15px] leading-7 text-[#424242] dark:text-[#D6D6D6] max-w-[74ch]">
              <NoteRichText text={activeNote.summary} />
            </p>

            {/* Syllabus Topics Index */}
            {activeNote.topics.length > 0 && (
              <div className="pt-4 border-t border-[#E0E0E0] dark:border-[#383838]">
                <p className="text-xs font-semibold text-[#616161] dark:text-[#ADADAD] mb-2.5">
                  Syllabus Topics Covered ({activeNote.topics.length})
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[13px] text-[#242424] dark:text-[#E5E5E5]">
                  {activeNote.topics.map((topic, idx) => (
                    <div key={topic} className="flex items-baseline gap-2">
                      <span className="font-mono text-[11px] text-[#616161] dark:text-[#ADADAD] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className="leading-snug">
                        <NoteRichText text={topic} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Section Jump Links */}
            {activeNote.sections.length > 1 && (
              <div className="pt-4 border-t border-[#E0E0E0] dark:border-[#383838] print:hidden">
                <p className="text-xs font-semibold text-[#616161] dark:text-[#ADADAD] mb-2">
                  Jump to Section
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                  {activeNote.sections.map((sec, idx) => (
                    <button
                      key={`${sec.heading}-${idx}`}
                      type="button"
                      onClick={() => scrollToSection(idx)}
                      className="text-left text-[#0F6CBD] dark:text-[#479EF5] hover:underline font-medium cursor-pointer"
                    >
                      {String(idx + 1).padStart(2, '0')}. <NoteRichText text={sec.heading} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </header>

          {/* Note Sections */}
          <div className="mt-8 space-y-8">
            {activeNote.sections.map((section, secIdx) => {
              const sectionQuestionCount = section.questions?.length ?? 0;
              const allHintsOpen =
                sectionQuestionCount > 0 &&
                section.questions!.every(
                  (_, qIdx) => Boolean(openHints[`${activeNote.id}-${secIdx}-q-${qIdx}`])
                );

              return (
                <section
                  key={`${activeNote.id}-sec-${secIdx}`}
                  id={`note-section-${secIdx}`}
                  className="pt-7 border-t border-[#E0E0E0] dark:border-[#383838] scroll-mt-20 space-y-5"
                >
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#242424] dark:text-white">
                    <span className="font-mono text-base text-[#0F6CBD] dark:text-[#479EF5] tabular-nums mr-2">
                      {String(secIdx + 1).padStart(2, '0')}.
                    </span>
                    <NoteRichText text={section.heading} />
                  </h3>

                  {/* Prose Paragraphs */}
                  {section.paragraphs && section.paragraphs.length > 0 && (
                    <div className="space-y-3.5 max-w-[74ch]">
                      {section.paragraphs.map((para, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-[15px] leading-[1.75] text-[#242424] dark:text-[#E5E5E5]"
                        >
                          <NoteRichText text={para} />
                        </p>
                      ))}
                    </div>
                  )}

                  {/* Key Definitions */}
                  {section.definitions && section.definitions.length > 0 && (
                    <dl className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                      {section.definitions.map((def, dIdx) => (
                        <div
                          key={dIdx}
                          className="p-3.5 rounded-md border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1B1B1B]"
                        >
                          <dt className="text-[13px] font-semibold text-[#242424] dark:text-white">
                            <NoteRichText text={def.term} />
                          </dt>
                          <dd className="text-[13px] leading-relaxed text-[#424242] dark:text-[#D6D6D6] mt-1">
                            <NoteRichText text={def.meaning} />
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {/* Formatted Formulas Grid */}
                  {section.formulas && section.formulas.length > 0 && (
                    <div className="space-y-2.5 pt-1">
                      <p className="text-xs font-semibold text-[#616161] dark:text-[#ADADAD]">
                        Key Formulas &amp; Relations
                      </p>
                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-2.5">
                        {section.formulas.map((formula, fIdx) => {
                          const formulaKey = `${activeNote.id}-${secIdx}-f-${fIdx}`;
                          const bookmarkKey = makeFormulaBookmarkKey(activeNote.id, secIdx, fIdx);
                          const isBookmarked = isFormulaBookmarked(bookmarkKey);
                          const isCopied = copiedFormulaKey === formulaKey;
                          const parsed = parseFormulaEntry(formula);
                          const isWide =
                            parsed.clauses.length > 1 || formula.length > 92;

                          return (
                            <div
                              key={formulaKey}
                              className={`group flex items-start justify-between gap-3 rounded-md border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1B1B1B] px-4 py-3 print-avoid-break ${
                                isWide ? 'xl:col-span-2' : ''
                              }`}
                            >
                              <div className="min-w-0 flex-1 space-y-2">
                                {parsed.clauses.map((clause, cIdx) => (
                                  <div
                                    key={cIdx}
                                    className={
                                      cIdx > 0
                                        ? 'pt-2 border-t border-[#E6E6E6] dark:border-[#2E2E2E]'
                                        : ''
                                    }
                                  >
                                    {clause.label && (
                                      <p className="text-[11px] font-semibold text-[#0F6CBD] dark:text-[#62ABF5] mb-0.5 leading-snug">
                                        <NoteRichText text={clause.label} />
                                      </p>
                                    )}
                                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                      <code className="font-sans text-[14px] sm:text-[15px] font-medium tracking-[0.01em] leading-relaxed text-[#1A1A1A] dark:text-[#F5F5F5] break-words tabular-nums">
                                        <NoteRichText text={clause.expression} isFormula />
                                      </code>
                                      {clause.note && (
                                        <span className="text-xs text-[#616161] dark:text-[#ADADAD] leading-snug">
                                          <NoteRichText text={clause.note} />
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <div className="print:hidden flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => void toggleFormulaBookmark(bookmarkKey)}
                                  title={isBookmarked ? 'Remove formula bookmark' : 'Bookmark formula'}
                                  aria-label={isBookmarked ? 'Remove formula bookmark' : 'Bookmark formula'}
                                  className={`p-1.5 rounded hover:bg-[#EAEAEA] dark:hover:bg-[#2E2E2E] cursor-pointer transition-colors ${
                                    isBookmarked
                                      ? 'text-[#0F6CBD] dark:text-[#479EF5]'
                                      : 'text-[#616161] dark:text-[#ADADAD] hover:text-[#0F6CBD] dark:hover:text-[#479EF5]'
                                  }`}
                                >
                                  <Bookmark
                                    className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`}
                                  />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void handleCopyFormula(formulaKey, formula)}
                                  title="Copy formula"
                                  aria-label="Copy formula"
                                  className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:text-[#0F6CBD] dark:hover:text-[#479EF5] hover:bg-[#EAEAEA] dark:hover:bg-[#2E2E2E] cursor-pointer"
                                >
                                  {isCopied ? (
                                    <Check className="w-3.5 h-3.5 text-[#107C10] dark:text-[#54B054]" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Bullet Points with Bold Lead Labels */}
                  {section.bulletPoints && section.bulletPoints.length > 0 && (
                    <ul className="space-y-2.5 max-w-[74ch] list-disc pl-5 text-[14px] leading-relaxed text-[#242424] dark:text-[#E5E5E5]">
                      {section.bulletPoints.map((point, bIdx) => {
                        const split = splitLeadLabel(point);
                        if (split) {
                          return (
                            <li key={bIdx}>
                              <span className="font-semibold text-[#242424] dark:text-white">
                                <NoteRichText text={split.lead} />:
                              </span>{' '}
                              <NoteRichText text={split.rest} />
                            </li>
                          );
                        }
                        return (
                          <li key={bIdx}>
                            <NoteRichText text={point} />
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  {/* Structured Comparison / Reference Tables */}
                  {section.tables && section.tables.length > 0 && (
                    <div className="space-y-4 pt-1">
                      {section.tables.map((table, tIdx) => (
                        <div
                          key={tIdx}
                          className="rounded-md border border-[#E0E0E0] dark:border-[#383838] overflow-hidden print-avoid-break"
                        >
                          {table.caption && (
                            <div className="px-4 py-2.5 bg-[#FAFAFA] dark:bg-[#1B1B1B] border-b border-[#E0E0E0] dark:border-[#383838] text-xs font-semibold text-[#242424] dark:text-white">
                              <NoteRichText text={table.caption} />
                            </div>
                          )}
                          <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse text-[13px]">
                              <thead>
                                <tr className="bg-[#F5F5F5] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838]">
                                  {table.headers.map((header, hIdx) => (
                                    <th
                                      key={hIdx}
                                      className="px-3.5 py-2.5 font-semibold text-[#242424] dark:text-white whitespace-nowrap"
                                    >
                                      <NoteRichText text={header} />
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E0E0E0] dark:divide-[#333333]">
                                {table.rows.map((row, rIdx) => (
                                  <tr
                                    key={rIdx}
                                    className="even:bg-[#FAFAFA]/70 dark:even:bg-[#1B1B1B]/50 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A]/70 transition-colors"
                                  >
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={`px-3.5 py-2.5 text-[#242424] dark:text-[#E5E5E5] align-top tabular-nums ${
                                          cIdx === 0 ? 'font-medium' : ''
                                        }`}
                                      >
                                        <NoteRichText text={cell} />
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Callouts */}
                  {section.callouts && section.callouts.length > 0 && (
                    <div className="space-y-3 pt-1">
                      {section.callouts.map((callout, cIdx) => {
                        const style = getCalloutPresentation(callout.kind);
                        const CalloutIcon = style.icon;
                        return (
                          <div
                            key={cIdx}
                            className={`rounded-md border p-4 space-y-2 print-avoid-break ${style.boxClass}`}
                          >
                            <div className="flex items-center gap-2 text-xs font-semibold">
                              <CalloutIcon className="w-4 h-4 shrink-0" />
                              <span>
                                {style.label} · <NoteRichText text={callout.title} />
                              </span>
                            </div>
                            <p className={`text-[13px] leading-relaxed ${style.bodyClass}`}>
                              <NoteRichText text={callout.body} />
                            </p>
                            {callout.points && callout.points.length > 0 && (
                              <ul
                                className={`list-disc pl-5 space-y-1.5 text-[13px] leading-relaxed ${style.bodyClass}`}
                              >
                                {callout.points.map((pt, ptIdx) => (
                                  <li key={ptIdx}>
                                    <NoteRichText text={pt} />
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Check Yourself Questions with Toggleable Hints */}
                  {section.questions && section.questions.length > 0 && (
                    <div className="space-y-3 pt-2">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-xs font-semibold text-[#616161] dark:text-[#ADADAD]">
                          Self-Check Practice Prompts ({sectionQuestionCount})
                        </p>
                        {sectionQuestionCount > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              toggleSectionHints(secIdx, sectionQuestionCount, !allHintsOpen)
                            }
                            className="print:hidden text-xs font-medium text-[#0F6CBD] dark:text-[#479EF5] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {allHintsOpen ? 'Hide All Hints' : 'Reveal All Hints'}
                          </button>
                        )}
                      </div>
                      <div className="space-y-3">
                        {section.questions.map((question, qIdx) => {
                          const hintKey = `${activeNote.id}-${secIdx}-q-${qIdx}`;
                          const isOpen = Boolean(openHints[hintKey]);
                          return (
                            <div
                              key={hintKey}
                              className="rounded-md border border-[#E0E0E0] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#1B1B1B] p-4 space-y-2.5 print-avoid-break"
                            >
                              <div className="flex items-center justify-between gap-2 text-xs text-[#616161] dark:text-[#ADADAD]">
                                <span className="inline-flex items-center gap-1.5 font-semibold text-[#242424] dark:text-white">
                                  <HelpCircle className="w-3.5 h-3.5 text-[#0F6CBD] dark:text-[#479EF5]" />
                                  <span className="tabular-nums">Question {qIdx + 1}</span>
                                </span>
                                <span>{question.level}</span>
                              </div>
                              <p className="text-[14px] leading-relaxed text-[#242424] dark:text-[#F0F0F0]">
                                <NoteRichText text={question.q} />
                              </p>
                              <div className="print:hidden">
                                <button
                                  type="button"
                                  onClick={() => toggleHint(hintKey)}
                                  aria-expanded={isOpen}
                                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                                >
                                  {isOpen ? (
                                    <>
                                      <ChevronUp className="w-3.5 h-3.5" />
                                      <span>Hide Solution Hint</span>
                                    </>
                                  ) : (
                                    <>
                                      <ChevronDown className="w-3.5 h-3.5" />
                                      <span>Show Solution Hint</span>
                                    </>
                                  )}
                                </button>
                              </div>
                              {isOpen && (
                                <div className="pt-2.5 border-t border-[#E0E0E0] dark:border-[#333333] text-[13px] leading-relaxed text-[#424242] dark:text-[#D6D6D6]">
                                  <span className="font-semibold text-[#242424] dark:text-white">
                                    Approach:{' '}
                                  </span>
                                  <NoteRichText text={question.hint} />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Chapter-Matched JEE Practice Drills */}
          <NoteChapterDrills note={activeNote} />

          {/* Chapter Previous / Next Footer Navigation */}
          <footer className="mt-10 pt-6 border-t border-[#E0E0E0] dark:border-[#383838] print:hidden flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {prevChapter ? (
              <button
                type="button"
                onClick={() => handleSelectChapter(prevChapter)}
                className="fluent-btn-secondary px-4 py-2.5 text-left inline-flex items-center gap-2.5 cursor-pointer max-w-full sm:max-w-[48%]"
              >
                <ArrowLeft className="w-4 h-4 shrink-0 text-[#616161] dark:text-[#ADADAD]" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Previous Chapter</p>
                  <p className="text-xs font-semibold text-[#242424] dark:text-white truncate">
                    {prevChapter.number}. {prevChapter.title}
                  </p>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextChapter && (
              <button
                type="button"
                onClick={() => handleSelectChapter(nextChapter)}
                className="fluent-btn-secondary px-4 py-2.5 text-right inline-flex items-center justify-end gap-2.5 cursor-pointer max-w-full sm:max-w-[48%] ml-auto"
              >
                <div className="min-w-0">
                  <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">Next Chapter</p>
                  <p className="text-xs font-semibold text-[#242424] dark:text-white truncate">
                    {nextChapter.number}. {nextChapter.title}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0 text-[#616161] dark:text-[#ADADAD]" />
              </button>
            )}
          </footer>
        </article>
        )}
      </div>
    </div>
  );
}
