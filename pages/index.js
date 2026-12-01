import Head from "next/head";
import {
  BIO,
  CERTIFICATES,
  EDUCATION,
  EXPERIENCE,
  HOBBIES,
  INTERESTS,
  PROFILE,
  SKILLS,
} from "@/components/site/data";

function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Entry({ item }) {
  return (
    <li className="entry">
      <div className="when">{item.when}</div>
      <div>
        <div className="entry-head">
          <span className="role">{item.role}</span>
          <span className="org">
            {item.org}
            {item.location && `, ${item.location}`}
          </span>
        </div>
        {item.text && <p>{item.text}</p>}
        {item.stack && <p className="stack">{item.stack.join(" / ")}</p>}
      </div>
    </li>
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

      <div className="page">
        <header className="masthead">
          <h1>{PROFILE.name}</h1>
          <p className="tagline">{PROFILE.tagline}</p>
          <nav className="links">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={`mailto:${PROFILE.email}`}>Email</a>
            <span className="muted">{PROFILE.location}</span>
          </nav>
        </header>

        <main>
          <Section id="about" title="About">
            <p className="lead">{BIO}</p>
          </Section>

          <Section id="experience" title="Experience">
            <ul className="entries">
              {EXPERIENCE.map((item) => (
                <Entry key={item.org} item={item} />
              ))}
            </ul>
          </Section>

          <Section id="education" title="Education">
            <ul className="entries">
              {EDUCATION.map((item) => (
                <Entry key={item.org} item={item} />
              ))}
            </ul>
          </Section>

          <Section id="skills" title="Skills">
            <dl className="skills">
              {SKILLS.map((s) => (
                <div key={s.group}>
                  <dt>{s.group}</dt>
                  <dd>{s.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="interests" title="Interests">
            <p>
              I'm most interested in {INTERESTS.slice(0, -1).join(", ")} and {INTERESTS[INTERESTS.length - 1]}, and I enjoy
              keeping up with what's new in technology and software. Outside of code, I play {HOBBIES[0]} and train{" "}
              {HOBBIES[1]}.
            </p>
          </Section>

          <Section id="contact" title="Contact">
            <p>
              The easiest way to reach me is by email at <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>. My code
              lives on{" "}
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              .
            </p>
          </Section>

          <Section id="certificates" title="Certificates">
            <ul className="entries">
              {CERTIFICATES.map((c) => (
                <li key={c.title} className="entry">
                  <div className="when">{c.when}</div>
                  <div>
                    <div className="entry-head">
                      <span className="role">{c.title}</span>
                      <span className="org">{c.issuer}</span>
                    </div>
                    <p>{c.topics}</p>
                    <p className="stack">{c.details}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Section>
        </main>

        <footer className="footer">
          © {new Date().getFullYear()} {PROFILE.name}
        </footer>
      </div>
    </>
  );
}
