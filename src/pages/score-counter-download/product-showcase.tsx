import { ResponsiveImage } from '@/components/ui/responsive-image';
import { RiDice5Fill, RiLineChartLine } from '@remixicon/react';

const asset = (name: string) => `/images/score-counter/${name}.png`;
const phone = 'absolute h-auto outline-none';

/** Real product assets and proportions from the Paper canvas. */
export function ProductShowcase() {
  return (
    <section
      aria-labelledby='features-heading'
      className='sc-showcase w-full text-left'>
      <h2 id='features-heading' className='sc-section-title text-center'>
        Simple by <em className='sc-highlight'>design</em>
      </h2>
      <div className='mt-10 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-2 md:gap-6'>
        <article className='sc-score-panel relative w-full min-w-0 min-h-[320px] aspect-square overflow-hidden rounded-3xl bg-[#171D1E] text-white md:row-span-2 md:aspect-auto md:rounded-[32px]'>
          <div className='absolute inset-x-[6%] top-[6%]'>
            <h3 className='text-[clamp(27px,3vw,39px)] font-extrabold leading-[1.2]'>
              Score your{' '}
              <em className='sc-highlight sc-highlight-yellow'>way</em>
            </h3>
            <p className='mt-2 text-[clamp(14px,1.4vw,18px)] text-[#BFC8CA]'>
              Custom colours and saved game templates for any game you play.
            </p>
          </div>
          <ResponsiveImage
            src={asset('score-value')}
            sizes="(min-width: 1280px) 540px, (min-width: 768px) 44vw, 90vw"
            width={1500}
            height={1200}
            loading='lazy'
            decoding='async'
            alt='Score Counter in light and dark themes beside a crossed-out paper score sheet.'
            className={`${phone} bottom-0 left-[2.5%] w-[95%] md:left-[5%] md:w-[90%]`}
          />
        </article>
        <article className='relative w-full min-w-0 min-h-[180px] aspect-[350/202] rounded-3xl bg-[#A0F2E5] text-[#171D1E] md:aspect-[616/294] md:rounded-[32px]'>
          <div className='absolute left-[5.4%] top-[9%]'>
            <h3 className='text-[clamp(21px,2.3vw,32px)] font-extrabold leading-[1.18]'>
              See score
              <br />
              progress
            </h3>
            <p className='mt-3 text-[clamp(14px,1.25vw,17px)] leading-[1.45] text-[#004F47]'>
              A graph of every round shows
              <br />
              who’s pulling ahead, and when.
            </p>
          </div>
          <div
            aria-hidden='true'
            className='absolute right-[7%] top-[13%] h-[70%] w-[32%] rotate-[14deg] rounded-[24px] bg-[#A3C9FF]'
          />
          <ResponsiveImage
            src={asset('score-progress')}
            sizes="(min-width: 1280px) 130px, (min-width: 768px) 11vw, 22vw"
            width={1008}
            height={2130}
            loading='lazy'
            decoding='async'
            alt='Score history graph showing how the lead changes each turn.'
            className={`${phone} right-[13%] top-[10%] w-[22%] rotate-[8deg] md:top-[-6%]`}
          />
          <RiLineChartLine
            aria-hidden='true'
            className='absolute bottom-[12%] right-[41%] size-9 rounded-full bg-[#00675D] p-1.5 text-white shadow-[0_1px_2px_oklch(0_0_0/0.12),0_4px_12px_oklch(0_0_0/0.08)] lg:size-16 lg:p-3'
          />
        </article>
        <article className='sc-tools-panel relative w-full min-w-0 min-h-[190px] aspect-[350/202] overflow-hidden rounded-3xl bg-[#FFDBCB] text-[#171D1E] md:aspect-[616/294] md:rounded-[32px]'>
          <div className='absolute left-[5.4%] top-[9%]'>
            <h3 className='text-[clamp(20px,2.2vw,31px)] font-extrabold leading-[1.2]'>
              Dice built in.
              <br />
              Timer built in.
            </h3>
            <p className='mt-3 text-[clamp(14px,1.25vw,17px)] leading-[1.45] text-[#703715]'>
              Roll dice and time turns without
              <br />
              switching apps mid-game.
            </p>
          </div>
          <ResponsiveImage
            src={asset('score-dice')}
            sizes="(min-width: 1280px) 130px, (min-width: 768px) 11vw, 16.5vw"
            width={1008}
            height={2130}
            loading='lazy'
            decoding='async'
            alt='Built-in dice roller showing a roll of twenty.'
            className={`${phone} bottom-[9%] right-[26%] w-[16.5%] -rotate-[10deg]`}
          />
          <ResponsiveImage
            src={asset('score-timer')}
            sizes="(min-width: 1280px) 130px, (min-width: 768px) 11vw, 19vw"
            width={1008}
            height={2130}
            loading='lazy'
            decoding='async'
            alt='Game timer with a circular countdown and pause control.'
            className={`${phone} bottom-[9%] right-[4%] w-[19%] rotate-[6deg]`}
          />
          <RiDice5Fill
            aria-hidden='true'
            className='absolute bottom-[12%] left-[6%] size-9 -rotate-[10deg] rounded-lg bg-white p-1.5 text-[#8D4E2A] shadow-[0_1px_2px_oklch(0_0_0/0.12),0_4px_12px_oklch(0_0_0/0.08)] lg:size-12 lg:rounded-xl lg:p-2'
          />
        </article>
      </div>
    </section>
  );
}
