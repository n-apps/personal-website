import { useStaticMarkup } from '@/lib/static-markup';
import { ResponsiveImage } from '@/components/ui/responsive-image';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import {
  RiAppleFill,
  RiDoubleQuotesR,
  RiGooglePlayFill,
  RiPauseMiniFill,
  RiPlayMiniFill,
  RiRestartFill,
} from '@remixicon/react';
import { m, useReducedMotion } from 'motion/react';
import { ColorPanels } from '@paper-design/shaders-react';
import { ProductShowcase } from './product-showcase';
import './score-counter.css';
import { DashedDivider } from '@/components/ui/dashed-divider';
import { SectionAnimate } from '@/components/ui/section-animate';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { useViewportVideo } from '@/components/ui/use-viewport-video';

const stores = [
  {
    label: 'For iPhone & iPad',
    store: 'App Store',
    href: 'https://apps.apple.com/us/app/score-counter-count-anything/id6810694700',
    event: 'score-counter-download-ios',
    Icon: RiAppleFill,
  },
  {
    label: 'For Android',
    store: 'Google Play',
    href: 'https://play.google.com/store/apps/details?id=ua.napps.scorekeeper',
    event: 'score-counter-download-android',
    Icon: RiGooglePlayFill,
  },
];

function StoreButtons() {
  return (
    <>
      {stores.map(({ label, store, href, event, Icon }) => (
        <a
          key={event}
          href={href}
          data-goatcounter-click={event}
          aria-label={`Get Score Counter ${label.replace('For ', 'for ')} on ${store}`}
          className='group inline-flex min-h-14 min-w-[11.5rem] items-center gap-3 rounded-xl bg-[var(--sc-primary)] px-4 text-[var(--sc-on-primary)] shadow-[0_1px_1px_oklch(0_0_0/0.12),0_8px_20px_oklch(0_0_0/0.08)] transition-[opacity,transform,box-shadow] hover:opacity-90 hover:shadow-[0_2px_2px_oklch(0_0_0/0.14),0_12px_24px_oklch(0_0_0/0.12)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground motion-reduce:transition-none motion-reduce:active:scale-100'>
          <Icon size={29} aria-hidden='true' className='shrink-0' />
          <span className='flex flex-col items-start justify-center text-left leading-none'>
            <span className='text-[0.62rem] font-normal opacity-80'>
              {store === 'App Store' ? 'Download on the' : 'Get it on'}
            </span>
            <span className='mt-1 text-[1.22rem] font-medium'>
              {store}
            </span>
          </span>
        </a>
      ))}
    </>
  );
}

// Verbatim reviews from src/data/reviews.json. The source has no author names.
// Keep only these selected quotes in the initial landing-page bundle.
const testimonials = [
  "Great app for game night! I'm very pleased with the power and options. thank you!",
  "Simple, multipurpose, no ads, does what it says on the tin and then some, it's rare to find an app like this.",
  "I'm a pub quiz host and this is my go to! Super simple, not error prone, clean interface...I'm a fan!",
];

export function ScoreCounterDownloadPage() {
  const reduceMotion = useReducedMotion();
  const staticMarkup = useStaticMarkup();
  const { videoRef, isPlaying, togglePlayback, onPlay, onPause } =
    useViewportVideo(reduceMotion === false);
  const [visibleTestimonials, setVisibleTestimonials] = useState(testimonials);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [reviewsError, setReviewsError] = useState(false);
  const [restartCount, setRestartCount] = useState(0);

  const showMoreReviews = async () => {
    if (reviewsLoading) return;
    setRestartCount((count) => count + 1);
    setReviewsLoading(true);
    setReviewsError(false);
    try {
      const { default: reviews } = await import('@/data/reviews.json');
      const candidates = reviews.filter(
        (review) =>
          review.length >= 30 &&
          review.length <= 160 &&
          !visibleTestimonials.includes(review),
      );
      // Pick without replacement so every click shows three different reviews.
      for (let index = 0; index < Math.min(3, candidates.length); index += 1) {
        const swapIndex =
          index + Math.floor(Math.random() * (candidates.length - index));
        [candidates[index], candidates[swapIndex]] = [
          candidates[swapIndex],
          candidates[index],
        ];
      }
      setVisibleTestimonials(candidates.slice(0, 3));

    } catch {
      setReviewsError(true);
    } finally {
      setReviewsLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className='sc-download min-h-screen px-5 sm:px-8'>
      <header className='sc-header mx-auto flex min-h-12 max-w-[1260px] items-center pt-6 sm:pt-8'>
        <span className='sc-wordmark'>Score Counter</span>
      </header>
      <main className='mx-auto flex max-w-[1260px] flex-col items-center pb-8 text-center'>
        <section aria-labelledby='download-heading' className='sc-hero'>
          <SectionAnimate delay={0.05}>
            <h1 id='download-heading'>
              Keep score.
              <br />
              Keep <em className='sc-highlight'>playing.</em>
            </h1>
            <p className='sc-hero-description mx-auto lg:mx-0'>
              A simple, intuitive score counter. With dice, a timer and score
              history built in.
            </p>
            <div className='mt-8 flex flex-wrap justify-center gap-4 lg:mt-14 lg:justify-start lg:gap-6'>
              <StoreButtons />
            </div>
            <ul className='sc-perks' aria-label='Highlights'>
              <li>No ads</li>
              <li>No account needed</li>
              <li>iOS &amp; Android</li>
            </ul>
          </SectionAnimate>
          <SectionAnimate delay={0.15} className='sc-hero-visual'>
            <div className='sc-hero-shader' aria-hidden='true'>
              <ColorPanels
                speed={reduceMotion ? 0 : 1}
                scale={0.84}
                density={1.41}
                angle1={0}
                angle2={0.13}
                length={1}
                edges={false}
                blur={0}
                fadeIn={0.8}
                fadeOut={0.3}
                gradient={0}
                rotation={0}
                offsetX={0}
                offsetY={0}
                frame={103842.85699999995}
                colors={[
                  '#A0F2E5',
                  '#FFB690',
                  '#3AB0A2',
                  '#A3C9FF',
                  '#FFDBCB',
                  '#84D6C9',
                  '#D3E4FF',
                ]}
                colorBack='#00000000'
                style={{ width: '100%', height: '100%' }}
              />
            </div>
            <video
              ref={videoRef}
              width={223}
              height={459}
              poster='/images/score-counter/hero-poster.webp'
              aria-label='Score Counter app preview'
              className='sc-hero-video'
              muted
              loop
              playsInline
              preload='none'
              onPlay={onPlay}
              onPause={onPause}>
              <source src='/videos/score-counter-hero.webm' type='video/webm' />
              <source src='/videos/score-counter-hero.mp4' type='video/mp4' />
              Your browser does not support this video.
            </video>
            <button
              type='button'
              aria-label={isPlaying ? 'Pause app preview' : 'Play app preview'}
              onClick={togglePlayback}
              className='absolute bottom-0 right-0 flex size-11 items-center justify-center rounded-full bg-[var(--sc-ground)] text-[var(--sc-ink)] card-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground'>
              {isPlaying ?
                <RiPauseMiniFill size={22} aria-hidden='true' />
              : <RiPlayMiniFill size={22} aria-hidden='true' />}
            </button>
          </SectionAnimate>
        </section>
        <SectionAnimate inView className='w-full'>
          <section
            aria-labelledby='social-proof-heading'
            className='sc-social-proof w-full'>
            <h2 id='social-proof-heading'>
              Join <strong>1.1M+ players</strong> keeping score with Score Counter
            </h2>
            <p className='sc-rating'>
              <span className='sc-stars' aria-hidden='true'>★★★★★</span>
              <span>
                <a
                  href={stores[1].href}
                  data-goatcounter-click='score-counter-rating-google-play'
                  className='font-semibold text-[var(--sc-ink)] underline underline-offset-4 hover:text-[var(--sc-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground'>
                  Rated 4.9
                </a>{' '}
                on Google Play
              </span>
            </p>
          </section>
        </SectionAnimate>
        <SectionAnimate inView className='w-full'>
          <ProductShowcase />
        </SectionAnimate>
        <SectionAnimate inView className='w-full max-w-xl'>
          <section
            aria-labelledby='story-heading'
            className='my-20 w-full text-left sm:my-28'>
            <h2 id='story-heading' className='sc-story-title'>
              From my game nights
              <br />
              to <em className='sc-highlight'>yours.</em>
            </h2>
            <div className='mt-8 space-y-6 text-lg leading-[1.6] text-[var(--sc-body)] sm:mt-10 sm:text-xl'>
              <p>
                Hi, I’m Roma, a designer from Ukraine who loves board games. I
                built Score Counter in my free time because I wanted a simple, fun
                way to keep track of scores.
              </p>
              <p>
                It started as a small side project. The idea is still the same:
                less time keeping score, more time enjoying the game. No ads or
                pop-ups getting in the way.
              </p>
            </div>
            <div className='sc-founder'>
              <img
                src='/images/score-counter/roma-avatar.webp'
                width={56}
                height={56}
                loading='lazy'
                decoding='async'
                alt='Portrait of Roma'
                className='sc-founder-avatar'
              />
              <p className='text-base leading-snug'>
                <span className='block font-semibold'>Roma</span>
                <span className='text-[var(--sc-muted)]'>
                  Designer and maker of Score Counter
                </span>
              </p>
            </div>
          </section>
        </SectionAnimate>
        <div className='w-full max-w-3xl'>
          <DashedDivider />
        </div>
        <SectionAnimate inView className='w-full'>
          <section
            aria-labelledby='reviews-heading'
            className='sc-reviews-section w-full pb-12 pt-14 sm:pb-16 sm:pt-16'>
            <RiDoubleQuotesR
              aria-hidden='true'
              className='sc-reviews-quote'
            />
            <div className='sc-reviews-intro text-left'>
              <h2
                id='reviews-heading'
                className='sc-reviews-title'>
                Good company
                <br />
                for{' '}
                <span className='italic'>game night.</span>
              </h2>
              <p className='sc-rating mt-4 text-base text-[var(--sc-muted)]'>
                <span className='sc-stars' aria-hidden='true'>★★★★★</span>
                <span>4.9 average on Google Play</span>
              </p>
              <button
                type='button'
                onClick={showMoreReviews}
                aria-disabled={reviewsLoading}
                aria-busy={reviewsLoading}
                data-goatcounter-click='score-counter-more-reviews'
                aria-controls='score-counter-reviews'
                className='sc-reviews-more group mt-6 inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-xl bg-[#FFB690] px-5 py-3 text-base font-medium text-[#341100] transition-colors hover:bg-[#FFDBCB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground aria-disabled:cursor-wait motion-reduce:transition-none'>
                <span>More from users</span>
                <span className='flex size-6 shrink-0 items-center justify-center transition-transform group-hover:rotate-[-12deg] motion-reduce:transition-none motion-reduce:group-hover:rotate-0'>
                  <RiRestartFill
                    key={restartCount}
                    size={22}
                    aria-hidden='true'
                    className={restartCount > 0 ? 'sc-reviews-restart' : undefined}
                  />
                </span>
              </button>
              {reviewsError && (
                <p role='status' className='mt-3 text-sm text-[var(--sc-muted)]'>
                  Couldn’t load more reviews. Try again.
                </p>
              )}
            </div>
            <ResponsiveImage
              sizes='(min-width: 768px) 600px, calc(100vw - 48px)'
              src='/images/score-counter/score-reviews-hero.png'
              alt='Friends gathered around a table for game night'
              width={600}
              height={600}
              loading='lazy'
              className='sc-reviews-cover'
            />
            <div
              id='score-counter-reviews'
              aria-live='polite'
              className='sc-reviews-grid text-left'>
              {visibleTestimonials.map((quote, index) => (
                <m.figure
                  key={quote}
                  initial={reduceMotion || staticMarkup ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    reduceMotion ? { duration: 0 }
                    : {
                        duration: 0.35,
                        delay: index * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }
                  }
                  className='sc-review flex flex-col md:min-h-[216px] rounded-[30px] p-6 sm:p-8'>
                  <blockquote className='flex-1 text-lg leading-[1.35] lg:text-xl'>
                    <p>{quote}</p>
                  </blockquote>
                  <figcaption className='sc-review-source mt-8 text-sm font-medium'>
                    Google Play review
                  </figcaption>
                </m.figure>
              ))}
            </div>
          </section>
        </SectionAnimate>

        <SectionAnimate inView className='w-full'>
          <section
            aria-labelledby='closing-download-heading'
            className='w-full py-12 sm:py-16'>
            <h2 id='closing-download-heading' className='sc-section-title'>
              Ready for your
              <br />
              next <em className='sc-highlight'>game night?</em>
            </h2>
            <div className='mt-7 flex flex-wrap justify-center gap-4'>
              <StoreButtons />
            </div>
          </section>
        </SectionAnimate>

        <div className='w-full pb-12 sm:pb-16'>
          {/* Decorative illustration – aria-hidden, purely visual. Only the visible theme's art loads. */}
          <div
            aria-hidden='true'
            className='sc-footer-illustration pointer-events-none mx-auto mt-10 w-full max-w-[340px] sm:max-w-[1120px]'>
            {(['light', 'dark'] as const).map((theme) => (
              <picture
                key={theme}
                className={theme === 'light' ? 'block dark:hidden' : 'hidden dark:block'}>
                <source
                  media='(max-width: 639px)'
                  srcSet={`/images/score-counter/footer-${theme}-phone.webp`}
                  width={970}
                  height={778}
                />
                <img
                  src={`/images/score-counter/footer-${theme}.webp`}
                  width={2022}
                  height={778}
                  loading='lazy'
                  decoding='async'
                  alt=''
                  className='h-auto w-full outline-none'
                />
              </picture>
            ))}
          </div>
        </div>
      </main>
      <footer className='flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pb-8 text-center text-sm text-[var(--sc-muted)]'>
        <span className='inline-flex items-center gap-1'>
          Made by
          <Link
            to='/'
            data-goatcounter-click='score-counter-footer-portfolio'
            className='inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[var(--sc-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground'>
            Roma
          </Link>
        </span>
        <Link
          to='/score-counter/privacy/'
          data-goatcounter-click='score-counter-footer-privacy'
          className='inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[var(--sc-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground'>
          Privacy Policy
        </Link>
        <ThemeToggle />
      </footer>
    </div>
  );
}
