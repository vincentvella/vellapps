import { getShowcase, type Work } from "../showcase";
import { INBOX_URL } from "./inbox-url";

type Published = {
  id: string;
  /** Already shortened to a first name and last initial. */
  name: string;
  role: string;
  company: string;
  body: string;
  approvedAt: string;
  work?: string;
};

export type Testimonial = Published & {
  relatedWork?: Work;
};

/** Published testimonials, newest first. Throws if the inbox doesn't answer, so a page keeps its last good copy. */
export async function getTestimonials(): Promise<Testimonial[]> {
  const response = await fetch(`${INBOX_URL}?project=vellapps`, {
    next: { revalidate: 60 },
  });
  if (!response.ok) {
    throw new Error(`Testimonial inbox answered ${response.status}`);
  }
  const published: Published[] = await response.json();
  const { work } = await getShowcase();
  return published.map((t) => ({
    ...t,
    relatedWork: work.find(({ slug }) => slug === t.work),
  }));
}
