import type { ProjectItem } from "@/config/projects";

export interface CaseStudyStep {
  number: string;
  title: string;
  summary: string;
  visualLabel: string;
  visualNodes: string[];
}

export interface CaseStudyResult {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  context: string;
  isPlaceholder?: boolean;
}

export interface CaseStudyGalleryScreen {
  index: string;
  title: string;
  subtitle: string;
  detail: string;
}

export interface CaseStudyData {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  liveUrl?: string;
  heroImage?: string;
  heroVisual: {
    headline: string;
    statMetric: string;
    statLabel: string;
    metrics: { label: string; value: string }[];
  };
  info: {
    clientIndustry: string;
    services: string;
    year: string;
    duration: string;
  };
  overview: {
    leadSentence: string;
    contextParagraphs: string[];
  };
  challenge: {
    pullSegments: { text: string; highlight?: boolean }[];
    lines: string[];
  };
  approachSteps: CaseStudyStep[];
  showcase: {
    galleryScreens: CaseStudyGalleryScreen[];
  };
  results: CaseStudyResult[];
  techStack: string[];
  clientQuote?: {
    quote: string;
    author: string;
    role: string;
  };
  nextProject: {
    slug: string;
    title: string;
    industry: string;
    year: string;
    image?: string;
  };
}

function parseNumericMetric(raw: string): {
  value: number;
  prefix: string;
  suffix: string;
  decimals: number;
} | null {
  const match = raw.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const num = parseFloat(match[2]);
  if (Number.isNaN(num)) return null;
  const decimalPart = match[2].split(".")[1];
  return {
    prefix: match[1].trim(),
    value: num,
    suffix: match[3].trim(),
    decimals: decimalPart ? decimalPart.length : 0,
  };
}

export function buildCaseStudyData(
  project: ProjectItem,
  nextProject: ProjectItem
): CaseStudyData {
  const titleParts = project.title.split("—");
  const shortTitle = titleParts[0]?.trim() || project.title;

  const approachSteps: CaseStudyStep[] = (
    project.architectureOverview.layers?.length
      ? project.architectureOverview.layers.map((layer, idx) => ({
          number: String(idx + 1).padStart(2, "0"),
          title: layer.title,
          summary: layer.summary,
          visualLabel: layer.technologies.slice(0, 3).join(" / "),
          visualNodes: layer.details.slice(0, 3),
        }))
      : project.coreModules.slice(0, 4).map((mod, idx) => ({
          number: String(idx + 1).padStart(2, "0"),
          title: mod.title,
          summary: mod.description,
          visualLabel: mod.technicalComponents.slice(0, 3).join(" / "),
          visualNodes: mod.features.slice(0, 3),
        }))
  ).slice(0, 5);

  const parsedResults: CaseStudyResult[] = project.keyMetrics
    .slice(0, 4)
    .map((m) => {
      const parsed = parseNumericMetric(m.value);
      if (parsed) {
        return {
          value: parsed.value,
          prefix: parsed.prefix,
          suffix: parsed.suffix,
          decimals: parsed.decimals,
          label: m.label,
          context: m.description || m.value,
          isPlaceholder: false,
        };
      }
      return {
        value: 100,
        suffix: "%",
        label: m.label,
        context: `${m.value} [Placeholder numeric figure]`,
        isPlaceholder: true,
      };
    });

  const galleryScreens: CaseStudyGalleryScreen[] = project.coreModules
    .slice(0, 5)
    .map((mod, idx) => ({
      index: String(idx + 1).padStart(2, "0"),
      title: mod.title,
      subtitle: mod.technicalComponents.slice(0, 2).join(" / "),
      detail: mod.description,
    }));

  const challengeWords = project.businessChallenge.split(" ");
  const firstHalf = challengeWords
    .slice(0, Math.ceil(challengeWords.length * 0.45))
    .join(" ");
  const secondHalf = challengeWords
    .slice(Math.ceil(challengeWords.length * 0.45))
    .join(" ");

  return {
    slug: project.slug,
    title: project.title,
    shortTitle,
    subtitle: project.subtitle,
    liveUrl: project.liveUrl,
    heroImage: project.image,
    heroVisual: {
      headline: project.interfaceMockup.headline,
      statMetric: project.interfaceMockup.statMetric,
      statLabel: project.interfaceMockup.statLabel,
      metrics: project.interfaceMockup.metrics || [],
    },
    info: {
      clientIndustry: `${project.client} / ${project.industry}`,
      services: project.category,
      year: project.year || project.status,
      duration: project.timeline,
    },
    overview: {
      leadSentence: project.shortDescription,
      contextParagraphs: [
        project.fullOverview,
        project.solutionDelivered,
      ].filter(Boolean),
    },
    challenge: {
      pullSegments: [
        { text: firstHalf, highlight: false },
        { text: secondHalf, highlight: true },
      ],
      lines: project.problemStatement.slice(0, 3),
    },
    approachSteps,
    showcase: {
      galleryScreens,
    },
    results: parsedResults,
    techStack: project.techStack,
    nextProject: {
      slug: nextProject.slug,
      title: nextProject.title.split("—")[0]?.trim() || nextProject.title,
      industry: nextProject.industry,
      year: nextProject.year || nextProject.status,
      image: nextProject.image,
    },
  };
}
