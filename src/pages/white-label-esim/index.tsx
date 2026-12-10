import { Link } from 'react-router';
import { RiArrowRightUpLine } from '@remixicon/react';
import { SectionAnimate } from '@/components/ui/section-animate';
import { GlowEffect } from '@/components/motion-primitives/glow-effect';
import { navigateWithTransition } from '@/lib/page-transition';
import { sectionGap } from '@/lib/typography';
import {
  CaseFigure,
  CaseHeader,
  CaseNavigation,
  CaseSection,
  ConfidentialityNote,
} from '@/components/case-study/case-study-components';
import { ContrastFigure } from './contrast-figure';

const demoPath = '/work/white-label-esim/demo/customize/';

function DemoButton() {
  return (
    <div className='relative isolate transition-transform duration-200 hover:-translate-y-0.5'>
      <GlowEffect
        colors={['#FF5733', '#33FF57', '#3357FF', '#F1C40F']}
        mode='colorShift'
        blur='strong'
        duration={3}
        scale={1.06}
        className='translate-y-1.5 opacity-50'
      />
      <Link
        to={demoPath}
        onClick={(event) => {
          // Keep new-tab and other modified clicks native; plain clicks fade through the overlay.
          if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          navigateWithTransition(demoPath);
        }}
        data-goatcounter-click='white-label-live-prototype'
        className='group relative z-10 flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl bg-foreground p-5 text-left text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-6'>
        <span>
          <span className='block text-xs font-medium uppercase tracking-wide text-background/65'>Working artifact</span>
          <span className='mt-1 block text-pretty text-lg leading-tight'>Open the live configurator</span>
        </span>
        <RiArrowRightUpLine className='shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5' aria-hidden />
      </Link>
    </div>
  );
}

export function WhiteLabelEsimPage() {
  return (
    <div className='flex flex-col' style={{ gap: sectionGap }}>
      <SectionAnimate delay={0.05}>
        <CaseHeader
          title='White-label eSIM'
          tagline='A working concept in about two days'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.07}>
        <CaseSection
          paragraphs={[
            'Yesim wanted to offer its eSIM experience to B2B clients under their own brand. The PRD listed the inputs (logos, banners, brand colors, and optional contact details) but did not say how they would change what the customer sees.',
            'I had about two working days. There was no Figma stage: I designed the concept straight in code with Next.js and Tailwind, working with a PM and engineering. The goal was not production-ready UI. It was something the team could try, argue about, and show to existing B2B clients.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.09}>
        <CaseFigure
          src='/images/white-label-esim-hero.png'
          width={1920}
          height={1080}
          alt='Partner configuration fields feed product rules and update a branded eSIM preview'
          eager
        />
      </SectionAnimate>

      <SectionAnimate delay={0.1}>
        <ConfidentialityNote />
      </SectionAnimate>

      <SectionAnimate delay={0.12}>
        <CaseSection
          title='Why I designed it in code'
          paragraphs={[
            'A static screen shows the intended look. Real input exposes contrast, cropping, empty content, and layout problems. In code, the form, the rules, and a responsive preview could run together.',
            'The PM and stakeholders reviewed it with real brand inputs. A color that worked in one part of the preview could lose contrast somewhere else, and we found that out while there was still time to change the model.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.14}>
        <CaseFigure
          src='/images/white-label-esim-problem.png'
          width={1920}
          height={1080}
          alt='Concept illustration comparing a controlled screen with failures that appear under real partner input'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.16}>
        <CaseSection
          title='Contrast became product logic'
          paragraphs={[
            'Instead of hand-designing exceptions, the preview compares black and white text against the brand color and picks whichever has the higher contrast ratio. A fixed light-or-dark cut-off gets colors near the middle wrong.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.18}>
        <ContrastFigure />
      </SectionAnimate>

      <SectionAnimate delay={0.19}>
        <DemoButton />
      </SectionAnimate>

      <SectionAnimate delay={0.2}>
        <CaseSection
          title='What happens when input is missing'
          paragraphs={[
            'Contact links, promotions, and partner branding only appear when their settings are on and valid. Remove an input and the whole region goes away, so reviewers see the resulting layout instead of imagining it from annotations.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.22}>
        <CaseFigure
          src='/images/white-label-esim-logic.png'
          width={1920}
          height={1080}
          alt='Configuration inputs passing through conditional rules into visible or hidden preview regions'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.24}>
        <CaseSection
          title='Protecting unfinished work'
          paragraphs={[
            'The concept validates links, emails, colors, and required brand fields before saving. Uploads surface cropping and file-shape problems, and leaving with unsaved changes triggers a warning.',
            'I also built loading skeletons and separate mobile and desktop previews. These are the states most likely to be missing from a static handoff and rediscovered during development.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.26}>
        <CaseSection
          title='Final thoughts'
          paragraphs={[
            'Engineering did not ship my code. They rebuilt the experience in the production codebase, using the concept as the reference for how it should behave. After launch, no contrast issues came up in design QA, though I did not track that formally.',
            'I would pick the same tool again. One polished screen hides too much in a system with this many branches. A small working model made the open questions hard to ignore.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.28}>
        <CaseNavigation next='/work/saas-onboarding/' />
      </SectionAnimate>
    </div>
  );
}
