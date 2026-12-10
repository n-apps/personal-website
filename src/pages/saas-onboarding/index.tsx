import { SectionAnimate } from '@/components/ui/section-animate';
import { sectionGap } from '@/lib/typography';
import {
  CaseFigure,
  CaseHeader,
  CaseNavigation,
  CaseSection,
  ConfidentialityNote,
} from '@/components/case-study/case-study-components';

export function SaasOnboardingPage() {
  return (
    <div className='flex flex-col' style={{ gap: sectionGap }}>
      <SectionAnimate delay={0.05}>
        <CaseHeader
          title='Self-serve onboarding'
          tagline='From an empty account to the first active eSIM'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.07}>
        <CaseSection
          paragraphs={[
            'Yesim used to create business accounts by hand. In 2025, we moved to self-service signup, so the product now had to guide new admins through setup itself.',
            'I was the only designer on the flow. I owned the UX structure, interaction design, and prototype, and worked with product and engineering through delivery.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.09}>
        <CaseFigure
          src='/images/saas-onboarding-hero.jpg'
          width={1920}
          height={1080}
          alt='Yesim business dashboard with onboarding guidance and account status'
          eager
        />
      </SectionAnimate>

      <SectionAnimate delay={0.1}>
        <ConfidentialityNote />
      </SectionAnimate>

      <SectionAnimate delay={0.12}>
        <CaseSection
          title='The empty dashboard'
          paragraphs={[
            'A new admin could land on a dashboard with no employees, no plan, and nothing explaining what to do first. The account was valid, but it was not useful yet.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.14}>
        <CaseFigure
          src='/images/saas-onboarding-before.png'
          width={1920}
          height={1080}
          alt='The previous Yesim business dashboard with no employees, plans, or guided next action'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.16}>
        <CaseSection
          title='Picking a finish line'
          paragraphs={[
            'My working assumption was that setup should not end at account creation. It ends when an employee has an eSIM plan assigned and can use it. That became the spine of the flow: every step had a reason to exist, and the dashboard could say what was still missing.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.18}>
        <CaseFigure
          src='/images/saas-onboarding-flow.png'
          width={1920}
          height={1080}
          alt='A manual account-creation route handed users to an empty dashboard; the shipped self-serve route connects account creation to the first active eSIM'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.2}>
        <CaseSection
          title='Company details first'
          paragraphs={[
            'Company details come before employees and plans, because the account needs a business behind it. The screen groups the required fields, explains which documents to add, and keeps the next action visible. Admins can skip it and finish later.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.22}>
        <CaseFigure
          src='/images/saas-onboarding-draft.png'
          width={1920}
          height={1080}
          alt='Company information step with business details and document requirements'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.24}>
        <CaseSection
          title='Letting the dashboard finish the job'
          paragraphs={[
            'Onboarding continues on the dashboard as a checklist. It keeps the account identity in view and shows which task gets the admin closer to the first active eSIM.',
            'This makes for a busier dashboard than an empty one. I think that is the right trade until the account has an employee with a plan. After that, normal product data can take over.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.26}>
        <CaseFigure
          src='/images/saas-onboarding-dashboard.png'
          width={1920}
          height={1080}
          alt='Shipped business dashboard with account identity and an onboarding checklist'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.28}>
        <CaseSection
          title='Final thoughts'
          paragraphs={[
            'The flow shipped, but we did not user-test it or run an experiment, so I cannot say whether it moved the funnel.',
            'Next time, I would instrument each step (company details, first employee, first assigned plan) and agree up front on what counts as success. I would watch the share of accounts that reach an assigned eSIM, how long the steps take, and why people stop.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.3}>
        <CaseNavigation next='/work/score-counter/' />
      </SectionAnimate>
    </div>
  );
}
