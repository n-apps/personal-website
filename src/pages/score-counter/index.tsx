import { Link } from 'react-router';
import { RiArrowRightUpLine } from '@remixicon/react';
import { SectionAnimate } from '@/components/ui/section-animate';
import { nbsp } from '@/lib/nbsp';
import {
  fluidBase,
  fluidSmall,
  innerGap,
  sectionGap,
} from '@/lib/typography';
import {
  CaseFacts,
  CaseFigure,
  CaseHero,
  CaseNavigation,
  CaseVideo,
  OutcomeGrid,
  SectionHeading,
} from '@/components/case-study/case-study-components';

const facts = [
  { label: 'Role', value: 'Solo designer & developer' },
  { label: 'Since', value: '2016' },
  { label: 'Platforms', value: 'Android · iOS' },
];

const outcomes = [
  { value: '1M+', label: 'installs' },
  { value: '100K+', label: 'MAU' },
  { value: '$0', label: 'paid marketing' },
  { value: '4.8★', label: 'Google Play rating' },
];

function Body({ children }: { children: React.ReactNode }) {
  return (
    <p
      className='text-pretty text-foreground/80'
      style={{ fontSize: fluidBase, lineHeight: 1.6 }}>
      {children}
    </p>
  );
}

export function ScoreCounterPage() {
  return (
    <div className='flex flex-col' style={{ gap: sectionGap }}>
      <SectionAnimate delay={0.05}>
        <CaseHero
          title='Score Counter'
          lede='I built an ad-free scorekeeper for game nights. It grew into an app for saving games, tracking players across matches, and starting the next game with the same setup.'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.08}>
        <div className='flex flex-col gap-3'>
          <OutcomeGrid items={outcomes} />
          <p className='text-pretty text-xs leading-[1.5] text-muted-foreground'>
            Installs and monthly active users are from Google Play Console, August 2026. The public rating is from December 2026.
          </p>
        </div>
      </SectionAnimate>

      <SectionAnimate delay={0.1}>
        <CaseFigure
          src='/images/score-counter-hero.jpg'
          width={1920}
          height={1080}
          alt='People using Score Counter on a phone during a tabletop game'
          caption='One phone replaces the score sheet at the table.'
          eager
        />
      </SectionAnimate>

      <SectionAnimate delay={0.11}>
        <CaseFacts items={facts} />
      </SectionAnimate>

      <SectionAnimate delay={0.13}>
        <div className='flex flex-col' style={{ gap: innerGap }}>
          <SectionHeading>A score sheet for game night</SectionHeading>
          <Body>
            {nbsp(
              'I taught myself Android in 2016 to replace our paper score sheet. Over time, I turned small rows into large, named counters players could read across the table.',
            )}
          </Body>
          <Body>
            {nbsp(
              'Play search, recommendations, and volunteer translations helped people find it. Reviews showed it worked for sports and everyday tallies too. I released the iOS version in September 2026 and still handle design, code, releases, and support myself.',
            )}
          </Body>
        </div>
      </SectionAnimate>

      <SectionAnimate delay={0.15}>
        <CaseFigure
          src='/images/score-counter-evolution.png'
          width={1920}
          height={1080}
          alt='Score Counter interface in 2018 and 2025, showing the change from small score rows to large named counter cards'
          caption='From compact score rows in 2018 to larger, named counters in 2025.'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.17}>
        <CaseVideo
          src='/videos/score-counter-flow.web.mp4'
          poster='/images/score-counter-flow-poster.webp'
          width={1920}
          height={1080}
          label='Score Counter core interaction from opening the app to changing a score'
          caption='A quick game takes three steps. Open the app, add counters, and tap to score.'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.19}>
        <div className='flex flex-col' style={{ gap: innerGap }}>
          <SectionHeading>Picking up where you left off</SectionHeading>
          <Body>
            {nbsp(
              'One Play reviewer wanted to switch games without renaming every counter. Another wanted to set aside a game and return to the same scores later. Both needed the app to remember more than the board in front of them.',
            )}
          </Body>
          <Body>
            {nbsp(
              'Version 10.0 for Android gave each game its own board, rules, and history. Saved player profiles carry stats across games. A tap still changes the score, and the new keypad handles larger adjustments. Dice, the timer, and a turn-order picker sit alongside the board.',
            )}
          </Body>
        </div>
      </SectionAnimate>

      <SectionAnimate delay={0.21}>
        <div className='flex flex-col' style={{ gap: innerGap }}>
          <SectionHeading>Pro for regular players</SectionHeading>
          <Body>
            {nbsp(
              'I introduced Pro on Android as a one-time purchase. Templates reuse a game’s rules and lineup, leaderboards rank saved players across finished games, and players can export scores as CSVs or share the standings as an image.',
            )}
          </Body>
          <Body>
            {nbsp(
              'The free app includes scoring, saved players, and game history, with up to three games in progress. Pro lifts that limit. Both tiers are ad-free.',
            )}
          </Body>
        </div>
      </SectionAnimate>

      <SectionAnimate delay={0.23}>
        <CaseVideo
          src='/videos/score-counter-bonus.web.mp4'
          poster='/images/score-counter-bonus-poster.webp'
          width={960}
          height={540}
          label='Real Score Counter reviews and messages describing unexpected counting uses'
          caption='Players shared uses beyond game night, from sports to household tallies.'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.25}>
        <div className='flex flex-wrap items-center gap-x-5 gap-y-3'>
          <Link
            to='/work/score-counter/reviews/'
            data-goatcounter-click='testimonials-see-all-reviews'
            className='group inline-flex min-h-11 items-center gap-2 self-start text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground'>
            Read the review wall
            <RiArrowRightUpLine size={16} className='transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5' aria-hidden />
          </Link>
          <Link
            to='/score-counter/'
            data-goatcounter-click='score-counter-get-app'
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex min-h-11 items-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
            style={{ fontSize: fluidSmall, lineHeight: 1 }}>
            Get Score Counter app
            <RiArrowRightUpLine size={16} aria-hidden />
          </Link>
        </div>
      </SectionAnimate>

      <SectionAnimate delay={0.27}>
        <CaseNavigation next='/work/design-system/' />
      </SectionAnimate>
    </div>
  );
}
