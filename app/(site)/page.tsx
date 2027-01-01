import Image from "next/image";
import Link from "next/link";
import { faqs, process, rackHelp, services, stack } from "./content";
import { Menu } from "./Menu";
import { getShowcase, type Work } from "./showcase";
import { getTestimonials } from "./testimonials/inbox";
import { JsonLd } from "@/app/components/JsonLd";
import { ModelViewer } from "@/app/components/ModelViewer";

const CALENDLY_URL = "https://calendly.com/vellapps/30min";
const EMAIL = "vince@vellapps.com";
const GITHUB_URL = "https://github.com/vincentvella";
const LINKEDIN_URL = "https://www.linkedin.com/in/vincent-vella";
const MERCH_URL = "https://www.etsy.com/shop/EscToInterrupt";

export const revalidate = 60;

const NAV = [
  ["Services", "#services"],
  ["Work", "#work"],
  ["Mini racks", "#mini-rack"],
  ["Process", "#process"],
  ["FAQ", "#faq"],
  ["Testimonials", "/testimonials"],
];

const BUTTON = "inline-flex h-13 items-center justify-center rounded-lg px-6 text-lg font-semibold transition-colors";
const PRIMARY = `${BUTTON} bg-text text-bg-card hover:bg-[#1d4044]`;
const SECONDARY = `${BUTTON} border-2 border-text hover:bg-text hover:text-bg-card`;
const H2 = "font-display text-4xl leading-[1.05] font-semibold tracking-[-0.02em] text-balance sm:text-5xl";
const LINK = "font-medium text-brand underline underline-offset-4 hover:decoration-2";

const year = (date: string) => date.split("/")[1];

export default async function Home() {
  const testimonials = (await getTestimonials()).slice(0, 3);
  const { jobs, work: all } = await getShowcase();
  const work = all.filter(({ model }) => !model);
  const rack = all.find(({ model }) => model);

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: "https://vellapps.com",
    name: "Vellapps",
    description:
      "Custom web and mobile app development by Vince Vella.",
    inLanguage: "en-US",
    publisher: {
      "@type": "Organization",
      name: "Vellapps LLC",
      url: "https://vellapps.com",
      logo: "https://vellapps.com/icon",
    },
  };

  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://vellapps.com/#vince",
    name: "Vincent Vella",
    givenName: "Vincent",
    familyName: "Vella",
    alternateName: "Vince Vella",
    url: "https://vellapps.com",
    image: "https://vellapps.com/opengraph-image",
    sameAs: [
      GITHUB_URL,
      LINKEDIN_URL,
      "https://vincevella.com",
      "https://vincentvella.me",
    ],
    jobTitle: "Software Engineer",
    email: `mailto:${EMAIL}`,
    knowsAbout: stack,
    knowsLanguage: "en-US",
    worksFor: { "@id": "https://vellapps.com/#vellapps" },
  };

  const businessLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://vellapps.com/#vellapps",
    name: "Vellapps LLC",
    legalName: "Vellapps LLC",
    url: "https://vellapps.com",
    logo: "https://vellapps.com/icon",
    image: "https://vellapps.com/opengraph-image",
    description:
      "Custom websites, iPhone and Android apps, redesigns, take-overs from previous developers, and small fixes. Built by Vince Vella.",
    slogan: "Apps, made on the side.",
    founder: { "@id": "https://vellapps.com/#vince" },
    email: `mailto:${EMAIL}`,
    sameAs: [GITHUB_URL, LINKEDIN_URL],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Newark",
      addressRegion: "DE",
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "City", name: "Newark, DE" },
      { "@type": "City", name: "Wilmington, DE" },
      { "@type": "City", name: "Oxford, PA" },
      { "@type": "City", name: "Philadelphia, PA" },
      { "@type": "AdministrativeArea", name: "Delaware Valley" },
      { "@type": "AdministrativeArea", name: "Tri-State Area" },
      { "@type": "Country", name: "United States" },
    ],
    priceRange: "$$",
    serviceType: services.map((s) => s.title),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s, i) => ({
        "@type": "Offer",
        position: i + 1,
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.body,
          provider: { "@id": "https://vellapps.com/#vellapps" },
        },
      })),
    },
    knowsAbout: stack,
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };

  const reviewLds = testimonials.map((t) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    reviewBody: t.body,
    author: {
      "@type": "Person",
      name: [t.role, t.company].filter(Boolean).join(", ") || t.name,
    },
    itemReviewed: {
      "@type": "ProfessionalService",
      "@id": "https://vellapps.com/#vellapps",
      name: "Vellapps LLC",
    },
  }));

  return (
    <main id="main" className="relative">
      <JsonLd data={websiteLd} />
      <JsonLd data={personLd} />
      <JsonLd data={businessLd} />
      <JsonLd data={faqLd} />
      {reviewLds.map((ld, i) => (
        <JsonLd key={`review-${i}`} data={ld} />
      ))}
      {/* HERO */}
      <section className="overflow-hidden bg-brand-bright">
        <div className="mx-auto max-w-6xl px-6 pt-6">
          <header className="flex items-center justify-between gap-4">
            <a href="#" className="flex items-center gap-3" aria-label="Vellapps home">
              <Monogram />
              <span className="font-display text-xl font-semibold">Vellapps</span>
            </a>
            <nav aria-label="Primary" className="hidden items-center gap-7 text-[15px] font-medium md:flex">
              {NAV.map(([label, href]) => (
                <a key={href} href={href} className="underline-offset-4 hover:underline">
                  {label}
                </a>
              ))}
              <a href={CALENDLY_URL} className="rounded-lg border-2 border-text px-4 py-2 transition-colors hover:bg-text hover:text-bg-card">
                Book a call
              </a>
            </nav>
            <Menu links={NAV} />
          </header>

          <div className="grid gap-x-12 gap-y-14 pt-14 lg:min-h-[620px] lg:grid-cols-[1.1fr_1fr] lg:pt-0">
            <div className="lg:self-center lg:pb-10">
              <h1 className="font-display text-[3.5rem] leading-[0.95] font-semibold tracking-[-0.03em] sm:text-7xl lg:text-[5.5rem]">
                Apps, made on the side
              </h1>
              <p className="mt-7 max-w-[34rem] text-xl leading-relaxed">
                I&apos;m Vince. I write software for a living, and in the evenings I build websites and mobile apps for a handful of people who need one.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={CALENDLY_URL} className={PRIMARY}>
                  Grab 30 minutes
                </a>
                <a href={`mailto:${EMAIL}`} className={SECONDARY}>
                  Or just email
                </a>
              </div>
            </div>
            <HeroPhones work={work} />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="scroll-mt-6">
        <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-10 px-6 py-20 sm:py-28 lg:grid-cols-[1fr_1.9fr]">
          <div>
            <h2 className={H2}>Ways I can help</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-text-muted">
              Most projects touch a couple of these. Tell me what you&apos;re trying to build and we&apos;ll figure out where to start together.
            </p>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {services.map((s) => (
              <li key={s.title} className="grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[1fr_1.5fr]">
                <div>
                  <h3 className="font-display text-xl leading-snug font-semibold">{s.title}</h3>
                  <p className="mt-1 text-text-muted">{s.summary}</p>
                </div>
                <p className="leading-relaxed text-text-muted">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="scroll-mt-6 bg-bg-elevated">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <h2 className={H2}>A few things I&apos;ve built</h2>
          <p className="mt-4 mb-12 max-w-2xl text-lg leading-relaxed text-text-muted">
            A mix of client work and side projects. Most are live, and a couple are still in progress. Right now I&apos;m on the next version of Caliburr and new features for Velk. Happy to walk through any of them.
          </p>
          <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {work.map((p, i) => (
              <WorkItem key={p.slug} work={p} leads={i === 0 || (i === work.length - 1 && i % 2 === 1)} />
            ))}
          </ul>
        </div>
      </section>

      {/* MINI RACK */}
      {rack?.model && (
        <section id="mini-rack" className="scroll-mt-6">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-[1fr_1.25fr]">
              <div>
                <h2 className={H2}>{rack.tagline}</h2>
                <p className="mt-4 text-lg leading-relaxed text-text-muted">{rack.body}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a href={CALENDLY_URL} className={PRIMARY}>
                    Talk about a rack
                  </a>
                  <a href={`https://www.vincevella.com/projects/${rack.slug}`} className={LINK}>
                    How mine is built
                  </a>
                </div>
              </div>
              <ModelViewer
                src={rack.model}
                poster={rack.image.src}
                title={rack.title}
                className="h-[24rem] rounded-xl bg-bg-elevated sm:h-[32rem]"
              />
            </div>
            <ul className="mt-14 grid gap-x-10 gap-y-8 md:grid-cols-3">
              {rackHelp.map(({ body, title }) => (
                <li key={title} className="border-t-2 border-text pt-5">
                  <h3 className="font-display text-xl font-semibold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-text-muted">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section id="testimonials" className="scroll-mt-6">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <h2 className={`${H2} max-w-2xl`}>Kind words from people I&apos;ve built things with</h2>
              <Link href="/testimonials" className={LINK}>
                All testimonials
              </Link>
            </div>
            <ul className={`grid gap-x-10 gap-y-12 ${testimonials.length > 1 ? "md:grid-cols-2" : ""}`}>
              {testimonials.map((t) => (
                <li key={t.id}>
                  <figure className="border-l-4 border-brand-bright pl-6 sm:pl-8">
                    <blockquote
                      className={`font-display max-w-4xl text-pretty ${testimonials.length > 1 ? "text-xl leading-relaxed" : "text-2xl leading-snug sm:text-3xl"}`}
                    >
                      {t.body}
                    </blockquote>
                    <figcaption className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-1">
                      <span className="font-semibold">{t.name}</span>
                      {(t.role || t.company) && (
                        <span className="text-text-muted">
                          {[t.role, t.company].filter(Boolean).join(", ")}
                        </span>
                      )}
                      {t.relatedWork && <RelatedWorkLink work={t.relatedWork} />}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* PROCESS */}
      <section id="process" className="scroll-mt-6 bg-bg-elevated">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <h2 className={H2}>What working with me looks like</h2>
          <p className="mt-4 mb-12 max-w-2xl text-lg leading-relaxed text-text-muted">
            No mystery, and no long contracts before I&apos;ve done anything. Here&apos;s what to expect from the first email to long after launch.
          </p>
          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <li key={step.title} className="border-t-2 border-text pt-5">
                <h3 className="font-display text-xl font-semibold">
                  {i + 1}. {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="scroll-mt-6">
        <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-10 px-6 py-20 sm:py-28 lg:grid-cols-[1fr_1.9fr]">
          <div>
            <h2 className={H2}>The day job</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-text-muted">
              In case you want to know who&apos;s actually building your thing. I&apos;ve been doing this for about a decade: apps on phones, sites on the web, and the systems behind both.
            </p>
          </div>
          <div>
            <ol className="divide-y divide-border border-y border-border">
              {jobs.map((p) => (
                <li key={p.start} className="grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[8rem_1fr]">
                  <span className="text-text-muted tabular-nums">
                    {year(p.start)} to {p.end ? year(p.end) : "now"}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold">
                      {p.title}, {p.company}
                    </h3>
                    <p className="mt-2 leading-relaxed text-text-muted">{p.plain}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h3 className="font-display mt-10 text-xl font-semibold">Tools I reach for</h3>
            <p className="mt-2 leading-relaxed text-text-muted">{stack.join(", ")}</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-6 bg-bg-elevated">
        <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-10 px-6 py-20 sm:py-28 lg:grid-cols-[1fr_1.9fr]">
          <div>
            <h2 className={H2}>Things people usually ask</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-text-muted">
              If yours isn&apos;t here, just <a href={`mailto:${EMAIL}`} className={LINK}>email me</a>. I&apos;d rather answer once than have you wonder.
            </p>
          </div>
          <ul className="border-t border-border">
            {faqs.map((q) => (
              <li key={q.question}>
                <details className="group border-b border-border">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium hover:text-brand [&::-webkit-details-marker]:hidden">
                    {q.question}
                    <span
                      aria-hidden
                      className="text-2xl leading-none text-brand transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-prose pb-6 leading-relaxed text-text-muted">{q.answer}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-brand-bright">
        <div className="mx-auto grid max-w-6xl items-end gap-x-12 gap-y-9 px-6 py-20 sm:py-28 lg:grid-cols-[1.6fr_auto]">
          <div>
            <h2 className="font-display text-5xl leading-none font-semibold tracking-[-0.03em] sm:text-7xl">
              Got something to build?
            </h2>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed">
              Thirty minutes, free, no pitch deck. Tell me what you&apos;re trying to make and I&apos;ll tell you honestly whether I&apos;m the right person to help.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a href={CALENDLY_URL} className={PRIMARY}>
              Grab 30 minutes
            </a>
            <a href={`mailto:${EMAIL}`} className={SECONDARY}>
              Or just email
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-3">
            <Monogram />
            <p className="text-text-muted">
              © {new Date().getFullYear()} Vellapps LLC
            </p>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-text-muted">
            <li>
              <Link
                href="/privacy"
                className="hover:text-brand transition-colors"
              >
                Privacy
              </Link>
            </li>
            <li>
              <a
                href="https://vincevella.com"
                target="_blank"
                rel="me author noopener noreferrer"
                className="hover:text-brand transition-colors"
              >
                Personal site
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
            <li>
              <a
                href={MERCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand transition-colors"
              >
                Merch
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
            <li>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="me noopener noreferrer"
                className="hover:text-brand transition-colors"
              >
                GitHub
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
            <li>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="me noopener noreferrer"
                className="hover:text-brand transition-colors"
              >
                LinkedIn
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${EMAIL}`}
                className="hover:text-brand transition-colors"
              >
                Email
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </main>
  );
}

function RelatedWorkLink({
  work,
  className,
}: {
  work: { title: string; link?: string; slug: string };
  className?: string;
}) {
  const isExternal = Boolean(work.link);
  const href = work.link ?? `#work-${work.slug}`;
  return (
    <p className={`text-text-muted ${className ?? ""}`}>
      About:{" "}
      <a
        href={href}
        {...(isExternal
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className={LINK}
      >
        {work.title}
        {isExternal ? <span className="sr-only"> (opens in new tab)</span> : null}
      </a>
    </p>
  );
}

function Monogram() {
  return (
    <span
      aria-hidden
      className="font-display grid size-9 place-items-center rounded-[26%] bg-text text-xl font-bold text-brand-bright"
    >
      V
    </span>
  );
}

/** The name as app icons, on the home screen of the phone at the back. */
function HomeScreen() {
  return (
    <div role="img" aria-label="Vellapps, spelled out in app icons" className="grid h-full grid-cols-4 content-start gap-x-[6%] gap-y-3 bg-[#0c3336] px-[8%] pt-[22%]">
      {[..."VELLAPPS"].map((letter, i) => (
        <span
          key={i}
          aria-hidden
          className="tile font-display grid aspect-square place-items-center rounded-[26%] bg-brand-bright text-2xl font-bold text-text sm:text-3xl"
          style={{ "--i": i } as React.CSSProperties}
        >
          {letter}
        </span>
      ))}
    </div>
  );
}

function Phone({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`aspect-[9/19.5] overflow-hidden rounded-[2.6rem] border-[7px] border-text bg-text ${className ?? ""}`}>
      {children}
    </div>
  );
}

const isPortrait = ({ image }: Work) => image.width / image.height < 1.2;

/** Two phones rising from the bottom of the hero: the name as a home screen, and a real app. */
function HeroPhones({ work }: { work: Work[] }) {
  const app = work.findLast(isPortrait);
  return (
    <div className="relative mx-auto h-[380px] w-full max-w-[460px] sm:h-[460px] lg:h-auto lg:self-stretch">
      <Phone className="absolute top-0 left-0 w-[56%] lg:top-10">
        <HomeScreen />
      </Phone>
      {app && (
        <Phone className="absolute top-28 right-0 w-[56%] lg:top-52">
          <Image
            src={app.image.src}
            alt={`${app.title}, an app I built`}
            fill
            sizes="(min-width: 1024px) 270px, 56vw"
            priority
            className="object-cover object-top"
          />
        </Phone>
      )}
    </div>
  );
}

function WorkItem({ work, leads }: { work: Work; leads: boolean }) {
  const { body, image, link, slug, stack: tech, tagline, title } = work;
  return (
    <li id={`work-${slug}`} className={leads ? "md:col-span-2" : undefined}>
      <article className={leads ? "grid items-center gap-x-10 gap-y-6 lg:grid-cols-[1.7fr_1fr]" : undefined}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#0c3336]">
          {isPortrait(work) ? (
            <div className="absolute top-[10%] left-1/2 w-[38%] -translate-x-1/2">
              <Phone className="relative w-full !rounded-[1.6rem] !border-[5px]">
                <Image src={image.src} alt={`${title} on a phone`} fill sizes="(min-width: 768px) 210px, 36vw" className="object-cover object-top" />
              </Phone>
            </div>
          ) : (
            <Image
              src={image.src}
              alt={`Screenshot of ${title}`}
              fill
              sizes={leads ? "(min-width: 1024px) 690px, 100vw" : "(min-width: 768px) 540px, 100vw"}
              className="object-cover object-top"
            />
          )}
        </div>
        <div className={leads ? undefined : "mt-5"}>
          <h3 className={`font-display font-semibold ${leads ? "text-3xl" : "text-2xl"}`}>
            {link ? (
              <a href={link} target="_blank" rel="noopener noreferrer" className="underline decoration-brand-bright decoration-2 underline-offset-4 hover:text-brand">
                {title}
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            ) : (
              title
            )}
          </h3>
          <p className="mt-1 text-lg">{tagline}</p>
          <p className="mt-3 max-w-prose leading-relaxed text-text-muted">{body}</p>
          <p className="mt-3 text-sm text-text-faint">{tech.join(", ")}</p>
        </div>
      </article>
    </li>
  );
}
