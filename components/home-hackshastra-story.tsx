"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cloudinaryLoader } from "@/lib/cloudinary/urls";
import type { HackShastraStoryPhoto } from "@/lib/validators/schemas";

type Props = {
  founderName?: string;
  logo: string;
  storyPhotos: HackShastraStoryPhoto[];
};

const formatCount = new Intl.NumberFormat("en-US").format;

export default function HomeHackShastraStory({
  founderName = "Darshan Satbhai",
  logo,
  storyPhotos,
}: Props) {
  const communityPhotos = storyPhotos.map((photo, index) => ({
    src: photo.url,
    alt: photo.alt || "Image slot — add your build photo",
    label: photo.label || (index === 0 ? "BUILT END TO END" : "SHIPPED, ITERATED"),
  }));
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const revealRef = useRef<HTMLSpanElement>(null);
  const [activePhoto, setActivePhoto] = useState(0);
  const [galleryHovered, setGalleryHovered] = useState(false);
  const [galleryFocused, setGalleryFocused] = useState(false);
  const galleryPaused = galleryHovered || galleryFocused;
  const displayFounderName = founderName.trim() || "Darshan Satbhai";

  const getCompletedRevealScale = () => {
    const section = sectionRef.current;
    const width = section?.clientWidth ?? window.innerWidth;
    const height = section?.clientHeight ?? window.innerHeight;
    const diameter =
      revealRef.current?.offsetWidth ||
      Math.min(window.innerWidth, window.innerHeight);
    const farthestCorner = Math.hypot(width / 2, height / 2);

    return diameter > 0 ? (farthestCorner * 2 * 1.08) / diameter : 4.25;
  };

  useEffect(() => {
    if (
      galleryPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      setActivePhoto((current) => (current + 1) % communityPhotos.length);
    }, 5200);

    return () => window.clearInterval(interval);
  }, [galleryPaused, communityPhotos.length]);

  useEffect(() => {
    const section = sectionRef.current;
    const reveal = revealRef.current;
    const title = titleRef.current;
    if (!section || !reveal || !title) return;

    const revealItems = Array.from(
      section.querySelectorAll<HTMLElement>("[data-hs-reveal]"),
    );
    const counterItems = Array.from(
      section.querySelectorAll<HTMLElement>("[data-hs-count]"),
    );
    const observers: Array<{ revert: () => unknown }> = [];
    const animations: Array<{ revert: () => unknown }> = [];
    let disposed = false;
    let animeReverted = false;
    let context: { revert: () => void } | undefined;
    let counterObserver: IntersectionObserver | undefined;
    let layoutObserver: ResizeObserver | undefined;
    let resizeHandler: (() => void) | undefined;
    const hashNavigationFrame =
      window.location.hash === `#${section.id}`
        ? window.requestAnimationFrame(() => {
            if (!disposed)
              section.scrollIntoView({ behavior: "auto", block: "start" });
          })
        : 0;

    const revertAnime = () => {
      if (animeReverted) return;
      animeReverted = true;
      counterObserver?.disconnect();
      animations.forEach((animation) => animation.revert());
      observers.forEach((observer) => observer.revert());
    };

    const positionRevealAtSectionCenter = () => {
      const diameter = reveal.offsetWidth;
      reveal.style.top = `${(section.clientHeight - diameter) / 2}px`;
      reveal.style.left = `${(section.clientWidth - diameter) / 2}px`;
      reveal.style.setProperty(
        "--hs-completed-scale",
        String(getCompletedRevealScale()),
      );
    };
    positionRevealAtSectionCenter();

    void Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
      import("animejs"),
    ])
      .then(([{ gsap }, { ScrollTrigger }, { animate, onScroll }]) => {
        if (disposed) return;

        gsap.registerPlugin(ScrollTrigger);
        const refreshLayout = () => {
          if (disposed) return;
          positionRevealAtSectionCenter();
          ScrollTrigger.refresh();
        };

        layoutObserver = new ResizeObserver(refreshLayout);
        layoutObserver.observe(document.body);
        layoutObserver.observe(section);
        const experienceSection = document.querySelector("#journey");
        if (experienceSection) layoutObserver.observe(experienceSection);
        resizeHandler = refreshLayout;
        window.addEventListener("resize", resizeHandler);
        positionRevealAtSectionCenter();

        context = gsap.context(() => {
          const motion = gsap.matchMedia();

          motion.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.fromTo(
              reveal,
              { scale: 0.015 },
              {
                scale: getCompletedRevealScale,
                ease: "none",
                scrollTrigger: {
                  trigger: title,
                  start: "top 50%",
                  end: "bottom 32%",
                  scrub: 0.45,
                  invalidateOnRefresh: true,
                  onRefresh: positionRevealAtSectionCenter,
                },
              },
            );
          });

          motion.add("(prefers-reduced-motion: reduce)", () => {
            gsap.set(reveal, { scale: getCompletedRevealScale() });
          });

          if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            revealItems.forEach((item) => {
              const bounds = item.getBoundingClientRect();
              const alreadyVisible =
                bounds.top < window.innerHeight && bounds.bottom > 0;
              if (alreadyVisible) return;

              const observer = onScroll({
                target: item,
                axis: "y",
                enter: { target: "start", container: "92%" },
                leave: { target: "start", container: "72%" },
                sync: true,
                repeat: false,
              });
              observers.push(observer);
              animations.push(
                animate(item, {
                  translateY: [28, 0],
                  opacity: [0, 1],
                  ease: "out(3)",
                  duration: 560,
                  autoplay: observer,
                }),
              );
            });

            const countAnimations = new Map<
              Element,
              ReturnType<typeof animate>
            >();
            const observer = new IntersectionObserver((entries) => {
              for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                observer.unobserve(entry.target);
                countAnimations.get(entry.target)?.play();
                countAnimations.delete(entry.target);
              }
            });
            counterObserver = observer;

            counterItems.forEach((item) => {
              const target = Number(item.dataset.hsCount);
              const text = item.firstChild;
              if (!Number.isFinite(target) || !(text instanceof Text)) return;

              const suffix = item.dataset.hsSuffix ?? "+";
              const counter = { value: 0 };
              let displayed = 0;
              text.data = `0${suffix}`;
              const animation = animate(counter, {
                value: target,
                modifier: Math.floor,
                duration: Math.min(1350, target * 60),
                ease: "linear",
                autoplay: false,
                onUpdate: () => {
                  if (counter.value === displayed) return;
                  displayed = counter.value;
                  text.data = `${formatCount(displayed)}${suffix}`;
                },
              });
              animations.push(animation);
              countAnimations.set(item, animation);
              observer.observe(item);
            });
          }

          return () => {
            motion.revert();
            revertAnime();
          };
        }, section);

        ScrollTrigger.refresh();
        void document.fonts?.ready.then(() => {
          if (!disposed) ScrollTrigger.refresh();
        });
      })
      .catch(() => {
        context?.revert();
        layoutObserver?.disconnect();
        if (resizeHandler) {
          window.removeEventListener("resize", resizeHandler);
        }
        revertAnime();
        if (disposed) return;
        reveal.style.transform = `scale(${getCompletedRevealScale()})`;
        revealItems.forEach((item) => {
          item.style.opacity = "1";
          item.style.transform = "none";
        });
        counterItems.forEach((item) => {
          const target = Number(item.dataset.hsCount);
          if (Number.isFinite(target)) {
            item.textContent = `${formatCount(target)}${item.dataset.hsSuffix ?? "+"}`;
          }
        });
      });

    return () => {
      disposed = true;
      layoutObserver?.disconnect();
      if (resizeHandler) {
        window.removeEventListener("resize", resizeHandler);
      }
      if (hashNavigationFrame) {
        window.cancelAnimationFrame(hashNavigationFrame);
      }
      revertAnime();
      context?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hackshastra-story"
      className="hackshastra-story"
      aria-labelledby="hackshastra-story-title"
    >
      <div className="hackshastra-story-backdrop" aria-hidden="true">
        <span ref={revealRef} className="hackshastra-story-reveal" />
      </div>

      <div className="hackshastra-story-inner">
        <div className="hackshastra-story-topline" data-hs-reveal>
          <span className="hackshastra-story-brand">
            <Image
              className="hackshastra-story-logo"
              src={logo}
              alt=""
              width={60}
              height={60}
              unoptimized
            />
            <span className="hackshastra-story-brand-copy">
              <strong>DARSHAN LAB</strong>
              <span>AI-AUGMENTED BUILD STUDIO</span>
            </span>
          </span>
          <span>
            EST. 2024 · CREATED BY {displayFounderName.toUpperCase()}
          </span>
        </div>

        <div className="hackshastra-story-intro">
          <div className="hackshastra-story-thesis">
            <h2 ref={titleRef} id="hackshastra-story-title">
              <span data-hs-reveal>Why aren’t we</span>{" "}
              <span
                className="hackshastra-story-headline-accent"
                data-hs-reveal
              >
                shipping faster?
              </span>
            </h2>
            <p data-hs-reveal>
              I combine Flutter, React, Node.js, and modern AI workflows to turn
              raw ideas into shipped apps, desktop utilities, and developer
              tools — fast, clean, and production-ready.
            </p>
            <div
              className="hackshastra-story-gallery"
              data-hs-reveal
              role="region"
              aria-roledescription="carousel"
              aria-label="Build lab preview images"
              data-paused={galleryPaused}
              onPointerEnter={() => setGalleryHovered(true)}
              onPointerLeave={() => setGalleryHovered(false)}
              onFocusCapture={() => setGalleryFocused(true)}
              onBlurCapture={(event) => {
                if (
                  !event.currentTarget.contains(
                    event.relatedTarget as Node | null,
                  )
                ) {
                  setGalleryFocused(false);
                }
              }}
            >
              <div className="hackshastra-story-gallery-frame">
                <span
                  key={activePhoto}
                  className="hackshastra-story-gallery-progress"
                  aria-hidden="true"
                />
                {communityPhotos.map((photo, index) => (
                  <figure
                    key={`${photo.label}-${index}`}
                    className="hackshastra-story-gallery-slide"
                    data-active={activePhoto === index}
                    aria-hidden={activePhoto !== index}
                  >
                    {photo.src ? (
                      <Image
                        src={photo.src}
                        loader={cloudinaryLoader}
                        alt={photo.alt}
                        width={1200}
                        height={675}
                        sizes="(max-width: 767px) 90vw, (max-width: 1400px) 55vw, 720px"
                        loading="lazy"
                      />
                    ) : (
                      <div
                        className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(255,250,247,0.08),transparent_65%),rgba(13,10,11,0.75)]"
                        style={{ border: "1px dashed rgba(255,250,247,0.22)" }}
                      >
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/55">
                          Image slot 0{index + 1}
                        </span>
                      </div>
                    )}
                  </figure>
                ))}
              </div>
              <div className="hackshastra-story-gallery-controls">
                <span aria-live="off">
                  0{activePhoto + 1} <span>/ 0{communityPhotos.length}</span>
                  <i aria-hidden="true"> · </i>
                  {communityPhotos[activePhoto].label}
                </span>
                <div className="hackshastra-story-gallery-buttons">
                  <button
                    type="button"
                    aria-label="Show previous community photo"
                    onClick={() =>
                      setActivePhoto(
                        (current) =>
                          (current - 1 + communityPhotos.length) %
                          communityPhotos.length,
                      )
                    }
                  >
                    <ArrowLeft size={16} aria-hidden="true" />
                  </button>
                  {communityPhotos.map((photo, index) => (
                    <button
                      key={`dot-${photo.label}-${index}`}
                      type="button"
                      className="hackshastra-story-gallery-dot"
                      aria-label={`Show photo ${index + 1}: ${photo.label}`}
                      aria-pressed={activePhoto === index}
                      onClick={() => setActivePhoto(index)}
                    />
                  ))}
                  <button
                    type="button"
                    aria-label="Show next community photo"
                    onClick={() =>
                      setActivePhoto(
                        (current) => (current + 1) % communityPhotos.length,
                      )
                    }
                  >
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="hackshastra-story-premise" data-hs-reveal>
            <span className="hackshastra-story-overline">
              THE QUESTION THAT STARTED IT
            </span>
            <p>
              Great products happen when strong fundamentals meet modern AI
              orchestration.
            </p>
          </div>
        </div>

        <div className="hackshastra-story-details">
          <ol
            className="hackshastra-story-practices"
            aria-label="How the lab ships"
          >
            <li data-hs-reveal>
              <span>01 • BUILD</span>
              <strong>Cross-platform mobile &amp; web</strong>
            </li>
            <li data-hs-reveal>
              <span>02 • AUTOMATE</span>
              <strong>AI-assisted prompt workflows</strong>
            </li>
            <li data-hs-reveal>
              <span>03 • SHIP</span>
              <strong>Extensions, suites &amp; live apps</strong>
            </li>
          </ol>

          <div className="hackshastra-story-impact">
            <div className="hackshastra-story-impact-heading" data-hs-reveal>
              <span className="hackshastra-story-overline">
                LAB SNAPSHOT
              </span>
              <span className="hackshastra-story-impact-source">
                VERIFIED PORTFOLIO &amp; GITHUB DATA
              </span>
            </div>
            <div className="hackshastra-story-impact-feature" data-hs-reveal>
              <strong
                data-hs-count="8"
                data-hs-suffix=""
                aria-label="8 featured and archived projects"
              >
                8
              </strong>
              <span>projects featured across mobile, desktop &amp; web</span>
            </div>
            <div className="hackshastra-story-impact-grid">
              <div className="hackshastra-story-impact-stat" data-hs-reveal>
                <strong
                  data-hs-count="33"
                  data-hs-suffix="+"
                  aria-label="33 public GitHub repositories"
                >
                  33+
                </strong>
                <span>public GitHub repos</span>
              </div>
              <div className="hackshastra-story-impact-stat" data-hs-reveal>
                <strong
                  data-hs-count="2"
                  data-hs-suffix=""
                  aria-label="2 published VS Code extensions"
                >
                  2
                </strong>
                <span>VS Code extensions</span>
              </div>
              <div className="hackshastra-story-impact-stat" data-hs-reveal>
                <strong
                  data-hs-count="2"
                  data-hs-suffix=""
                  aria-label="2 Praxinfo internships"
                >
                  2
                </strong>
                <span>Praxinfo internships</span>
              </div>
              <div className="hackshastra-story-impact-stat" data-hs-reveal>
                <strong
                  data-hs-count="2"
                  data-hs-suffix="+"
                  aria-label="Over 2 years building"
                >
                  2+
                </strong>
                <span>years creating</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hackshastra-story-footer">
          <span data-hs-reveal>
            FLUTTER, REACT, NODE.JS &amp; AI WORKFLOWS
          </span>
          <div className="hackshastra-story-actions" data-hs-reveal>
            <Link
              className="hackshastra-story-link hackshastra-story-link-secondary"
              href="/hackshastra#hs-events"
            >
              Explore build lab releases
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <a
              className="hackshastra-story-link"
              href="https://github.com/darshansatbhai"
              target="_blank"
              rel="noreferrer"
            >
              Visit GitHub
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
