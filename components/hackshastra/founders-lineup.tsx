import { hackshastra } from "@/data/hackshastra";
import {
  resolveHackShastraImages,
  type ResolvedHackShastraImages,
} from "@/lib/hackshastra-images";
import BrandImage from "./brand-image";
import BrandLink from "./brand-link";
import styles from "./founders-lineup.module.css";

export default function FoundersLineup({
  founders,
}: {
  founders?: ResolvedHackShastraImages["founders"];
}) {
  const lineup = founders?.length
    ? founders
    : resolveHackShastraImages().founders;
  return (
    <div className={styles.lineup}>
      <div className={styles.topline}>
        <p className={styles.kicker}>S · T · A · C · K</p>
        <span className={styles.edition}>Four pillars. One builder.</span>
      </div>

      <div className={styles.header}>
        <div>
          <h2 id="hs-founders-title" className={styles.heading}>
            The core <br />
            <span>stack.</span>
          </h2>
        </div>
        <p className={styles.intro}>
          The tools behind every build — with one builder tying mobile, web,
          backend, and AI workflows together.
        </p>
      </div>

      <div className={styles.stage} data-hackshastra-image>
        <div className={styles.portraits}>
          {lineup.map((founder, index) => (
            <figure
              key={founder.name}
              className={styles.founder}
              data-centre={founder.isTanmay ? "true" : undefined}
            >
              <div className={styles.portrait}>
                <span className={styles.index} aria-hidden="true">
                  0{index + 1}
                </span>
                <span className={styles.initial} aria-hidden="true">
                  {founder.initial}
                </span>
                {founder.isTanmay && (
                  <div className={styles.note} aria-hidden="true">
                    <span>That’s me</span>
                    <svg
                      className={styles.arrow}
                      viewBox="0 0 90 62"
                      fill="none"
                    >
                      <path
                        d="M76 8C57 1 30 2 19 18C12 28 13 39 19 51M10 43L19 51L24 39"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
                <div className={styles.imagePlane}>
                  <BrandImage
                    src={founder.url}
                    alt={founder.name}
                    sizes="(max-width: 767px) 24vw, (max-width: 1552px) 20vw, 300px"
                    className="object-contain object-bottom"
                  />
                </div>
              </div>
              <figcaption className={styles.caption}>
                <span className={styles.firstName}>{founder.firstName}</span>
                <span className={styles.lastName}>{founder.lastName}</span>
                {founder.isTanmay && (
                  <span className="sr-only"> — that’s me, Darshan</span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className={styles.footer}>
        <p className={styles.footerNote}>
          <span className={styles.spark} aria-hidden="true">
            ✳
          </span>
          <span>
            Different tools.
            <br />A shared standard.
          </span>
        </p>
        <BrandLink href={hackshastra.community} className={styles.communityLink}>
          Explore GitHub
        </BrandLink>
      </div>
    </div>
  );
}
