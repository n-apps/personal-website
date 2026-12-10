import { Link } from 'react-router';
import { RiArrowRightUpLine } from '@remixicon/react';
import { SectionAnimate } from '@/components/ui/section-animate';
import { fluidSmall, sectionGap } from '@/lib/typography';
import {
  CaseFigure,
  CaseHeader,
  CaseNavigation,
  CaseSection,
  CaseVideo,
} from '@/components/case-study/case-study-components';
import { ScreenPair } from './ScreenPair';

export function ScoreCounterPage() {
  return (
    <div className='flex flex-col' style={{ gap: sectionGap }}>
      <SectionAnimate delay={0.05}>
        <CaseHeader
          title='Score Counter'
          tagline='An ad-free scorekeeper for game nights'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.07}>
        <CaseSection
          paragraphs={[
            'I taught myself Android in 2016 to replace our paper score sheet. What started as a few numbered rows grew into an app for saving games, tracking players across matches, and starting the next game with the same setup.',
            'I still design, code, release, and support it on my own. It has passed 1M installs and 100K monthly active users (Google Play Console, August 2026) without any paid marketing, and holds a 4.8★ rating on Google Play (December 2026).',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.09}>
        <CaseFigure
          src='/images/score-counter-hero.jpg'
          width={1672}
          height={941}
          alt='A player holding a phone that displays four scores during a tabletop game'
          eager
        />
      </SectionAnimate>

      <SectionAnimate delay={0.11}>
        <CaseSection
          title='A score sheet for game night'
          paragraphs={[
            'The first job was legibility. Over time, I turned the small rows into large, named counters that players could read from across the table.',
            'People found the app through Play search, recommendations, and volunteer translations. Their reviews showed it was also being used for sports and everyday tallies. The iOS version followed in September 2026.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.13}>
        <ScreenPair
          title='the early and current scoreboards'
          width={1015}
          height={2137}
          screens={[
            { name: 'before', alt: 'Early Android scoreboard with five numbered counters in colored rows' },
            { name: 'after', alt: 'Current Android scoreboard with six named players and large scores in a two-column grid' },
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.15}>
        <CaseSection
          title='What players taught me'
          paragraphs={[
            'One reviewer wanted to switch games without renaming every counter. Another wanted to set a game aside and come back to the same scores later. Both needed the app to remember more than the board in front of them.',
            'So in version 10.0 for Android, each game got its own board, rules, and history, and saved player profiles started carrying stats across games. Changing a score is still one tap, with a keypad for larger adjustments.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.17}>
        <ScreenPair
          title='score history and game results'
          width={1015}
          height={2137}
          screens={[
            { name: 'log', alt: 'Score history chart showing how four players’ scores changed during a game' },
            { name: 'chart', alt: 'Finished game showing a results podium, final scores, and a Play again button' },
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.18}>
        <CaseSection
          paragraphs={[
            'Dice, a timer, and a turn-order picker sit next to the board, so they replace a few more things on the table.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.19}>
        <ScreenPair
          title='the dice roller and timer'
          width={1060}
          height={2240}
          screens={[
            { name: 'dice', alt: 'Dice roller showing two six-sided dice with a total of ten' },
            { name: 'timer', alt: 'Game timer counting down with a progress ring and a Pause button' },
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.21}>
        <CaseSection
          title='Pro for regular players'
          paragraphs={[
            'I added Pro on Android as a one-time purchase, for people who play the same games often. Templates reuse the rules and lineup, leaderboards rank saved players across finished games, and scores can be exported as CSV or shared as an image.',
            'The free app still has scoring, saved players, and game history, with up to three games in progress. Pro lifts that limit. Neither tier has ads.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.23}>
        <ScreenPair
          title='the scoring board and Pro upgrade'
          width={1060}
          height={2240}
          screens={[
            { name: 'home', alt: 'Scoreboard with four player cards and progress toward a target of 200 points' },
            { name: 'pro', alt: 'Pro upgrade screen listing templates, rankings, exports, and unlimited games in progress' },
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.24}>
        <CaseSection
          title='Final thoughts'
          paragraphs={[
            'Players keep finding uses I did not plan for, from sports to household tallies.',
          ]}
        />
      </SectionAnimate>

      <SectionAnimate delay={0.25}>
        <CaseVideo
          src='/videos/score-counter-bonus.web.mp4'
          poster='/images/score-counter-bonus-poster.webp'
          width={960}
          height={540}
          label='Real Score Counter reviews and messages describing unexpected counting uses'
        />
      </SectionAnimate>

      <SectionAnimate delay={0.27}>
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

      <SectionAnimate delay={0.29}>
        <CaseNavigation next='/work/design-system/' />
      </SectionAnimate>
    </div>
  );
}
