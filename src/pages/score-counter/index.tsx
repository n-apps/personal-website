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
import { ScreenPair } from './ScreenPair';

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
          width={1672}
          height={941}
          alt='A player holding a phone that displays four scores during a tabletop game'
          caption='One phone replaces the score sheet at the table.'
          eager
          bleed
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
        <ScreenPair
          title='the early and current scoreboards'
          caption='The 2018 scoreboard used numbered rows. The current board gives each player a named card.'
          width={1015}
          height={2137}
          screens={[
            { name: 'before', alt: 'Early Android scoreboard with five numbered counters in colored rows' },
            { name: 'after', alt: 'Current Android scoreboard with six named players and large scores in a two-column grid' },
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.17}>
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

      <SectionAnimate delay={0.19}>
        <ScreenPair
          title='score history and game results'
          caption='See how scores changed during a game, then check the final standings.'
          width={1015}
          height={2137}
          screens={[
            { name: 'log', alt: 'Score history chart showing how four players’ scores changed during a game' },
            { name: 'chart', alt: 'Finished game showing a results podium, final scores, and a Play again button' },
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.21}>
        <ScreenPair
          title='the dice roller and timer'
          caption='The dice roller and timer replace two more things at the table.'
          width={1060}
          height={2240}
          screens={[
            { name: 'dice', alt: 'Dice roller showing two six-sided dice with a total of ten' },
            { name: 'timer', alt: 'Game timer counting down with a progress ring and a Pause button' },
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.23}>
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

      <SectionAnimate delay={0.25}>
        <ScreenPair
          title='the scoring board and Pro upgrade'
          caption='The scoring board and the one-time Pro upgrade.'
          width={1060}
          height={2240}
          screens={[
            { name: 'home', alt: 'Scoreboard with four player cards and progress toward a target of 200 points' },
            { name: 'pro', alt: 'Pro upgrade screen listing templates, rankings, exports, and unlimited games in progress' },
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.27}>
        <CaseVideo
          src='/videos/score-counter-bonus.web.mp4'
          poster='/images/score-counter-bonus-poster.webp'
          width={960}
          height={540}
          label='Real Score Counter reviews and messages describing unexpected counting uses'
          caption='Players shared uses beyond game night, from sports to household tallies.'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.29}>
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

      <SectionAnimate delay={0.31}>
        <CaseNavigation next='/work/design-system/' />
      </SectionAnimate>
    </div>
  );
}
