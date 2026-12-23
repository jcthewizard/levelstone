import Link from 'next/link';
import { CONTACT } from '../lib/site';
import { faqGroups } from './faq';
import InterestForm from './InterestForm';

export const metadata = {
  title: 'Become a Certified Levelstone Installer | Level Stone USA',
  description:
    'We’re setting up a program to train and certify independent contractors. Join the interest list and we’ll contact you when there’s news.',
  // Link previews show the site name separately, so this title leaves it out.
  openGraph: { title: 'Become a Certified Levelstone Installer', siteName: 'Levelstone', type: 'website' },
};

const photos = [
  {
    src: '/images/installers/living-room.webp',
    alt: 'Living room with a seamless grey stone-look floor, a cream sectional sofa and a steel staircase',
    className: 'col-span-2 aspect-[4/5]',
  },
  {
    src: '/images/installers/sunlit-floor.webp',
    alt: 'Open living area with light and dark grey veining flowing across the floor, and two cats sitting on it',
    className: 'md:col-span-2 aspect-[4/5]',
  },
  {
    src: '/images/installers/beside-sofa.webp',
    alt: 'Seamless grey floor running between a sofa and a wooden staircase',
    className: 'md:col-span-2 aspect-[4/5]',
  },
  {
    src: '/images/installers/overhead-sofa.webp',
    alt: 'Overhead view of a tan sofa on a grey floor with soft veining',
    className: 'md:col-span-3 aspect-[3/2]',
  },
  {
    src: '/images/installers/overhead-table.webp',
    alt: 'Overhead view of a round white table on a warm grey floor with soft veining',
    className: 'md:col-span-3 aspect-[3/2]',
  },
];

const reasons = [
  'Add a new kind of floor to the work you already offer.',
  'Hands-on training on the Levelstone system.',
  'Keep your own company and your own customers.',
];

const steps = [
  'Join the interest list.',
  'We contact you when the program is ready.',
  'We review your license, experience and reviews.',
  'You review and sign a written agreement.',
  'You complete training and show you can install to our standard.',
];

function Section({ title, children }) {
  return (
    <section className="px-6 md:px-12 max-w-7xl mx-auto py-14 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
      <h2 className="md:col-span-4 font-serif text-4xl italic text-primary">{title}</h2>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

export default function InstallersPage() {
  return (
    <div className="pt-28 md:pt-32 pb-24">
      {/* Top Banner */}
      <section className="relative mx-6 md:mx-12 h-[calc(100svh-9rem)] min-h-[30rem] max-h-[54rem] flex items-end rounded-lg overflow-hidden mb-10 md:mb-16">
        <picture>
          <source media="(min-width: 768px)" srcSet="/images/installers/hero-wide.webp" />
          <img
            alt="Finished Levelstone floor with grey stone veining in a sunlit living room"
            className="absolute inset-0 w-full h-full object-cover object-top md:object-[50%_15%]"
            fetchPriority="high"
            src="/images/installers/hero-tall.webp"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/5 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/50 lg:to-transparent"></div>
        <div className="relative w-full p-6 pb-8 md:p-12 text-white">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-light leading-[1.05] max-w-3xl mb-6">
            Become a Certified <span className="italic">Levelstone Installer.</span>
          </h1>
          <p className="font-body text-base md:text-lg leading-relaxed text-pretty max-w-xl mb-8">
            We&rsquo;re setting up a program to train and certify independent contractors. Join the interest list and
            we&rsquo;ll contact you when there&rsquo;s news.
          </p>
          <a
            href="#interest-list"
            className="inline-block bg-on-primary text-primary px-10 py-5 font-label text-xs md:text-sm uppercase tracking-[0.2em] hover:bg-secondary-container transition-colors duration-400 rounded-lg"
          >
            Join the Interest List
          </a>
        </div>
      </section>

      <Section title="What Levelstone Is">
        <p className="font-serif text-2xl md:text-3xl leading-snug text-primary">
          Levelstone is a poured overlay that gives floors a seamless, natural stone look. It averages 1/4 to 3/8 inch
          thick and can go over concrete, wood and firmly bonded tile. Patent pending.
        </p>
      </Section>

      {/* Photos */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto py-6 md:py-10">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 md:gap-6">
          {photos.map((photo) => (
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className={`w-full object-cover rounded-lg bg-surface-container ${photo.className}`}
            />
          ))}
        </div>
        <Link href="/gallery" className="inline-flex items-center gap-4 group text-primary mt-10">
          <span className="font-label text-sm uppercase tracking-widest border-b border-black pb-1">See the Gallery</span>
          <span aria-hidden="true" className="material-symbols-outlined group-hover:translate-x-2 transition-transform duration-400">east</span>
        </Link>
      </section>

      <Section title="Why Join">
        <ul className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason) => (
            <li key={reason} className="border-t border-primary/70 pt-5 font-serif text-2xl leading-snug text-primary">
              {reason}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Who We’re Looking For">
        <p className="font-serif text-2xl md:text-3xl leading-snug text-primary">
          Actively licensed or registered contractors with flooring or concrete experience, good customer reviews and a
          record of quality work.
        </p>
      </Section>

      <Section title="How It Will Work">
        <ol>
          {steps.map((step, i) => (
            <li key={step} className="flex items-baseline gap-6 md:gap-10 border-t border-outline-variant/60 py-5">
              <span aria-hidden="true" className="font-serif text-3xl italic text-secondary w-6 shrink-0">{i + 1}</span>
              <span className="font-body text-lg leading-relaxed text-on-surface">{step}</span>
            </li>
          ))}
        </ol>
        <p className="border-t border-outline-variant/60 pt-6 font-body text-sm text-on-surface-variant">
          Steps may change while we finish the program.
        </p>
      </Section>

      <Section title="Installer FAQ">
        <div className="space-y-14">
          {faqGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-label text-xs tracking-[0.2em] uppercase text-secondary mb-3">{group.title}</h3>
              {group.items.map((item) => (
                <details key={item.question} className="group border-b border-outline-variant/60">
                  <summary className="flex items-start justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-serif text-xl leading-snug text-primary">
                    {item.question}
                    <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-on-surface-variant transition-transform duration-200 group-open:rotate-45">add</span>
                  </summary>
                  <div className="pb-7 pr-8 md:pr-12 font-body text-on-surface-variant leading-relaxed">{item.answer}</div>
                </details>
              ))}
            </div>
          ))}
        </div>
      </Section>

      {/* Interest Form */}
      <section id="interest-list" className="scroll-mt-28 mx-6 md:mx-12 my-10 md:my-16 px-6 md:px-12 py-14 md:py-24 bg-surface-container-lowest rounded-lg">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-light text-primary mb-12">Join the Installer Interest List</h2>
          <InterestForm />
        </div>
      </section>

      <Section title="Contact">
        <address className="not-italic font-body text-lg leading-loose text-on-surface">
          {CONTACT.name}
          <br />
          <a href={`mailto:${CONTACT.email}`} className="underline underline-offset-4 decoration-outline-variant hover:decoration-primary">{CONTACT.email}</a>
          <br />
          <a href={CONTACT.phoneHref} className="underline underline-offset-4 decoration-outline-variant hover:decoration-primary">{CONTACT.phone}</a>
        </address>
      </Section>

      <p className="px-6 md:px-12 max-w-7xl mx-auto font-body text-sm leading-relaxed text-on-surface-variant">
        This program is being set up, and details may change. This page is for information only. Joining the list is not
        an application and does not guarantee certification.
      </p>
    </div>
  );
}
