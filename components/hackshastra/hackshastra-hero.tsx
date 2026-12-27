"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CodeXml,
  Plus,
  UsersRound,
} from "lucide-react";
import { hackshastra } from "@/data/hackshastra";
import {
  resolveHackShastraImages,
  type ResolvedHackShastraImages,
} from "@/lib/hackshastra-images";
import BrandImage from "./brand-image";
import BrandLink from "./brand-link";
import styles from "./hackshastra-hero.module.css";

const sections = [
  ["hs-story", "The idea"],
  ["hs-practice", "In practice"],
  ["hs-events", "The releases"],
  ["hs-people", "The lab"],
  ["hs-connect", "Your next step"],
];

export default function HackShastraHero({
  images,
  finalSlide,
}: {
  images?: ResolvedHackShastraImages;
  finalSlide?: { url: string; alt: string };
}) {
  const resolved = images ?? resolveHackShastraImages();
  const last = finalSlide ?? resolved.boardMoments[0];
  const moments = [
    ...resolved.storyPhotos.map((photo, index) => ({
      src: photo.url,
      alt: photo.alt,
        title: photo.title || (index === 0 ? "Ideas into shipped tools." : "Small starts. Clean launches."),
      label:
        photo.label ||
        (index === 0 ? "Independent build lab" : "Made with AI workflows"),
    })),
    ...(last
      ? [
          {
            src: last.url,
            alt: last.alt,
            title: "Good craft. Rapid iteration.",
            label: "Built to ship",
          },
        ]
      : []),
  ];
  const [active, setActive] = useState(0);
  const visual = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reset = () => {
      cancelAnimationFrame(frame.current);
      visual.current?.style.removeProperty("--pointer-x");
      visual.current?.style.removeProperty("--pointer-y");
    };
    reduced.addEventListener("change", reset);
    window.addEventListener("portfolio:transition-start", reset);
    return () => {
      reset();
      reduced.removeEventListener("change", reset);
      window.removeEventListener("portfolio:transition-start", reset);
    };
  }, []);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      ).matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      visual.current?.style.setProperty("--pointer-x", `${x * 7}deg`);
      visual.current?.style.setProperty("--pointer-y", `${-y * 5}deg`);
    });
  }

  function resetPointer() {
    cancelAnimationFrame(frame.current);
    visual.current?.style.removeProperty("--pointer-x");
    visual.current?.style.removeProperty("--pointer-y");
  }

  return (
    <section className={styles.hero} aria-labelledby="hs-title" data-hs-hero>
      <div className={styles.atmosphere} aria-hidden="true" />
      <div className={styles.topline} data-hackshastra-intro>
        <div className={styles.brand}>
          <Image
            src={resolved.logo}
            alt=""
            width={38}
            height={38}
            unoptimized
            className={styles.logo}
          />
          <span>Darshan Lab</span>
        </div>
        <p className={styles.origin}>Ahmedabad · Est. 2024</p>
      </div>

      <div className={styles.main}>
        <div className={styles.copy}>
          <p className={styles.eyebrow} data-hackshastra-intro>
            <span /> A home for shipped experiments
          </p>
          <h1
            id="hs-title"
            aria-label="Darshan Lab: Fast builds. Real craft."
            className={styles.title}
            data-hackshastra-intro
          >
            <span>
              Fast builds<span className={styles.period}>.</span>{" "}
            </span>
            <span>
              Real{" "}
              <CodeXml
                className={styles.titleSymbol}
                strokeWidth={1.4}
                aria-hidden="true"
              />
            </span>
            <span className={styles.together}>craft.</span>
          </h1>
          <p className={styles.lede} data-hackshastra-intro>
            Build Lab is the workshop behind Darshan Satbhai’s apps, desktop
            utilities, VS Code extensions, and interactive web experiments.
          </p>
          <div className={styles.actions} data-hackshastra-intro>
            <BrandLink href={hackshastra.community} className={styles.primary}>
              Visit GitHub
            </BrandLink>
            <a href="#hs-story" className={styles.storyLink}>
              The process <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          className={styles.visual}
          ref={visual}
          onPointerMove={move}
          onPointerLeave={resetPointer}
        >
          <div className={styles.orbit} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className={styles.crossTop} aria-hidden="true">
            <Plus size={20} strokeWidth={1} />
          </span>
          <span className={styles.crossBottom} aria-hidden="true">
            <Plus size={20} strokeWidth={1} />
          </span>
          <p className={styles.visualLabel}>
            Real code. Modern workflows.
          </p>
          <div className={styles.stack}>
            {moments.map((moment, index) => {
              const position =
                (index - active + moments.length) % moments.length;
              return (
                <figure
                  key={`${moment.title}-${index}`}
                  className={styles.photo}
                  data-position={position}
                  aria-hidden={position !== 0}
                >
                  <div className={styles.image}>
                    <BrandImage
                      src={moment.src}
                      alt={moment.alt}
                      sizes="(max-width: 759px) 76vw, 40vw"
                      priority={index === 0}
                    />
                  </div>
                  <figcaption>
                    <span>{moment.title}</span>
                    <span className={styles.photoNumber}>
                      0{index + 1} / 0{moments.length}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
            <button
              type="button"
              className={styles.nextPhoto}
              onClick={() => setActive((value) => (value + 1) % moments.length)}
              aria-label="Show next build lab photo"
            />
          </div>
          <div className={styles.sticker} aria-hidden="true">
            <UsersRound size={26} strokeWidth={1.4} />
            <span>
              Ship the idea.
              <br />
              Refine the feel.
            </span>
          </div>
          <div className={styles.photoControls}>
            <p aria-live="polite" aria-atomic="true">
              {moments[active].label}
            </p>
            <div className={styles.dots} aria-label="Build lab photos">
              {moments.map((moment, index) => (
                <button
                  key={`${moment.title}-${index}`}
                  type="button"
                  aria-label={`Show photo ${index + 1}: ${moment.title}`}
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                >
                  <span />
                </button>
              ))}
            </div>
            <ArrowRight size={16} aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <a href="#hs-story" className={styles.scrollCue}>
          <span>
            <ArrowDown size={16} aria-hidden="true" />
          </span>
          <span>
            Scroll to
            <br />
            explore the lab
          </span>
        </a>
        <nav aria-label="Build Lab page sections" className={styles.index}>
          {sections.map(([id, label], index) => (
            <a key={id} href={`#${id}`}>
              <span>0{index + 1}</span>
              {label}
              {index === sections.length - 1 && (
                <ArrowUpRight size={14} aria-hidden="true" />
              )}
            </a>
          ))}
        </nav>
        <span className={styles.bottomMark} aria-hidden="true">
          Build. Ship. Iterate.
        </span>
      </div>
    </section>
  );
}
