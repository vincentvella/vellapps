import type { Metadata } from "next";
import Link from "next/link";

const EMAIL = "vince@vellapps.com";

export const metadata: Metadata = {
  title: "Podpocket support",
  description: "Help with Podpocket, a podcast player for iPhone and iPad.",
  alternates: { canonical: "/support/podpocket" },
};

const QUESTIONS: [question: string, answer: string][] = [
  [
    "How do I bring my podcasts from another app?",
    "Export an OPML file from your old app and save it to Files. Then open Settings in Podpocket and choose Import subscriptions.",
  ],
  [
    "Do I need an account?",
    "No. Sign in only if you want your podcasts, queue, bookmarks and place in each episode to match on all your devices.",
  ],
  [
    "My sign-in code didn't arrive",
    "It can take a minute, so check your spam folder first. Then choose Send a new code, and use the newest one.",
  ],
  [
    "My devices don't match",
    "Check that both are signed in with the same email address, under Account in Settings. Changes made offline reach your other devices the next time that device is online with Podpocket open.",
  ],
  [
    "An episode won't play or a podcast won't refresh",
    "Episodes come from each podcast's own host. Pull down in Library to refresh. If only one podcast is affected, its host may be having trouble, so try again later.",
  ],
  [
    "How do I delete my account?",
    "Open Settings, find Account and choose Delete account. This erases your account and everything saved to it. The podcasts on each device stay there.",
  ],
];

export default function PodpocketSupportPage() {
  return (
    <main id="main" className="mx-auto max-w-3xl px-6 py-10 sm:py-14">
      <Link href="/" className="text-sm text-text-muted hover:text-brand transition-colors">
        ← Vellapps
      </Link>
      <h1 className="mt-16 text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.05]">
        Podpocket support
      </h1>
      <p className="mt-6 text-text-muted leading-relaxed">
        Can&apos;t find your answer here? Email{" "}
        <a
          href={`mailto:${EMAIL}?subject=Podpocket`}
          className="text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
        >
          {EMAIL}
        </a>{" "}
        and say which device you&apos;re using and what happened.
      </p>
      <div className="mt-12 space-y-10 text-text-muted leading-relaxed">
        {QUESTIONS.map(([question, answer]) => (
          <section key={question}>
            <h2 className="mb-3 text-xl sm:text-2xl font-semibold text-text tracking-tight">{question}</h2>
            <p>{answer}</p>
          </section>
        ))}
      </div>
      <p className="mt-16 border-t border-border pt-8 text-sm">
        <Link href="/privacy/apps/podpocket" className="text-text-muted hover:text-brand transition-colors">
          Podpocket privacy policy
        </Link>
      </p>
    </main>
  );
}
