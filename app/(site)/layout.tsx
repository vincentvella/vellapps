import { WebVitalsReporter } from "../components/WebVitalsReporter";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <WebVitalsReporter />
      {children}
    </>
  );
}
