import { SectionAnimate } from '@/components/ui/section-animate';
import { nbsp } from '@/lib/nbsp';
import { sectionGap } from '@/lib/typography';
import {
  CaseFigure,
  CaseHeader,
  CaseNavigation,
  CaseSection,
  ConfidentialityNote,
} from '@/components/case-study/case-study-components';

export function DesignSystemPage() {
  return (
    <div className='flex flex-col' style={{ gap: sectionGap }}>
      <SectionAnimate delay={0.05}>
        <CaseHeader
          title='Yesim design system'
          tagline='One foundation for three B2B products'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.07}>
        <CaseSection
          paragraphs={[
            'Yesim is an eSIM platform. Its three B2B products shared workflows and engineering foundations, but their interfaces had grown independently. Similar tables, fields, filters, and statuses were built in different ways, so one small change could start the same design discussion three times.',
            'As the product designer, I set out to replace the three drifting libraries with one, between September and December 2025. I owned the Figma architecture, and engineers implemented the components in the products.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.09}>
        <CaseFigure
          src='/images/design-system-hero.png'
          width={1920}
          height={1080}
          alt='Shared values and semantic tokens feed one component library, which supports three product themes'
          eager
        />
      </SectionAnimate>

      <SectionAnimate delay={0.1}>
        <ConfidentialityNote />
      </SectionAnimate>

      <SectionAnimate delay={0.12}>
        <CaseSection
          title='Finding the repeats'
          paragraphs={[
            'I started by auditing the three products and grouping the patterns they had in common. It showed where we were paying for the same decision more than once. Tables, forms, and feedback states came up the most, so they became the first things to migrate.',
            'The products needed the same component structure, but not the same look. I kept each identity in semantic tokens, where it could change without duplicating the library.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.14}>
        <CaseFigure
          src='/images/design-system-before-after.png'
          width={1920}
          height={1080}
          alt='Audit of recurring interface patterns across three Yesim B2B products'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.16}>
        <CaseSection
          title='Naming tokens by purpose'
          paragraphs={[
            'Raw color values were too brittle, and names like blue-500 still described appearance. A name like color-action-primary describes the job a value does. Each product could point it to a different color while the component stayed the same.',
            'The extra layer meant more naming work up front. It was worth it, because a brand change no longer meant forking a component.',
            <>{nbsp('Engineering pushed back on my first names for interactive states, which described them from a design point of view. The code used CSS terms like')}{' '}<code>:hover</code> {nbsp('and')} <code>:focus-visible</code>{nbsp(', so I renamed the Figma variants to match. Both teams got one vocabulary, and it became a rule: use the code term when it makes the mapping from design clearer.')}</>,
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.18}>
        <CaseFigure
          src='/images/design-system-semantics.png'
          width={1920}
          height={1080}
          alt='Token architecture mapping values to primitives and semantic product roles'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.2}>
        <CaseSection
          title='Same anatomy, different themes'
          paragraphs={[
            'Buttons, fields, tables, and feedback states each got one definition. The theme only changed what belonged to the product: color, type, radius, and density. Every product kept its own surface without keeping its own components.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.22}>
        <CaseFigure
          src='/images/design-system-sub-brands.png'
          width={1920}
          height={1080}
          alt='The same design-system components rendered across three Yesim product themes'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.24}>
        <CaseSection
          title='Shipping without a rewrite'
          paragraphs={[
            'A full rewrite would have delayed features and made the library feel like an outside program. Instead, teams moved over as related product work went through delivery, one product at a time. As patterns proved useful in real work, I added them and adjusted the structure with engineering.',
            'Each component came with its anatomy, states, usage guidance, accessibility notes, and specs for implementation. Design and engineering had one place to settle a rule before it showed up in three products.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.26}>
        <CaseFigure
          src='/images/design-system-specs.png'
          width={1920}
          height={1080}
          alt='Design-system component specification with anatomy, variants, states, and implementation notes'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.28}>
        <CaseSection
          title='Final thoughts'
          paragraphs={[
            'The library grew to 48 components and more than 140 tokens across three themes. For comparable work, preparing screens in Figma took about a quarter of the time it used to, and we saw around 30% fewer recurring style issues in design QA. I did not run a formal experiment, so treat both numbers as estimates.',
            'What I learned is that adoption is mostly an operations problem. Teams used the system when it helped them finish the work in front of them. Naming, documentation, and migration order mattered as much as the components.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.3}>
        <CaseNavigation next='/work/white-label-esim/' />
      </SectionAnimate>
    </div>
  );
}
