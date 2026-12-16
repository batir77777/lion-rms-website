// Expected sitemap and search-index sizes, derived from the published data
// rather than pinned. Pinned totals (86 URLs, 54 indexed pages) went stale each
// time a news item or archive year was added; PR #56 already moved the item
// count in sitemap-dates to this approach, and this file applies the same rule
// to the two remaining pinned totals.
//
// The sitemap is the sum of: the authored-page registry, the Knowledge Centre
// hub, the video guides index and one watch page per video, one index page for each of the six collections, one archive page per
// news year, and one URL per published content item. The search index holds
// one fragment per published content item and nothing else.

import { AUTHORED_ROUTES } from "../../lib/page-dates";
import { publishedGuides } from "../../lib/guides";
import { publishedTerms } from "../../lib/glossary";
import { publishedStandards } from "../../lib/standards";
import { publishedLegislation } from "../../lib/legislation";
import { publishedNews, archiveYears } from "../../lib/news";
import { publishedDownloads } from "../../lib/downloads";
import { videoGuides } from "../../lib/videos";

export const COLLECTION_INDEX_PAGES = 6; // guides, glossary, standards, legislation, news, downloads
export const KNOWLEDGE_HUB_PAGES = 1;
// The video guides index, plus one watch page per video (lib/videos.ts). Not a
// seventh collection: the six above drive the search index, the footer and the hub.
export const VIDEO_INDEX_PAGES = 1;

export const expectedItemCount = () =>
  publishedGuides().length +
  publishedTerms().length +
  publishedStandards().length +
  publishedLegislation().length +
  publishedNews().length +
  publishedDownloads().length;

export const expectedSitemapCount = () =>
  AUTHORED_ROUTES.length +
  KNOWLEDGE_HUB_PAGES +
  VIDEO_INDEX_PAGES +
  videoGuides().length +
  COLLECTION_INDEX_PAGES +
  archiveYears().length +
  expectedItemCount();

// Pages the search index holds: the content items plus one watch page per video guide.
export const expectedIndexedPages = () => expectedItemCount() + videoGuides().length;
