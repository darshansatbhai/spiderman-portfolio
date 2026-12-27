"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ArrowUpRight, Asterisk } from "lucide-react";
import { hackshastra } from "@/data/hackshastra";
import PracticeDiagram from "./practice-diagram";
import styles from "./practice-explorer.module.css";

const pathways = [
  {
    id: "build",
    number: "01",
    verb: "Build",
    label: "Mobile & Desktop",
    eyebrow: "Turn a phone or browser into something tactile",
    title: "Cross-platform. Native feel.",
    description:
      "From WinDeck’s encrypted Flutter + Electron.js suite to Lumina Fitness’s workout and streak tracker, I connect mobile interfaces with reliable desktop and backend logic.",
    steps: ["Map the flow", "Wire real IPC / APIs", "Polish the frame rate"],
    href: "#hs-events",
    action: "Explore shipped releases",
    note: "Low latency. Clean architecture.",
  },
  {
    id: "learn",
    number: "02",
    verb: "Ship",
    label: "AI Developer Tools",
    eyebrow: "Automate the repetitive parts of engineering",
    title: "Faster loops. Better docs.",
    description:
      "Extensions like CodeDoctor and LazyReadme bring Gemini AI directly inside VS Code to explain errors, apply fixes, and scaffold documentation.",
    steps: ["Spot the friction", "Prompt the model", "Publish to Marketplace"],
    href: hackshastra.contact,
    action: "Talk about an AI tool",
    note: "Practical AI over generic hype.",
  },
  {
    id: "lead",
    number: "03",
    verb: "Craft",
    label: "Web & 3D Interfaces",
    eyebrow: "Responsive apps that feel alive in the browser",
    title: "WebGL, motion, and clarity.",
    description:
      "Interactive experiences like My 3D Portfolio, Solar System Explorer, and Urban Runner pair React and Three.js with clean layout fundamentals.",
    steps: ["Sketch the interaction", "Tune lighting & motion", "Deploy fast"],
    href: hackshastra.community,
    action: "Browse GitHub repos",
    note: "Built to perform across screens.",
  },
] as const;

export default function PracticeExplorer() {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % pathways.length;
        break;
      case "ArrowLeft":
        next = (index + pathways.length - 1) % pathways.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = pathways.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className={styles.explorer}>
      <div className={styles.topline}>
        <p className="hs-mono">Three pillars of the lab</p>
        <p className={styles.hint}>
          Pick your starting point <ArrowRight size={14} aria-hidden="true" />
        </p>
      </div>

      <div
        className={styles.tabs}
        role="tablist"
        aria-label="Ways to get involved"
      >
        {pathways.map((pathway, index) => (
          <button
            key={pathway.id}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${pathway.id}`}
            aria-controls={`${id}-panel-${pathway.id}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            className={styles.tab}
            onClick={() => setActive(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            <span className={styles.tabTop} aria-hidden="true">
              <span className="hs-mono">{pathway.number}</span>
              <ArrowUpRight size={22} strokeWidth={1.5} />
            </span>
            <span className={styles.tabVerb}>
              {pathway.verb}
              <span>.</span>
            </span>
            <span className={styles.tabLabel}>{pathway.label}</span>
          </button>
        ))}
      </div>

      <div className={styles.panels}>
        {pathways.map((pathway, index) => {
          const external = pathway.href.startsWith("https:");
          return (
            <div
              key={pathway.id}
              id={`${id}-panel-${pathway.id}`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${pathway.id}`}
              hidden={active !== index}
              tabIndex={0}
              className={styles.panel}
            >
              <div className={styles.copy}>
                <p className={`${styles.eyebrow} hs-mono`}>
                  <Asterisk size={18} aria-hidden="true" />
                  {pathway.eyebrow}
                </p>
                <h3 className={styles.title}>{pathway.title}</h3>
                <p className={styles.description}>{pathway.description}</p>
                <ol className={styles.steps} aria-label="The path in practice">
                  {pathway.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <a
                  href={pathway.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className={styles.action}
                >
                  {pathway.action}
                  <ArrowUpRight size={20} aria-hidden="true" />
                  {external && (
                    <span className="sr-only"> (opens in a new tab)</span>
                  )}
                </a>
              </div>
              <div className={styles.art}>
                <div className={`${styles.artHeader} hs-mono`}>
                  <span>From idea to shipped build</span>
                  <span aria-hidden="true">/ {pathway.number}</span>
                </div>
                <PracticeDiagram mode={pathway.id} />
                <p className={styles.artNote}>{pathway.note}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className={styles.footer}>
        <span className="hs-mono">
          Different stacks. The same hands-on standard.
        </span>
        <span className={styles.footerMark} aria-hidden="true">
          <Asterisk size={17} /> Built to ship
        </span>
      </div>
    </div>
  );
}
