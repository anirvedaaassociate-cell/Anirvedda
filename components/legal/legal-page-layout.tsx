import type { ReactNode } from "react";

interface LegalPageLayoutProps {
  title: string;
  updated: string;
  children: ReactNode;
}

export function LegalPageLayout({ title, updated, children }: LegalPageLayoutProps) {
  return (
    <div className="bg-ivory">
      <div className="border-b border-light-sage bg-primary-dark py-16">
        <div className="container-page">
          <h1 className="font-serif text-4xl text-white sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-light-sage">Last updated: {updated}</p>
        </div>
      </div>
      <div className="container-page max-w-3xl py-16 sm:py-20">
        <div className="space-y-10 text-base leading-relaxed text-ink">{children}</div>
      </div>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-serif text-2xl text-primary-dark">{title}</h2>
      <div className="mt-3 space-y-4 text-[15px] leading-relaxed text-muted-green">{children}</div>
    </section>
  );
}
