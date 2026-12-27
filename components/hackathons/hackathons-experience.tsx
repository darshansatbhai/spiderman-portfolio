import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import type { Hackathon, ImageAsset, Profile } from "@/lib/validators/schemas";
import {
  resolveHackathonMoments,
  type ResolvedHackathonMoment,
} from "@/lib/hackathon-moments";
import {
  hackathonDisplayDate,
  getHackathonSource,
} from "@/lib/hackathons-content";
import HackathonsMotion from "./hackathons-motion";
import HackathonsImage from "./hackathons-image";
import HackathonsArchive from "./hackathons-archive";
import HackathonsHero from "./hackathons-hero";

const linkedin = "https://www.linkedin.com/in/darshan-satbhai-212600423";

function Chapter({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <p className="hk-chapter">
      <span>{number}</span>
      <span className="hk-chapter-line" data-hk-rule />
      <span>{children}</span>
    </p>
  );
}

function EventLink({ event }: { event: Hackathon }) {
  const source = getHackathonSource(event);
  const content = (
    <>
      <span>
        <span className="hk-meta">
          {hackathonDisplayDate(event) || event.role}
        </span>
        <strong>{event.name}</strong>
        <span className="hk-event-organizer">{event.organizer}</span>
      </span>
      <ArrowUpRight size={23} aria-hidden="true" data-hk-arrow />
    </>
  );
  return source ? (
    <a
      href={source.href}
      target="_blank"
      rel="noopener noreferrer"
      className="hk-feature-event"
      data-hk-link
    >
      {content}
    </a>
  ) : (
    <div className="hk-feature-event">{content}</div>
  );
}

export default function HackathonsExperience({
  events,
  profile,
  moments,
  mentoring,
  mentoringImage,
}: {
  events: Hackathon[];
  profile?: Profile;
  moments?: ResolvedHackathonMoment[];
  mentoring?: ResolvedHackathonMoment;
  mentoringImage?: ImageAsset;
}) {
  const hackathonMoments = moments?.length ? moments : resolveHackathonMoments();
  const mentoringMoment = mentoring ?? hackathonMoments[0];
  const mentors = events.filter((event) => event.role === "Mentor");
  const mentorSelection = mentors.slice(0, 3);
  const judges = events.filter((event) => event.role === "Judge");
  const person = profile?.name || "Darshan Satbhai";
  const email = profile?.email?.trim();

  return (
    <HackathonsMotion className="hackathons-page">
      <div className="hk-reading-track" aria-hidden="true">
        <span data-hk-reading-progress />
      </div>
      <HackathonsHero
        name={person}
        location={profile?.location}
        hasMentors={mentors.length > 0}
        hasJudges={judges.length > 0}
        moments={hackathonMoments}
      />

      {mentors.length > 0 && (
        <section
          className="hk-screen hk-mentoring"
          aria-labelledby="hk-mentor-title"
          id="hk-journey"
          data-hk-journey
        >
          <div className="hk-container">
            <Chapter number="01">Shipped into the open</Chapter>
            <div className="hk-mentor-grid grid min-w-0 gap-10 lg:grid-cols-2 lg:gap-20">
              <div className="min-w-0">
                <h2 id="hk-mentor-title" className="hk-heading" data-hk-line>
                  Clear thinking.
                  <br />
                  <span className="hk-muted">Shipped builds.</span>
                </h2>
                <figure className="hk-mentor-figure">
                  <div className="hk-mentor-photo" data-hk-image>
                    <HackathonsImage
                      src={mentoringImage?.url ?? mentoringMoment.src}
                      alt={mentoringImage?.alt ?? mentoringMoment.alt}
                    />
                  </div>
                  <figcaption>
                    <span className="hk-meta">Notes from the lab</span>
                    <span>{mentoringMoment.title}</span>
                  </figcaption>
                </figure>
              </div>
              <div className="hk-mentor-story">
                <div>
                  <span className="hk-overline hk-red">
                    Public releases / Products
                  </span>
                  <p className="hk-lede">
                    From an early idea to a live link or install.
                  </p>
                  <p className="hk-body">
                    From WinDeck’s encrypted local control suite to VS Code
                    Marketplace extensions, I focus on taking rough concepts
                    through architecture, polish, and public release.
                  </p>
                </div>
                <div className="hk-milestones" data-hk-sequence>
                  <span className="hk-timeline-track" aria-hidden="true">
                    <span data-hk-progress />
                  </span>
                  {mentorSelection.map((event) => (
                    <div className="hk-milestone" data-hk-step key={event.id}>
                      <EventLink event={event} />
                    </div>
                  ))}
                </div>
                <a href="#hk-archive" className="hk-text-link" data-hk-link>
                  Explore the milestone log{" "}
                  <ArrowDown size={17} aria-hidden="true" data-hk-arrow />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {judges.length > 0 && (
        <section
          id="hk-judging"
          className="hk-screen hk-judging"
          aria-labelledby="hk-judge-title"
        >
          <div className="hk-container">
            <Chapter number="02">Foundations &amp; training</Chapter>
            <div className="hk-judge-grid grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
              <div>
                <span className="hk-overline">Hands-on training / Internship</span>
                <h2 id="hk-judge-title" className="hk-judge-title" data-hk-line>
                  <span data-hk-judge-word>Beyond</span>
                  <span data-hk-judge-word>
                    the classroom<span className="hk-judge-stop">.</span>
                  </span>
                </h2>
                <p className="hk-judge-note">
                  Structured practice builds
                  <br />strong engineering instincts.
                </p>
              </div>
              <div className="hk-judge-content">
                <p className="hk-lede">
                  Turning coursework
                  <br className="hidden sm:block" /> into real interfaces.
                </p>
                <p className="hk-body">
                  Internships at Praxinfo in Ahmedabad gave me focused reps in
                  responsive web markup, Flutter widgets, layouts, and shipping
                  clean progress updates.
                </p>
                <div className="hk-judge-events" data-hk-sequence>
                  {judges.slice(0, 2).map((event) => (
                    <div data-hk-step key={event.id}>
                      <EventLink event={event} />
                    </div>
                  ))}
                </div>
                <a href="#hk-archive" className="hk-text-link" data-hk-link>
                  Open the full archive{" "}
                  <ArrowDown size={17} aria-hidden="true" data-hk-arrow />
                </a>
              </div>
            </div>
            <div className="hk-criteria" data-hk-sequence>
              <span data-hk-step>Technical execution</span>
              <span data-hk-step>Original thinking</span>
              <span data-hk-step>Real-world relevance</span>
            </div>
          </div>
        </section>
      )}

      <section
        id="hk-archive"
        className="hk-screen hk-archive"
        aria-labelledby="hk-archive-title"
      >
        <div className="hk-container">
          <Chapter number="03">The milestone log</Chapter>
          <div className="hk-section-heading flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <h2 id="hk-archive-title" className="hk-heading" data-hk-line>
              Different chapters.
              <br />
              <span className="hk-muted">Consistent momentum.</span>
            </h2>
            <p className="hk-body">
              Internships, public releases, and the learning in between.
              <br className="hidden lg:block" /> Open an entry to explore the
              details.
            </p>
          </div>
          <HackathonsArchive events={events} />
        </div>
      </section>

      <footer
        id="hk-connect"
        className="hk-screen hk-connect"
        aria-labelledby="hk-connect-title"
      >
        <div className="hk-container hk-connect-inner">
          <Chapter number="04">
            Ready for the next project or internship
          </Chapter>
          <div className="hk-invite-layout">
            <div>
              <span className="hk-invite-availability">
                <i aria-hidden="true" />
                Open to opportunities
              </span>
              <h2
                id="hk-connect-title"
                className="hk-invite-title"
                data-hk-line
              >
                Good ideas.
                <br />
                <span className="hk-red">Built properly.</span>
              </h2>
            </div>
            <div className="hk-invite-note" data-hk-line>
              <p className="hk-invite-question">
                Planning a product{" "}
                <br />
                or hiring a builder?
              </p>
              <p className="hk-body">
                From Flutter and React interfaces to full-stack web apps and
                AI-powered tools, I’d love to hear what you’re working on.
              </p>
              <Link href="/contact" className="hk-text-link" data-hk-link>
                Start a conversation{" "}
                <ArrowUpRight size={18} aria-hidden="true" data-hk-arrow />
              </Link>
            </div>
          </div>
          <div className="hk-invite-actions">
            <a
              href={
                email
                  ? `mailto:${email}?subject=Let%E2%80%99s%20talk%20about%20a%20project`
                  : "/contact"
              }
              className="hk-invite-email"
              data-hk-link
            >
              <span className="hk-invite-action-copy">
                <span className="hk-invite-label">
                  Tell me what you’re building
                </span>
                <strong>
                  Drop me a line<span aria-hidden="true">.</span>
                </strong>
                <span className="hk-invite-address">
                  {email || "Let’s talk about your next project"}
                </span>
              </span>
              <span className="hk-invite-arrow">
                <ArrowUpRight size={28} aria-hidden="true" data-hk-arrow />
              </span>
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hk-invite-linkedin"
              data-hk-link
            >
              <span className="hk-invite-action-copy">
                <span className="hk-invite-label">
                  Keep the conversation going
                </span>
                <strong>
                  Connect on <br />
                  LinkedIn
                </strong>
              </span>
              <span className="hk-invite-arrow">
                <ArrowUpRight size={28} aria-hidden="true" data-hk-arrow />
              </span>
            </a>
          </div>
          <div className="hk-footer-bottom flex flex-wrap items-center justify-between gap-5">
            <Link href="/" className="hk-footer-name">
              {person}
              <span>For the ideas. For the people. For the next build.</span>
            </Link>
            <nav aria-label="Related work" className="flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/hackshastra" className="hk-text-link" data-hk-link>
                Inside Build Lab
              </Link>
              <Link href="/projects" className="hk-text-link" data-hk-link>
                Explore my projects
              </Link>
            </nav>
            <a href="#hk-top" className="hk-text-link" data-hk-link>
              Back to the top{" "}
              <ArrowUp size={17} aria-hidden="true" data-hk-arrow />
            </a>
          </div>
        </div>
      </footer>
    </HackathonsMotion>
  );
}
