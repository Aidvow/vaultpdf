import { GUIDES_PART_1, type GuideArticle } from "./guides-part1";
import { GUIDES_PART_2 } from "./guides-part2";

export type { GuideArticle, GuideSection, GuideTable } from "./guides-part1";
export { DEFAULT_AUTHOR } from "./guides-part1";

export const GUIDES: GuideArticle[] = [...GUIDES_PART_1, ...GUIDES_PART_2];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
