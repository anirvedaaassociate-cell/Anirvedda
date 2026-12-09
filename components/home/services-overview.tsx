"use client";

import { useEffect, useRef, useState } from "react";
import { ServiceCard } from "@/components/service-card";
import { SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const NAV_OFFSET = 80;

const SHORT_LABELS: Record<string, string> = {
  "mutual-funds": "Mutual Funds",
  "portfolio-management-services": "PMS",
  "alternative-investment-funds": "AIF",
  insurance: "Insurance",
};

export function ServicesOverview() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const boundsRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const maxTranslateRef = useRef(0);
  const activeIdxRef = useRef(0);

  const [sectionHeight, setSectionHeight] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const bounds = boundsRef.current;
    const track = trackRef.current;
    if (!section || !sticky || !bounds || !track) return;

    let rafId = 0;

    const applyScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - sticky.offsetHeight);
      const scrolled = NAV_OFFSET - rect.top;
      const progress = Math.min(1, Math.max(0, scrolled / scrollable));

      const x = -progress * maxTranslateRef.current;
      track.style.transform = `translate3d(${x}px, 0, 0)`;

      const nextIdx = Math.min(
        SERVICES.length - 1,
        Math.round(progress * (SERVICES.length - 1))
      );
      if (nextIdx !== activeIdxRef.current) {
        activeIdxRef.current = nextIdx;
        setActiveIndex(nextIdx);
      }
    };

    const measure = () => {
      const viewportWidth = bounds.clientWidth;
      const trackWidth = track.scrollWidth;
      const maxTranslate = Math.max(0, trackWidth - viewportWidth);
      maxTranslateRef.current = maxTranslate;

      const stickyHeight = sticky.offsetHeight;
      const desiredHeight = stickyHeight + Math.max(680, Math.round(maxTranslate * 1.45));
      setSectionHeight((prev) =>
        prev === null || Math.abs(prev - desiredHeight) > 2 ? desiredHeight : prev
      );

      applyScroll();
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(applyScroll);
    };

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    });

    ro.observe(section);
    ro.observe(bounds);
    ro.observe(track);
    ro.observe(sticky);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    rafId = requestAnimationFrame(measure);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToCard = (index: number) => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;

    const clamped = Math.min(SERVICES.length - 1, Math.max(0, index));
    const scrollable = Math.max(1, section.offsetHeight - sticky.offsetHeight);
    const sectionStart = window.scrollY + section.getBoundingClientRect().top - NAV_OFFSET;
    const targetProgress = SERVICES.length > 1 ? clamped / (SERVICES.length - 1) : 0;

    window.scrollTo({
      top: sectionStart + targetProgress * scrollable,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="What We Offer"
      className={cn(
        "relative border-y border-light-sage bg-white",
        sectionHeight === null && "min-h-[1000px]"
      )}
      style={sectionHeight ? { height: `${sectionHeight}px` } : undefined}
    >
      <div
        ref={stickyRef}
        className="sticky top-20 flex h-[calc(100svh-5rem)] min-h-[560px] flex-col justify-center py-4"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(65% 75% at 90% 10%, rgba(207, 168, 115, 0.13) 0%, transparent 65%), radial-gradient(55% 65% at 8% 92%, rgba(15, 74, 67, 0.06) 0%, transparent 65%)",
          }}
        />

        <div className="container-page relative">
          <div
            ref={boundsRef}
            className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                What We Offer
              </p>
              <h2 className="mt-2 font-serif text-balance text-2xl leading-tight text-primary-dark sm:text-3xl lg:text-4xl">
                Solutions Designed Around Your Financial Goals
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {SERVICES.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => scrollToCard(idx)}
                    aria-pressed={isActive}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors duration-200",
                      isActive
                        ? "border-primary bg-primary text-white"
                        : "border-light-sage bg-ivory/80 text-secondary-green hover:border-gold/60 hover:text-primary-dark"
                    )}
                  >
                    <span
                      className={cn(
                        "font-serif text-xs tabular-nums",
                        isActive ? "text-gold-light" : "text-gold"
                      )}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{SHORT_LABELS[service.slug] ?? service.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="container-page relative mt-4 overflow-x-clip sm:mt-5">
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-6 lg:gap-7"
          >
            {SERVICES.map((service) => (
              <div
                key={service.slug}
                className="w-[84vw] max-w-[380px] shrink-0 sm:w-[430px] sm:max-w-none lg:w-[475px] xl:w-[500px]"
              >
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
