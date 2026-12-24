import BlockFrame from './BlockFrame';
import Claim from './Claim';
import Reveal from './Reveal';
import { DEGREE, PROFILE } from '../data/profile';
import portrait from '../assets/images/osama.jpg';

const VERSE = {
  lines: ['أنا البحرُ في أحشائه الدُّرُّ كامنٌ', 'فهل ساءلوا الغوّاصَ عن صدفاتي؟'],
  translation: 'I am the sea, and pearls lie hidden in its depths. Did they ever ask the diver about my shells?',
};

const FACTS = [
  ['Role', `${PROFILE.role}, ${PROFILE.discipline.toLowerCase()}`],
  ['Based in', `${PROFILE.location}, ${PROFILE.availability.toLowerCase()}`],
  ['Degree', `${DEGREE.title}, ${DEGREE.school} (${DEGREE.period})`],
  ['Experience', 'Freelance client store, plus an 8-month CRM internship'],
  ['Languages', 'Arabic (native), English (professional)'],
  ['Open source', '@osamaibrahim/rate-limiter on npm'],
  ['Fuel', 'Tea. A lot of it. It is load-bearing.'],
];

export default function About() {
  return (
    <BlockFrame index={1}>
      <p className="eyebrow">About</p>
      <Reveal>
        <h2 className="display mt-5 max-w-[20ch] text-[clamp(2.6rem,6vw,5.25rem)]">
          <Claim index={1} />
        </h2>
      </Reveal>

      <div className="mt-20 grid gap-14 lg:grid-cols-12 lg:gap-10">
        <figure className="lg:col-span-5">
          <div data-scale-in className="relative overflow-hidden rounded-[4px]" data-cursor="Osama">
            <img
              src={portrait}
              alt="Portrait of Osama Ibrahim by the sea"
              width={960}
              height={960}
              loading="lazy"
              decoding="async"
              data-parallax="0.12"
              className="aspect-[5/6] w-full scale-[1.12] object-cover"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-line" />
          </div>
          <figcaption className="mt-6">
            <blockquote lang="ar" dir="rtl" className="font-arabic text-[clamp(1.25rem,1.75vw,1.6rem)] font-bold leading-[1.75] text-accent">
              {VERSE.lines.map((line, i) => (
                <span key={line} className={`block ${i ? 'text-end' : ''}`}>
                  {line}
                </span>
              ))}
            </blockquote>
            <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted">
              “{VERSE.translation}”{' '}
              <span className="whitespace-nowrap text-text">Hafez Ibrahim</span>
            </p>
          </figcaption>
        </figure>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="space-y-6 text-[clamp(1.1rem,1.5vw,1.35rem)] leading-relaxed text-text">
            <p data-scrub-words>
              I’m a software engineer and full-stack developer with a Computer Science &amp; Pure Mathematics degree and 8 months in
              production, where I built features for a CRM on the MERN stack: MongoDB schemas, Express APIs, React
              interfaces, all the way down. Today I’m building and running a live e-commerce store for a client as a
              freelancer.
            </p>
            <p data-scrub-words>
              What I care about is software that stays correct when things go wrong: prices calculated on the server
              instead of trusted from the browser, payments that are safe to receive twice, APIs that hold up when
              traffic spikes, a point of sale that keeps selling when the internet drops.
            </p>
            <p data-scrub-words>I learn fast, mostly on my own, and I like leaving a codebase clearer than I found it.</p>
          </div>

          <dl className="mt-14 border-t border-line">
            {FACTS.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-4 text-sm">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint">{k}</dt>
                <dd className="text-text">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </BlockFrame>
  );
}
