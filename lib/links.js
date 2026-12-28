// Internal-link helpers: who links to whom. Every page group links up (to its hub), across (to siblings) and
// down (to the pages beneath it), so crawlers and visitors can reach every page in a few clicks.
import { AREA_PAGES } from "@/lib/areas";
import { AGE_STAGES } from "@/lib/ages";

export const agesFor = (serviceSlug) => AGE_STAGES.filter((s) => s.services.includes(serviceSlug));
export const agesForPost = (postSlug) => AGE_STAGES.filter((s) => s.posts.includes(postSlug));
export const guideSlug = (service, area, addon = false) => (addon ? `${service}-add-on-in-${area}-guide` : `${service}-in-${area}-guide`);
// The next few areas in the list, wrapping round, so neighbouring pages link to different siblings.
export const siblingAreas = (areaSlug, n = 4) => {
  const i = AREA_PAGES.findIndex((a) => a.slug === areaSlug);
  return Array.from({ length: Math.min(n, AREA_PAGES.length - 1) }, (_, k) => AREA_PAGES[(i + 1 + k * 2) % AREA_PAGES.length]).filter((a, k, arr) => a.slug !== areaSlug && arr.indexOf(a) === k);
};
