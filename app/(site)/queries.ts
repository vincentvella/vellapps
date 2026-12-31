export const TESTIMONIALS_QUERY = `*[_type == "testimonial" && status == "approved"] | order(featured desc, approvedAt desc, _createdAt desc)[0...3] {
  _id, name, role, company, body,
  "relatedWork": relatedWork->{ _id, title, href, "slug": slug.current }
}`;

export type Testimonial = {
  _id: string;
  name: string;
  role?: string;
  company?: string;
  body: string;
  relatedWork?: { _id: string; title: string; href?: string; slug: string };
};
