import { useEffect } from 'react';
import { useApp } from '../context/AppContext';

const SITE_NAME = 'Famral Practice';
const LOGO_PATH = '/assets/aistudio/famral_b297effa.webp';
const DEFAULT_TITLE = 'Famral Practice — JEE Mock Tests, Test Series & PYQs';
const DEFAULT_DESCRIPTION =
  'Attempt timed JEE Main & Advanced mock tests, 2025 previous-year papers with official answer keys, topic practice, and score analytics on Famral Practice.';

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
    const baseUrl = origin + window.location.pathname;
    const absoluteLogoUrl = origin + LOGO_PATH;
    const currentHash = window.location.hash;
    const canonicalUrl =
      route.view === 'home' || !currentHash || currentHash === '#/'
        ? baseUrl
        : `${baseUrl}${currentHash}`;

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
        title = 'JEE Main & Advanced Exam Tracks — Famral Practice';
        description =
          'Explore JEE Main 2026 and JEE Advanced 2026 exam tracks with full-length CBT mocks, official 2025 previous-year papers, and topic-wise practice.';
        breadcrumbs.push({ name: 'Exams', item: `${baseUrl}#/exams` });
        pageEntity = {
          '@type': 'ItemList',
          name: 'Engineering Entrance Exam Tracks',
          numberOfItems: exams.length,
          itemListElement: exams.map((exam, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: exam.name,
            url: `${baseUrl}#/exam/${exam.id}`,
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
        breadcrumbs.push({ name: 'Exams', item: `${baseUrl}#/exams` });
        breadcrumbs.push({
          name: examName,
          item: `${baseUrl}#/exam/${route.examId}`,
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
      case 'test-series': {
        title = 'JEE Main & Advanced Test Series — Famral Practice';
        description =
          'Enroll in curated JEE Main & JEE Advanced CBT mock test series with NTA pattern scoring, percentile benchmarking, and chapter-wise drills.';
        breadcrumbs.push({ name: 'Test Series', item: `${baseUrl}#/test-series` });
        pageEntity = {
          '@type': 'ItemList',
          name: 'JEE Mock Test Series',
          numberOfItems: testSeries.length,
          itemListElement: testSeries.map((series, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: series.title,
            url: `${baseUrl}#/exam/${series.examId}`,
          })),
        };
        break;
      }
      case 'pyqs': {
        const pyqTests = tests.filter((t) => t.type === 'pyq');
        title = 'JEE Main 2025 Previous Year Papers (PYQs) — Famral Practice';
        description =
          'Solve official JEE Main 2025 January shift previous-year papers (75 questions each) with NTA CBT interface, verified answer keys, and PDFs.';
        breadcrumbs.push({ name: 'PYQ Archive', item: `${baseUrl}#/pyqs` });
        pageEntity = {
          '@type': 'ItemList',
          name: 'Official JEE Previous Year Question Papers',
          numberOfItems: pyqTests.length,
          itemListElement: pyqTests.map((paper, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: paper.title,
            url: `${baseUrl}#/test/${paper.id}`,
          })),
        };
        break;
      }
      case 'practice': {
        title = 'Chapter-Wise JEE Topic Practice — Famral Practice';
        description =
          'Master Physics, Chemistry, and Mathematics with chapter-wise JEE practice questions, instant official solutions, and difficulty filters.';
        breadcrumbs.push({ name: 'Practice', item: `${baseUrl}#/practice` });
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
            name: activeTest.type === 'pyq' ? 'PYQ Archive' : 'Exams',
            item:
              activeTest.type === 'pyq'
                ? `${baseUrl}#/pyqs`
                : `${baseUrl}#/exams`,
          });
          breadcrumbs.push({
            name: activeTest.title,
            item: `${baseUrl}#/test/${activeTest.id}`,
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
        breadcrumbs.push({ name: 'Dashboard', item: `${baseUrl}#/dashboard` });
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
