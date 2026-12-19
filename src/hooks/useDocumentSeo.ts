import { useEffect } from 'react';
import { serializeRouteToPath, useApp } from '../context/AppContext';
import { JEE_CHAPTER_NOTES } from '../data/jeeNotesData';

const SITE_NAME = 'Famral Practice';
const LOGO_PATH = '/assets/aistudio/famral_b297effa.webp';
const DEFAULT_TITLE = 'Famral Practice — JEE 2027 Mock Tests, Test Series & PYQs';
const DEFAULT_DESCRIPTION =
  'Attempt timed JEE Main & Advanced 2027 mock tests, official 2017–2026 previous-year papers with answer keys, question bank, and score analytics on Famral Practice.';

function upsertMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string
) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(id: string, payload: Record<string, unknown>) {
  let script = document.head.querySelector<HTMLScriptElement>(`script#${id}`);
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export function useDocumentSeo() {
  const { route, exams, tests, testSeries } = useApp();

  useEffect(() => {
    const origin = window.location.origin;
    const baseUrl = `${origin}/`;
    const absoluteLogoUrl = origin + LOGO_PATH;
    const routePath = serializeRouteToPath(route);
    const canonicalUrl = route.view === 'home' ? baseUrl : `${origin}${routePath}`;

    let title = DEFAULT_TITLE;
    let description = DEFAULT_DESCRIPTION;
    let robots =
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
    const breadcrumbs: Array<{ name: string; item: string }> = [
      { name: 'Home', item: baseUrl },
    ];
    let pageEntity: Record<string, unknown> | null = null;

    switch (route.view) {
      case 'home': {
        title = DEFAULT_TITLE;
        description = DEFAULT_DESCRIPTION;
        break;
      }
      case 'exams': {
        title = 'JEE Main & Advanced 2027 Exam Tracks — Famral Practice';
        description =
          'Explore JEE Main 2027 and JEE Advanced 2027 exam tracks with full-length CBT mocks, official 2017–2026 previous-year papers, and chapter-wise question bank.';
        breadcrumbs.push({ name: 'Exams', item: `${origin}/exams` });
        pageEntity = {
          '@type': 'ItemList',
          name: 'Engineering Entrance Exam Tracks',
          numberOfItems: exams.length,
          itemListElement: exams.map((exam, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: exam.name,
            url: `${origin}/exams/${exam.id}`,
          })),
        };
        break;
      }
      case 'exam-detail': {
        const exam = exams.find((e) => e.id === route.examId);
        const examName = exam ? exam.name : 'Exam Details';
        title = `${examName} Mock Tests & PYQs — ${SITE_NAME}`;
        description = exam
          ? `${exam.description} Practice ${exam.shortName} mock tests, official PYQ papers, and chapter drills on ${SITE_NAME}.`.slice(
              0,
              160
            )
          : DEFAULT_DESCRIPTION;
        breadcrumbs.push({ name: 'Exams', item: `${origin}/exams` });
        breadcrumbs.push({
          name: examName,
          item: `${origin}/exams/${route.examId}`,
        });
        if (exam) {
          pageEntity = {
            '@type': 'Course',
            name: `${exam.name} Preparation`,
            description: exam.description,
            provider: {
              '@type': 'EducationalOrganization',
              name: SITE_NAME,
              url: baseUrl,
            },
            educationalLevel: 'Undergraduate Entrance',
            teaches: exam.subjects,
          };
        }
        break;
      }
      case 'mock-tests': {
        const mockTests = tests.filter((t) => t.type !== 'pyq');
        title = 'JEE Main & Advanced 2027 Mock Tests — Famral Practice';
        description =
          'Attempt full-syllabus and subject-wise JEE Main 2027 & JEE Advanced 2027 CBT mock tests with NTA marking rules, question papers, and instant score analytics.';
        breadcrumbs.push({ name: 'Mock Tests', item: `${origin}/mock-tests` });
        pageEntity = {
          '@type': 'ItemList',
          name: 'JEE Main & Advanced 2027 Mock Tests',
          numberOfItems: mockTests.length,
          itemListElement: mockTests.map((mock, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: mock.title,
            url: `${origin}/test/${mock.id}`,
          })),
        };
        break;
      }
      case 'test-series': {
        title = 'JEE Main & Advanced 2027 Test Series — Famral Practice';
        description =
          'Enroll in curated JEE Main & JEE Advanced 2027 CBT mock test series with NTA pattern scoring, percentile benchmarking, and chapter-wise drills.';
        breadcrumbs.push({ name: 'Test Series', item: `${origin}/test-series` });
        pageEntity = {
          '@type': 'ItemList',
          name: 'JEE Mock Test Series',
          numberOfItems: testSeries.length,
          itemListElement: testSeries.map((series, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: series.title,
            url: `${origin}/exams/${series.examId}`,
          })),
        };
        break;
      }
      case 'pyqs': {
        const pyqTests = tests.filter((t) => t.type === 'pyq');
        title = 'JEE Main & Advanced Previous Year Papers (2017–2026 PYQs) — Famral Practice';
        description =
          'Solve official JEE previous-year papers with NTA CBT interface, verified answer keys, and step-by-step solutions.';
        breadcrumbs.push({ name: 'PYQ Archive', item: `${origin}/pyqs` });
        pageEntity = {
          '@type': 'ItemList',
          name: 'Official JEE Previous Year Question Papers',
          numberOfItems: pyqTests.length,
          itemListElement: pyqTests.map((paper, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: paper.title,
            url: `${origin}/test/${paper.id}`,
          })),
        };
        break;
      }
      case 'practice': {
        title = 'Chapter-Wise JEE Question Bank — Famral Practice';
        description =
          'Master Physics, Chemistry, and Mathematics with a chapter-wise JEE question bank, instant official solutions, and difficulty filters.';
        breadcrumbs.push({ name: 'Question Bank', item: `${origin}/practice` });
        break;
      }
      case 'notes': {
        const matchedNote = route.slug
          ? JEE_CHAPTER_NOTES.find(
              (n) => n.slug === route.slug || n.chapterSlug === route.slug || n.id === route.slug
            )
          : undefined;
        if (matchedNote) {
          title = `${matchedNote.notesTitle} — ${SITE_NAME}`;
          description = matchedNote.notesDescription.slice(0, 160);
          breadcrumbs.push({ name: 'Study Notes', item: `${origin}/notes` });
          breadcrumbs.push({
            name: `${matchedNote.number}. ${matchedNote.title}`,
            item: `${origin}/notes/${encodeURIComponent(matchedNote.slug)}`,
          });
          pageEntity = {
            '@type': 'LearningResource',
            name: matchedNote.notesTitle,
            description: matchedNote.notesDescription,
            educationalLevel: 'JEE Main & JEE Advanced',
            teaches: matchedNote.topics,
            isAccessibleForFree: true,
            inLanguage: 'en-IN',
          };
        } else {
          title = 'JEE Physics, Chemistry & Mathematics Study Notes (63 Chapters) — Famral Practice';
          description =
            'Browse free chapter-wise JEE Main & Advanced study notes across all 63 Physics, Chemistry, and Mathematics chapters with formulas, tables, and practice prompts.';
          breadcrumbs.push({ name: 'Study Notes', item: `${origin}/notes` });
        }
        break;
      }
      case 'notes': {
        const matchedNote = route.slug
          ? JEE_CHAPTER_NOTES.find(
              (n) => n.slug === route.slug || n.chapterSlug === route.slug || n.id === route.slug
            )
          : undefined;
        if (matchedNote) {
          title = `${matchedNote.notesTitle} — ${SITE_NAME}`;
          description = matchedNote.notesDescription.slice(0, 160);
          breadcrumbs.push({ name: 'Study Notes', item: `${baseUrl}#/notes` });
          breadcrumbs.push({
            name: `${matchedNote.number}. ${matchedNote.title}`,
            item: `${baseUrl}#/notes/${encodeURIComponent(matchedNote.slug)}`,
          });
          pageEntity = {
            '@type': 'LearningResource',
            name: matchedNote.notesTitle,
            description: matchedNote.notesDescription,
            educationalLevel: 'JEE Main & JEE Advanced',
            teaches: matchedNote.topics,
            isAccessibleForFree: true,
            inLanguage: 'en-IN',
          };
        } else {
          title = 'JEE Physics, Chemistry & Mathematics Study Notes (63 Chapters) — Famral Practice';
          description =
            'Browse free chapter-wise JEE Main & Advanced study notes across all 63 Physics, Chemistry, and Mathematics chapters with formulas, tables, and practice prompts.';
          breadcrumbs.push({ name: 'Study Notes', item: `${baseUrl}#/notes` });
        }
        break;
      }
      case 'test-runner': {
        const activeTest = tests.find((t) => t.id === route.testId);
        if (activeTest) {
          title = `${activeTest.title} — ${SITE_NAME}`;
          description = `Attempt ${activeTest.title} online in CBT format (${activeTest.durationMinutes} min, ${activeTest.totalMarks} marks, +${activeTest.positiveMarks}/-${activeTest.negativeMarks}) with instant solutions on ${SITE_NAME}.`.slice(
            0,
            160
          );
          breadcrumbs.push({
            name: activeTest.type === 'pyq' ? 'PYQ Archive' : 'Mock Tests',
            item:
              activeTest.type === 'pyq'
                ? `${origin}/pyqs`
                : `${origin}/mock-tests`,
          });
          breadcrumbs.push({
            name: activeTest.title,
            item: `${origin}/test/${activeTest.id}`,
          });
          pageEntity = {
            '@type': 'Quiz',
            name: activeTest.title,
            educationalAlignment: {
              '@type': 'AlignmentObject',
              alignmentType: 'assesses',
              targetName: activeTest.sections.join(', '),
            },
            timeRequired: `PT${activeTest.durationMinutes}M`,
            isAccessibleForFree: activeTest.isFree,
            inLanguage: 'en-IN',
          };
        }
        break;
      }
      case 'mock-paper': {
        const mockTest = tests.find((t) => t.id === route.testId);
        if (mockTest) {
          title = `${mockTest.title} Question Paper & Solutions — ${SITE_NAME}`;
          description = `View and print ${mockTest.title} (${mockTest.durationMinutes} min, ${mockTest.totalMarks} marks) in official NTA pattern with verified answers and solutions.`.slice(
            0,
            160
          );
          breadcrumbs.push({ name: 'Mock Tests', item: `${origin}/mock-tests` });
          breadcrumbs.push({ name: mockTest.title, item: `${origin}/paper/${mockTest.id}` });
        }
        break;
      }
      case 'results': {
        title = 'Test Score Report & Solution Review — Famral Practice';
        description =
          'Review your mock test score, subject-wise accuracy breakdown, time analysis, and step-by-step solutions on Famral Practice.';
        robots = 'noindex, nofollow';
        breadcrumbs.push({ name: 'Results', item: canonicalUrl });
        break;
      }
      case 'dashboard': {
        title = 'Student Performance Dashboard — Famral Practice';
        description =
          'Track your JEE mock test history, saved previous-year papers, subject accuracy trends, and enrolled test series on Famral Practice.';
        robots = 'noindex, nofollow';
        breadcrumbs.push({ name: 'Dashboard', item: `${origin}/dashboard` });
        break;
      }
      case 'account': {
        title = 'Account & Purchases — Famral Practice';
        description =
          'Manage your Famral Practice profile, target exam preferences, active test series subscriptions, and payment receipts.';
        robots = 'noindex, nofollow';
        breadcrumbs.push({ name: 'Account & Purchases', item: `${origin}/account` });
        break;
      }
      case 'admin': {
        title = 'Admin Operations Console — Famral Practice';
        description = 'Manage exams, test series, PYQ papers, and student analytics on Famral Practice.';
        robots = 'noindex, nofollow';
        break;
      }
    }

    document.title = title;
    upsertMetaTag('name', 'description', description);
    upsertMetaTag('name', 'robots', robots);
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', absoluteLogoUrl);
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);
    upsertMetaTag('name', 'twitter:image', absoluteLogoUrl);
    upsertCanonicalLink(canonicalUrl);

    const graph: Array<Record<string, unknown>> = [
      {
        '@type': 'EducationalOrganization',
        '@id': `${baseUrl}#organization`,
        name: SITE_NAME,
        url: baseUrl,
        logo: {
          '@type': 'ImageObject',
          url: absoluteLogoUrl,
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: 'en-IN',
        isPartOf: {
          '@type': 'WebSite',
          name: SITE_NAME,
          url: baseUrl,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: crumb.item,
        })),
      },
    ];

    if (pageEntity) {
      graph.push(pageEntity);
    }

    upsertJsonLd('famral-dynamic-seo-ld', {
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [route, exams, tests, testSeries]);
}
