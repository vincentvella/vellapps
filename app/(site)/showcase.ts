// Work and jobs, edited in the board's Showcase tab and shared with vincevella.com.

/** Set SHOWCASE_URL to try the site against another copy of the list. */
const SHOWCASE_URL =
  process.env.SHOWCASE_URL ?? "https://inbox.vellapps.com/showcase";

type Published = {
  projects: {
    slug: string;
    title: string;
    link?: string;
    /** A 3D model (.glb). Work with one is a 3D print. */
    model?: string;
    /** One on the board, or an older one as a path on vincevella.com. */
    image: { src: string; width: number; height: number };
    stack: string[];
    /** Left out for work this site doesn't show. */
    vellapps?: { tagline: string; body: string };
  }[];
  jobs: {
    title: string;
    company: string;
    /** Month and year, like 07/2024. */
    start: string;
    /** Left out for the current job. */
    end?: string;
    plain: string;
  }[];
};

/** Throws if the board doesn't answer, so a page keeps its last good copy. */
export async function getShowcase() {
  const response = await fetch(SHOWCASE_URL, { next: { revalidate: 60 } });
  if (!response.ok) {
    throw new Error(`Showcase answered ${response.status}`);
  }
  const { projects, jobs }: Published = await response.json();
  return {
    jobs,
    work: projects.flatMap(({ vellapps, image, ...project }) =>
      vellapps
        ? [
            {
              ...project,
              ...vellapps,
              image: {
                ...image,
                src: new URL(image.src, "https://www.vincevella.com").href,
              },
            },
          ]
        : [],
    ),
  };
}

export type Work = Awaited<ReturnType<typeof getShowcase>>["work"][number];
