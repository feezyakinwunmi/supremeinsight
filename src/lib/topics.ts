// Opinion & Analysis has its own editorial page; every other topic uses the section page.
export const OPINION_SLUG = "opinion-analysis";

export function topicHref(slug: string) {
  return slug === OPINION_SLUG ? "/opinion" : `/section/${slug}`;
}
