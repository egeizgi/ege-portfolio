import Head from "next/head";
import { BIO, CERTIFICATES, HOBBIES, INTERESTS, PROFILE, SKILLS, TIMELINE } from "@/components/site/data";

function GithubIcon() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#333" />
      <path
        fill="#fff"
        d="M20 9.5a10.5 10.5 0 0 0-3.32 20.46c.53.1.72-.23.72-.5v-1.86c-2.92.64-3.54-1.24-3.54-1.24-.48-1.21-1.17-1.54-1.17-1.54-.95-.65.08-.64.08-.64 1.05.08 1.6 1.08 1.6 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.66-1.4-2.33-.26-4.78-1.16-4.78-5.19 0-1.15.41-2.08 1.08-2.82-.1-.27-.47-1.33.1-2.78 0 0 .89-.28 2.89 1.08a10 10 0 0 1 5.26 0c2-1.36 2.88-1.08 2.88-1.08.58 1.45.21 2.51.1 2.78.68.74 1.09 1.67 1.09 2.82 0 4.04-2.46 4.93-4.8 5.19.38.33.71.97.71 1.96v2.9c0 .28.19.61.73.5A10.5 10.5 0 0 0 20 9.5Z"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#333" />
      <rect x="10.5" y="13.5" width="19" height="13" rx="1.5" fill="none" stroke="#fff" strokeWidth="1.8" />
      <path d="m11 14.5 9 7 9-7" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Head>
        <title>{PROFILE.name}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={BIO} />
      </Head>

      <header id="dhead" className="container">
        <div id="dpic">
          <div className="ppic" aria-hidden="true">
            {PROFILE.initials}
          </div>
        </div>
        <div id="ddesc">
          <h1>{PROFILE.name}</h1>
          <h2>{PROFILE.tagline}</h2>
          <div id="dico">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" title="GitHub" className="iico">
              <GithubIcon />
            </a>
            <a href={`mailto:${PROFILE.email}`} title="Email" className="iico">
              <MailIcon />
            </a>
          </div>
        </div>
      </header>

      <hr />

      <main>
        <section id="history" className="container">
          {TIMELINE.map((entry) => (
            <div key={entry.title} className="entry">
              <div className="timespan">{entry.when}</div>
              <div className="ico">
                <div className="entry-dot" />
                <div className="mark" aria-hidden="true">
                  {entry.mark}
                </div>
              </div>
              <div className="desc">
                <p>{entry.text}</p>
                {entry.stack && <p className="stack">{entry.stack}</p>}
              </div>
            </div>
          ))}
        </section>

        <section className="container">
          <div className="ctitle">About</div>
          <p>{BIO}</p>
        </section>

        <section className="container">
          <div className="ctitle">Skills</div>
          <ul className="nodot">
            {SKILLS.map((s) => (
              <li key={s.group}>
                <b>{s.group}:</b> {s.items.join(", ")}
              </li>
            ))}
          </ul>
        </section>

        <section className="container">
          <div className="ctitle">Interests</div>
          <p>
            I'm most interested in {INTERESTS.slice(0, -1).join(", ")} and {INTERESTS[INTERESTS.length - 1]}. I enjoy keeping
            up with what's new in technology and software. Outside of code, I play {HOBBIES[0]} and train {HOBBIES[1]}.
          </p>
        </section>

        <section className="container">
          <div className="ctitle">Contact</div>
          <p>
            The easiest way to reach me is by email at <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>. I share my
            code on{" "}
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            . Based in {PROFILE.location}.
          </p>
        </section>

        <section className="container">
          <div className="ctitle">Certificates</div>
          {CERTIFICATES.map((c) => (
            <div key={c.title} className="pub">
              <div className="pub-title">{c.title}</div>{" "}
              <div className="pub-venue">
                {c.issuer}, {c.date}
              </div>
              <div className="pub-meta">{c.details}</div>
              <div className="pub-topics">{c.topics}</div>
            </div>
          ))}
        </section>
      </main>

      <footer className="container">
        © {new Date().getFullYear()} {PROFILE.name}
      </footer>
    </>
  );
}
