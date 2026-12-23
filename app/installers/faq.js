import Link from 'next/link';

const linkClass = 'underline underline-offset-4 hover:text-primary';

// Separate from the homeowner FAQ on /inquiries. Please don't copy answers between the two.
export const faqGroups = [
  {
    title: 'About the program',
    items: [
      {
        question: 'Is the certified installer program open now?',
        answer: 'Not yet. We’re setting it up now. Join the interest list and we’ll contact you when there’s news.',
      },
      {
        question: 'Who can become a certified installer?',
        answer: (
          <>
            <p>We’re still finalizing the requirements. We expect to look for contractors who:</p>
            <ul className="list-disc pl-5 mt-3 space-y-2">
              <li>hold an active contractor license or registration where their state requires one</li>
              <li>carry the bond and insurance their state requires</li>
              <li>have flooring or concrete experience</li>
              <li>have good customer reviews and a record of quality work</li>
            </ul>
          </>
        ),
      },
      {
        question: 'What are the steps to get certified?',
        answer:
          'We expect the steps to be: join the interest list, a review of your company, a written agreement, hands-on training, and approval of your work by Levelstone.',
      },
      {
        question: 'What would I get as a certified installer?',
        answer: 'Training on the Levelstone system. We’ll share the full details when the program opens.',
      },
      {
        question: 'How much does it cost?',
        answer:
          'The terms aren’t final. We’ll give you all costs and terms in writing before you decide anything. Joining the interest list is free.',
      },
      {
        question: 'Would I work for Levelstone?',
        answer:
          'No. We expect certified installers to be independent contractors who keep their own company and their own customers.',
      },
      {
        question: 'Which areas are you looking for?',
        answer:
          'We’d like to hear from contractors in any U.S. state or in Canada. Where we start first hasn’t been decided.',
      },
    ],
  },
  {
    title: 'Training',
    items: [
      {
        question: 'What is the training like?',
        answer:
          'Hands-on, taught by Levelstone. It may take place on a live job or at our training location in the Seattle area.',
      },
      {
        question: 'I already install concrete or epoxy. Do I still need training?',
        answer: 'Yes, we expect every certified company to complete Levelstone training.',
      },
      {
        question: 'Is the certification for me or my company?',
        answer: 'We expect to certify the company.',
      },
      {
        question: 'When will training start?',
        answer: 'We don’t have a date yet. People on the interest list will hear first.',
      },
    ],
  },
  {
    title: 'The floor and the work',
    items: [
      {
        question: 'What is Levelstone?',
        answer:
          'A poured overlay for homes and businesses that gives a seamless, natural stone look. It averages 1/4 to 3/8 inch thick. It is patent pending.',
      },
      {
        question: 'What can it go over?',
        answer:
          'Concrete, wood and tile that is firmly bonded. It can’t go over VCT or linoleum. Every floor needs to be checked first.',
      },
      {
        question: 'How long does a typical job take?',
        answer: 'About 4 days. Temperature, site conditions and more complex patterns can add time.',
      },
      {
        question: 'What tools will I need?',
        answer:
          'Common floor prep and mixing equipment, such as a mixer, grinder and vacuum. We’ll share the full list with contractors who move forward.',
      },
      {
        question: 'Where do I get the materials?',
        answer: 'We’re still setting up how materials will be ordered. We’ll share details when the program opens.',
      },
      {
        question: 'Can I see a finished floor?',
        answer: (
          <>
            Yes. See the <Link href="/gallery" className={linkClass}>Gallery</Link> on this site, or visit us at World
            of Concrete in Las Vegas, January 19 to 21, 2027.
          </>
        ),
      },
    ],
  },
  {
    title: 'Joining the list',
    items: [
      {
        question: 'How do I join?',
        answer: (
          <>
            Fill out <a href="#interest-list" className={linkClass}>the form on this page</a>.
          </>
        ),
      },
      {
        question: 'What happens after I fill out the form?',
        answer: 'You’ll see a confirmation message. We’ll contact you when we have news about the program.',
      },
      {
        question: 'Does joining mean I’m certified or approved?',
        answer:
          'No. It only tells us you’re interested. It isn’t an application and doesn’t guarantee certification. Please don’t advertise as a Levelstone installer unless we’ve certified you in writing.',
      },
    ],
  },
];
