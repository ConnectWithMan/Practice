import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  CreditCard,
  FileText,
  HelpCircle,
  Home,
  Layers,
  ListChecks,
  LogOut,
  Menu,
  Moon,
  NotebookText,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Shield,
  Sun,
  Timer,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { JEE_CHAPTER_NOTES } from '../data/jeeNotesData';
import type { AppRoute } from '../types/exam';

interface AppShellLayoutProps {
  children: React.ReactNode;
}

export function AppShellLayout({ children }: AppShellLayoutProps) {
  const {
    route,
    navigate,
    theme,
    toggleTheme,
    user,
    profile,
    isAdmin,
    signInWithGoogle,
    signOut,
    exams,
    tests,
    testSeries,
    hasTestAccess,
    openPackageModal,
  } = useApp();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const accountRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  type NavItem =
    | {
        label: string;
        icon: React.ComponentType<{ className?: string }>;
        target: AppRoute;
        activeViews: AppRoute['view'][];
      }
    | {
        label: string;
        icon: React.ComponentType<{ className?: string }>;
        href: string;
      };

  type NavSection = {
    title: string;
    items: NavItem[];
  };

  const navSections: NavSection[] = [
    {
      title: 'Workspace',
      items: [
        { label: 'Home', icon: Home, target: { view: 'home' }, activeViews: ['home'] },
        {
          label: 'Performance',
          icon: BarChart3,
          target: { view: 'performance' },
          activeViews: ['performance', 'results'],
        },
      ],
    },
    {
      title: 'Prepare & Practice',
      items: [
        {
          label: 'Exams',
          icon: BookOpen,
          target: { view: 'exams' },
          activeViews: ['exams', 'exam-detail'],
        },
        {
          label: 'Study Notes',
          icon: NotebookText,
          target: { view: 'notes' },
          activeViews: ['notes'],
        },
        {
          label: 'Question Bank',
          icon: ListChecks,
          target: { view: 'practice' },
          activeViews: ['practice'],
        },
        {
          label: 'Custom Quizzes',
          icon: Timer,
          target: { view: 'quizzes' },
          activeViews: ['quizzes', 'custom-quiz'],
        },
        {
          label: 'Mock Tests',
          icon: ClipboardCheck,
          target: { view: 'mock-tests' },
          activeViews: ['mock-tests', 'mock-paper'],
        },
        {
          label: 'PYQ Papers',
          icon: FileText,
          target: { view: 'pyqs' },
          activeViews: ['pyqs'],
        },
      ],
    },
    {
      title: 'Plans & Account',
      items: [
        {
          label: 'Test Series',
          icon: Layers,
          target: { view: 'test-series' },
          activeViews: ['test-series'],
        },
        {
          label: 'Account',
          icon: User,
          target: { view: 'account' },
          activeViews: ['account'],
        },
      ],
    },
  ];

  // Contextual breadcrumb segments for Top Navbar (without repeating brand text)
  const breadcrumbs = useMemo(() => {
    const crumbs: { label: string; target?: AppRoute }[] = [];
    switch (route.view) {
      case 'home':
        crumbs.push({ label: 'Home' });
        break;
      case 'exams':
        crumbs.push({ label: 'Exams' });
        break;
      case 'exam-detail': {
        const exam = exams.find((e) => e.id === route.examId);
        crumbs.push({ label: 'Exams', target: { view: 'exams' } });
        crumbs.push({ label: exam?.shortName || route.examId });
        break;
      }
      case 'mock-tests':
        crumbs.push({ label: 'Mock Tests' });
        break;
      case 'test-series':
        crumbs.push({ label: 'Test Series' });
        break;
      case 'pyqs':
        crumbs.push({ label: 'PYQ Papers' });
        break;
      case 'practice':
        crumbs.push({ label: 'Question Bank' });
        break;
      case 'notes': {
        if (route.slug) {
          const note = JEE_CHAPTER_NOTES.find(
            (n) => n.slug === route.slug || n.chapterSlug === route.slug || n.id === route.slug
          );
          if (note) {
            crumbs.push({ label: 'Study Notes', target: { view: 'notes' } });
            crumbs.push({ label: `${note.number}. ${note.title}` });
            break;
          }
        }
        crumbs.push({ label: 'Study Notes' });
        break;
      }
      case 'quizzes':
        crumbs.push({ label: 'Custom Quizzes' });
        break;
      case 'performance':
        crumbs.push({
          label:
            route.tab === 'mistakes'
              ? 'Mistake Notebook'
              : route.tab === 'history'
              ? 'Attempt History'
              : 'Performance',
        });
        break;
      case 'account':
        crumbs.push({ label: 'Account & Purchases' });
        break;
      case 'mock-paper': {
        const mock = tests.find((t) => t.id === route.testId);
        crumbs.push({ label: 'Mock Tests', target: { view: 'mock-tests' } });
        crumbs.push({ label: mock?.title || 'Full Syllabus Mock Paper' });
        break;
      }
      case 'results':
        crumbs.push({ label: 'Performance', target: { view: 'performance' } });
        crumbs.push({ label: 'Performance Report' });
        break;
      case 'admin':
        crumbs.push({ label: 'Admin Console' });
        break;
    }
    return crumbs;
  }, [route, exams, tests]);

  // Global Command Search Results
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { exams: [], tests: [], series: [], notes: [] };
    return {
      exams: exams
        .filter(
          (e) =>
            e.name.toLowerCase().includes(q) ||
            e.shortName.toLowerCase().includes(q) ||
            e.category.toLowerCase().includes(q)
        )
        .slice(0, 3),
      tests: tests
        .filter((t) => t.title.toLowerCase().includes(q) || t.examId.toLowerCase().includes(q))
        .slice(0, 4),
      series: testSeries
        .filter((s) => s.title.toLowerCase().includes(q))
        .slice(0, 3),
      notes: JEE_CHAPTER_NOTES.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.subject.toLowerCase().includes(q) ||
          n.topics.some((t) => t.toLowerCase().includes(q))
      ).slice(0, 4),
    };
  }, [searchQuery, exams, tests, testSeries]);

  const hasSearchMatches =
    searchResults.exams.length > 0 ||
    searchResults.tests.length > 0 ||
    searchResults.series.length > 0 ||
    searchResults.notes.length > 0;

  const handleNav = (target: AppRoute) => {
    navigate(target);
    setMobileOpen(false);
    setAccountOpen(false);
    setSearchFocused(false);
    setSearchQuery('');
  };

  const userInitials = useMemo(() => {
    const name = profile?.displayName || user?.displayName || 'S';
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }, [profile?.displayName, user?.displayName]);

  return (
    <div className="min-h-screen flex bg-[#F5F5F5] dark:bg-[#141414] text-[#242424] dark:text-white">
      {/* Desktop Fluent 2 Left Navigation Rail */}
      <aside
        aria-label="Main navigation"
        className={`hidden lg:flex print:hidden flex-col shrink-0 bg-[#F0F0F0] dark:bg-[#1B1B1B] border-r border-[#E0E0E0] dark:border-[#333333] sticky top-0 h-screen transition-[width] duration-150 ${
          collapsed ? 'w-[68px]' : 'w-[248px]'
        }`}
      >
        {/* Rail Brand Header */}
        <div
          className={`h-14 flex items-center border-b border-[#E0E0E0] dark:border-[#333333] ${
            collapsed ? 'justify-center px-2' : 'px-3.5'
          }`}
        >
          <button
            type="button"
            onClick={() => handleNav({ view: 'home' })}
            title={collapsed ? 'Famral Practice' : undefined}
            className="flex items-center gap-2.5 min-w-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F6CBD] rounded"
          >
            <img
              src="/assets/aistudio/famral_b297effa.webp"
              alt="Famral Practice logo"
              width={28}
              height={28}
              className="w-7 h-7 rounded-md object-cover shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
            />
            {!collapsed && (
              <span className="font-display text-sm font-bold tracking-tight text-[#242424] dark:text-white whitespace-nowrap truncate">
                Famral Practice
              </span>
            )}
          </button>
        </div>

        {/* Navigation Links with Fluent 2 Vertical Active Bar */}
        <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-0.5">
          {navSections.map((section, sectionIdx) => (
            <div key={section.title}>
              {sectionIdx > 0 && (
                <div className="my-2.5 border-t border-[#E0E0E0] dark:border-[#333333]" />
              )}
              {!collapsed && (
                <p className="px-3 pt-1 pb-1.5 text-[11px] font-semibold text-[#616161] dark:text-[#9E9E9E]">
                  {section.title}
                </p>
              )}
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  if ('href' in item) {
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={collapsed ? `${item.label} (opens in new tab)` : undefined}
                        className={`relative w-full h-10 flex items-center gap-3 rounded-md text-[13px] transition-colors cursor-pointer whitespace-nowrap text-[#424242] dark:text-[#D6D6D6] hover:bg-[#E6E6E6] dark:hover:bg-[#292929]/70 font-medium ${
                          collapsed ? 'justify-center px-0' : 'px-3'
                        }`}
                      >
                        <Icon className="w-[18px] h-[18px] shrink-0 text-[#616161] dark:text-[#ADADAD]" />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </a>
                    );
                  }
                  const active = item.activeViews.includes(route.view);
                  return (
                    <button
                      key={item.label}
                      type="button"
                      title={collapsed ? item.label : undefined}
                      onClick={() => handleNav(item.target)}
                      className={`relative w-full h-10 flex items-center gap-3 rounded-md text-[13px] transition-colors cursor-pointer whitespace-nowrap ${
                        collapsed ? 'justify-center px-0' : 'px-3'
                      } ${
                        active
                          ? 'bg-white dark:bg-[#292929] text-[#242424] dark:text-white font-semibold shadow-[0_0_2px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.1)]'
                          : 'text-[#424242] dark:text-[#D6D6D6] hover:bg-[#E6E6E6] dark:hover:bg-[#292929]/70 font-medium'
                      }`}
                    >
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-[#0F6CBD] dark:bg-[#479EF5]"
                        />
                      )}
                      <Icon
                        className={`w-[18px] h-[18px] shrink-0 ${
                          active ? 'text-[#0F6CBD] dark:text-[#479EF5]' : 'text-[#616161] dark:text-[#ADADAD]'
                        }`}
                      />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {isAdmin && (
            <>
              <div className="my-3 border-t border-[#E0E0E0] dark:border-[#333333]" />
              {!collapsed && (
                <p className="px-3 pt-1 pb-1.5 text-[11px] font-semibold text-[#616161] dark:text-[#9E9E9E]">
                  Operations
                </p>
              )}
              <button
                type="button"
                title={collapsed ? 'Admin Console' : undefined}
                onClick={() => handleNav({ view: 'admin' })}
                className={`relative w-full h-10 flex items-center gap-3 rounded-md text-[13px] transition-colors cursor-pointer whitespace-nowrap ${
                  collapsed ? 'justify-center px-0' : 'px-3'
                } ${
                  route.view === 'admin'
                    ? 'bg-white dark:bg-[#292929] text-[#242424] dark:text-white font-semibold shadow-[0_0_2px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.1)]'
                    : 'text-[#424242] dark:text-[#D6D6D6] hover:bg-[#E6E6E6] dark:hover:bg-[#292929]/70 font-medium'
                }`}
              >
                {route.view === 'admin' && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-[#0F6CBD] dark:bg-[#479EF5]"
                  />
                )}
                <Shield
                  className={`w-[18px] h-[18px] shrink-0 ${
                    route.view === 'admin'
                      ? 'text-[#0F6CBD] dark:text-[#479EF5]'
                      : 'text-[#616161] dark:text-[#ADADAD]'
                  }`}
                />
                {!collapsed && <span className="truncate">Admin Console</span>}
              </button>
            </>
          )}
        </nav>

        {/* Sidebar Footer: Collapse Toggle */}
        <div className="p-2.5 border-t border-[#E0E0E0] dark:border-[#333333]">
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            aria-label={collapsed ? 'Expand sidebar menu' : 'Collapse sidebar menu'}
            className={`w-full h-9 flex items-center gap-2.5 rounded text-xs font-medium text-[#424242] dark:text-[#D6D6D6] hover:bg-[#E6E6E6] dark:hover:bg-[#292929] transition-colors cursor-pointer ${
              collapsed ? 'justify-center px-0' : 'px-3'
            }`}
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4 text-[#616161] dark:text-[#ADADAD] shrink-0" />
            ) : (
              <PanelLeftClose className="w-4 h-4 text-[#616161] dark:text-[#ADADAD] shrink-0" />
            )}
            {!collapsed && <span className="truncate">Collapse Menu</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Slide-Over Fluent 2 Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] h-full bg-[#F0F0F0] dark:bg-[#1B1B1B] border-r border-[#E0E0E0] dark:border-[#333333] flex flex-col z-10">
            <div className="h-14 px-4 flex items-center justify-between border-b border-[#E0E0E0] dark:border-[#333333]">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/aistudio/famral_b297effa.webp"
                  alt="Famral Practice logo"
                  width={28}
                  height={28}
                  className="w-7 h-7 rounded-md object-cover shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
                />
                <span className="font-display text-sm font-bold text-[#242424] dark:text-white">
                  Famral Practice
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:bg-[#E5E5E5] dark:hover:bg-[#2E2E2E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-2.5 space-y-1">
              {navSections.map((section, sectionIdx) => (
                <div key={section.title}>
                  {sectionIdx > 0 && (
                    <div className="my-2.5 border-t border-[#E0E0E0] dark:border-[#333333]" />
                  )}
                  <p className="px-3.5 pt-1 pb-1.5 text-[11px] font-semibold text-[#616161] dark:text-[#9E9E9E]">
                    {section.title}
                  </p>
                  <div className="space-y-1">
                    {section.items.map((item) => {
                      const Icon = item.icon;
                      if ('href' in item) {
                        return (
                          <a
                            key={item.label}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMobileOpen(false)}
                            className="relative w-full h-11 px-3.5 flex items-center gap-3 rounded-md text-sm transition-colors cursor-pointer whitespace-nowrap text-[#424242] dark:text-[#D6D6D6] hover:bg-[#E6E6E6] dark:hover:bg-[#292929]"
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <span>{item.label}</span>
                          </a>
                        );
                      }
                      const active = item.activeViews.includes(route.view);
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => handleNav(item.target)}
                          className={`relative w-full h-11 px-3.5 flex items-center gap-3 rounded-md text-sm transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-white dark:bg-[#292929] text-[#242424] dark:text-white font-semibold shadow-xs'
                              : 'text-[#424242] dark:text-[#D6D6D6] hover:bg-[#E6E6E6] dark:hover:bg-[#292929]'
                          }`}
                        >
                          {active && (
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-full bg-[#0F6CBD] dark:bg-[#479EF5]"
                            />
                          )}
                          <Icon className="w-4 h-4 shrink-0" />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {isAdmin && (
                <div>
                  <div className="my-2.5 border-t border-[#E0E0E0] dark:border-[#333333]" />
                  <p className="px-3.5 pt-1 pb-1.5 text-[11px] font-semibold text-[#616161] dark:text-[#9E9E9E]">
                    Operations
                  </p>
                  <button
                    type="button"
                    onClick={() => handleNav({ view: 'admin' })}
                    className={`relative w-full h-11 px-3.5 flex items-center gap-3 rounded-md text-sm transition-colors cursor-pointer whitespace-nowrap ${
                      route.view === 'admin'
                        ? 'bg-white dark:bg-[#292929] text-[#242424] dark:text-white font-semibold shadow-xs'
                        : 'text-[#424242] dark:text-[#D6D6D6] hover:bg-[#E6E6E6] dark:hover:bg-[#292929]'
                    }`}
                  >
                    {route.view === 'admin' && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-full bg-[#0F6CBD] dark:bg-[#479EF5]"
                      />
                    )}
                    <Shield className="w-4 h-4 shrink-0 text-[#0F6CBD] dark:text-[#479EF5]" />
                    <span>Admin Console</span>
                  </button>
                </div>
              )}
            </nav>
          </aside>
        </div>
      )}

      {/* Right Main Column: Persistent Top Command Bar + Viewport */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Fluent 2 Top Command Bar (56px, Mica-inspired frosted surface) */}
        <header className="sticky top-0 z-30 h-14 print:hidden bg-white/95 dark:bg-[#1F1F1F]/95 backdrop-blur-md border-b border-[#E0E0E0] dark:border-[#333333] px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Left: Mobile Menu + Contextual Breadcrumbs */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded text-[#424242] dark:text-[#D6D6D6] hover:bg-[#F0F0F0] dark:hover:bg-[#2E2E2E] cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm min-w-0">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <React.Fragment key={`${crumb.label}-${idx}`}>
                    {idx > 0 && (
                      <ChevronRight className="w-3.5 h-3.5 text-[#8A8A8A] shrink-0" />
                    )}
                    {crumb.target && !isLast ? (
                      <button
                        type="button"
                        onClick={() => handleNav(crumb.target!)}
                        className="text-[#616161] dark:text-[#ADADAD] hover:text-[#242424] dark:hover:text-white transition-colors truncate cursor-pointer"
                      >
                        {crumb.label}
                      </button>
                    ) : (
                      <span className="font-semibold text-[#242424] dark:text-white truncate">
                        {crumb.label}
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          </div>

          {/* Center: Functional Global Search Box (Fluent 2 bottom-accent input) */}
          <div ref={searchRef} className="hidden md:block relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#616161] dark:text-[#ADADAD] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search JEE Main, JEE Advanced, BITSAT, mocks, PYQs..."
              aria-label="Search exams, mock tests, and PYQs"
              className="fluent-input w-full h-9 pl-9 pr-3 text-[13px] placeholder:text-[#707070] dark:placeholder:text-[#9E9E9E]"
            />

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white dark:bg-[#292929] border border-[#E0E0E0] dark:border-[#424242] rounded-lg shadow-[0_8px_16px_rgba(0,0,0,0.14)] py-2 z-50 max-h-96 overflow-y-auto">
                {!hasSearchMatches ? (
                  <p className="px-4 py-3 text-xs text-[#616161] dark:text-[#ADADAD]">
                    No exams, mock tests, or series matched "{searchQuery}".
                  </p>
                ) : (
                  <>
                    {searchResults.exams.length > 0 && (
                      <div className="px-2 pb-1.5">
                        <p className="px-2 py-1 text-[11px] font-semibold text-[#616161] dark:text-[#9E9E9E]">
                          Exams
                        </p>
                        {searchResults.exams.map((ex) => (
                          <button
                            key={ex.id}
                            type="button"
                            onClick={() => handleNav({ view: 'exam-detail', examId: ex.id })}
                            className="w-full text-left px-2.5 py-2 rounded text-xs hover:bg-[#F5F5F5] dark:hover:bg-[#333333] flex items-center justify-between cursor-pointer"
                          >
                            <span className="font-medium text-[#242424] dark:text-white">
                              {ex.name}
                            </span>
                            <span className="text-[#616161] dark:text-[#ADADAD]">{ex.category}</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {searchResults.tests.length > 0 && (
                      <div className="px-2 pb-1.5 border-t border-[#E0E0E0] dark:border-[#383838] pt-1.5">
                        <p className="px-2 py-1 text-[11px] font-semibold text-[#616161] dark:text-[#9E9E9E]">
                          Mock Tests & PYQs
                        </p>
                        {searchResults.tests.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => {
                              if (hasTestAccess(t)) {
                                handleNav({ view: 'test-runner', testId: t.id });
                              } else {
                                setSearchFocused(false);
                                setSearchQuery('');
                                openPackageModal({ test: t });
                              }
                            }}
                            className="w-full text-left px-2.5 py-2 rounded text-xs hover:bg-[#F5F5F5] dark:hover:bg-[#333333] flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <span className="font-medium text-[#242424] dark:text-white truncate">
                              {t.title}
                            </span>
                            <span className="font-mono text-[11px] text-[#0F6CBD] dark:text-[#479EF5] shrink-0">
                              {hasTestAccess(t) ? 'Start' : 'Unlock'}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                    {searchResults.series.length > 0 && (
                      <div className="px-2 pb-1.5 border-t border-[#E0E0E0] dark:border-[#383838] pt-1.5">
                        <p className="px-2 py-1 text-[11px] font-semibold text-[#616161] dark:text-[#9E9E9E]">
                          Test Series
                        </p>
                        {searchResults.series.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                              setSearchFocused(false);
                              setSearchQuery('');
                              openPackageModal({ series: s });
                            }}
                            className="w-full text-left px-2.5 py-2 rounded text-xs hover:bg-[#F5F5F5] dark:hover:bg-[#333333] flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <span className="font-medium text-[#242424] dark:text-white truncate">
                              {s.title}
                            </span>
                            <span className="font-mono text-[11px] text-[#616161] dark:text-[#ADADAD] shrink-0">
                              {s.totalTests} tests
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                    {searchResults.notes.length > 0 && (
                      <div className="px-2 border-t border-[#E0E0E0] dark:border-[#383838] pt-1.5">
                        <p className="px-2 py-1 text-[11px] font-semibold text-[#616161] dark:text-[#9E9E9E]">
                          JEE Study Notes
                        </p>
                        {searchResults.notes.map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() =>
                              handleNav({ view: 'notes', subject: n.subject, slug: n.slug })
                            }
                            className="w-full text-left px-2.5 py-2 rounded text-xs hover:bg-[#F5F5F5] dark:hover:bg-[#333333] flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <span className="font-medium text-[#242424] dark:text-white truncate">
                              {n.number}. {n.title}
                            </span>
                            <span className="text-[11px] text-[#0F6CBD] dark:text-[#479EF5] shrink-0">
                              {n.subject}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>

          {/* Right: Help + Single Primary Action / Fluent Persona Button */}
          <div className="flex items-center gap-2 shrink-0" ref={accountRef}>
            <a
              href="https://www.famral.com/contact"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Help & Support"
              title="Help & Support"
              className="fluent-btn-secondary inline-flex items-center gap-1.5 h-9 px-3 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#616161] dark:text-[#ADADAD] shrink-0" />
              <span className="hidden sm:inline">Help</span>
            </a>
            {user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setAccountOpen((prev) => !prev)}
                  aria-expanded={accountOpen}
                  className="inline-flex items-center gap-2 h-9 pl-1.5 pr-2.5 rounded border border-[#E0E0E0] dark:border-[#3D3D3D] bg-[#FAFAFA] dark:bg-[#292929] hover:bg-[#F0F0F0] dark:hover:bg-[#333333] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span className="w-6 h-6 rounded-full bg-[#0F6CBD] text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
                    {userInitials}
                  </span>
                  <span className="hidden sm:inline text-xs font-medium text-[#242424] dark:text-white max-w-[120px] truncate">
                    {profile?.displayName || user.displayName || 'Account'}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#616161] dark:text-[#ADADAD]" />
                </button>

                {accountOpen && (
                  <div className="absolute right-0 mt-1.5 w-60 bg-white dark:bg-[#292929] border border-[#E0E0E0] dark:border-[#424242] rounded-lg shadow-[0_8px_16px_rgba(0,0,0,0.14)] py-1.5 z-50">
                    <div className="px-3.5 py-2.5 border-b border-[#E0E0E0] dark:border-[#383838]">
                      <p className="text-xs font-semibold text-[#242424] dark:text-white truncate">
                        {profile?.displayName || user.displayName || 'Student'}
                      </p>
                      <p className="text-[11px] text-[#616161] dark:text-[#ADADAD] truncate mt-0.5">
                        {user.email}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleNav({ view: 'account', tab: 'profile' })}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-[#242424] dark:text-[#D6D6D6] hover:bg-[#F5F5F5] dark:hover:bg-[#333333] cursor-pointer"
                    >
                      <User className="w-4 h-4 text-[#616161] dark:text-[#ADADAD]" />
                      <span>My Account</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav({ view: 'account', tab: 'purchases' })}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-[#242424] dark:text-[#D6D6D6] hover:bg-[#F5F5F5] dark:hover:bg-[#333333] cursor-pointer"
                    >
                      <CreditCard className="w-4 h-4 text-[#616161] dark:text-[#ADADAD]" />
                      <span>Purchases &amp; Billing</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav({ view: 'performance' })}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-[#242424] dark:text-[#D6D6D6] hover:bg-[#F5F5F5] dark:hover:bg-[#333333] cursor-pointer"
                    >
                      <BarChart3 className="w-4 h-4 text-[#616161] dark:text-[#ADADAD]" />
                      <span>Performance</span>
                    </button>
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => handleNav({ view: 'admin' })}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-[#242424] dark:text-[#D6D6D6] hover:bg-[#F5F5F5] dark:hover:bg-[#333333] cursor-pointer"
                      >
                        <Shield className="w-4 h-4 text-[#0F6CBD] dark:text-[#479EF5]" />
                        <span>Admin Console</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={toggleTheme}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-[#242424] dark:text-[#D6D6D6] hover:bg-[#F5F5F5] dark:hover:bg-[#333333] cursor-pointer"
                    >
                      {theme === 'dark' ? (
                        <Sun className="w-4 h-4 text-[#FAA06B]" />
                      ) : (
                        <Moon className="w-4 h-4 text-[#616161]" />
                      )}
                      <span>{theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
                    </button>
                    <div className="my-1 border-t border-[#E0E0E0] dark:border-[#383838]" />
                    <button
                      type="button"
                      onClick={() => {
                        setAccountOpen(false);
                        void signOut();
                      }}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-[#C50F1F] dark:text-[#F1707B] hover:bg-[#FDF3F4] dark:hover:bg-[#3D1B1F] cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="fluent-btn-primary h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sign In
              </button>
            )}
          </div>
        </header>

        {/* Scrollable Content Canvas */}
        <main className="flex-1 min-w-0">
          {children}
        </main>

        {/* Minimal App Footer */}
        <footer className="mt-10 print:hidden border-t border-[#E0E0E0] dark:border-[#333333] bg-[#FAFAFA] dark:bg-[#1B1B1B] px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#616161] dark:text-[#ADADAD]">
          <p>© {new Date().getFullYear()} Famral Practice · Practice. Prepare. Perform.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNav({ view: 'exams' })}
              className="hover:text-[#0F6CBD] dark:hover:text-[#479EF5] cursor-pointer"
            >
              Exams
            </button>
            <button
              type="button"
              onClick={() => handleNav({ view: 'mock-tests' })}
              className="hover:text-[#0F6CBD] dark:hover:text-[#479EF5] cursor-pointer"
            >
              Mock Tests
            </button>
            <button
              type="button"
              onClick={() => handleNav({ view: 'pyqs' })}
              className="hover:text-[#0F6CBD] dark:hover:text-[#479EF5] cursor-pointer"
            >
              PYQ Papers
            </button>
            <button
              type="button"
              onClick={() => handleNav({ view: 'practice' })}
              className="hover:text-[#0F6CBD] dark:hover:text-[#479EF5] cursor-pointer"
            >
              Question Bank
            </button>
            <button
              type="button"
              onClick={() => handleNav({ view: 'quizzes' })}
              className="hover:text-[#0F6CBD] dark:hover:text-[#479EF5] cursor-pointer"
            >
              Quizzes
            </button>
            <button
              type="button"
              onClick={() => handleNav({ view: 'notes' })}
              className="hover:text-[#0F6CBD] dark:hover:text-[#479EF5] cursor-pointer"
            >
              Study Notes
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="hover:text-[#0F6CBD] dark:hover:text-[#479EF5] cursor-pointer"
            >
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
