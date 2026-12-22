import { ResponsiveImage } from '@/components/ui/responsive-image';

const asset = (name: string) => `/images/score-counter/${name}.png`;
const art = 'h-auto outline-none';

/** Close-ups of the app UI, plus an ink podium. Art sits under the text on phones and beside it from `sm`. */
export function ProductShowcase() {
  return (
    <section
      aria-labelledby='features-heading'
      className='sc-showcase w-full text-left'>
      <h2 id='features-heading' className='sc-section-title text-center'>
        Simple by <em className='sc-highlight'>design</em>
      </h2>
      <div className='mt-10 grid grid-cols-1 gap-4 md:mt-16 md:gap-6 lg:grid-cols-2'>
        <article className='sc-score-panel relative w-full min-w-0 aspect-[350/400] overflow-hidden rounded-3xl bg-[#171D1E] text-white sm:aspect-square md:rounded-[32px] lg:row-span-2 lg:aspect-auto'>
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
            sizes="(min-width: 1280px) 590px, (min-width: 1024px) 46vw, 92vw"
            width={1440}
            height={1120}
            loading='lazy'
            decoding='async'
            alt='A scoreboard in jewel tones beside the color palette list and a saved Card night template.'
            className={`${art} absolute bottom-0 left-[1%] w-[98%]`}
          />
        </article>
        <article className='relative w-full min-w-0 overflow-hidden rounded-3xl bg-[#A0F2E5] text-[#171D1E] sm:aspect-[616/294] md:rounded-[32px]'>
          <div className='px-6 pt-7 sm:absolute sm:left-[5.4%] sm:top-[9%] sm:p-0'>
            <h3 className='text-[clamp(24px,2.3vw,32px)] font-extrabold leading-[1.18]'>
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
          <div className='relative mx-auto mb-4 mt-4 w-[90%] sm:absolute sm:right-[2%] sm:top-[8%] sm:m-0 sm:w-[53%] lg:top-[12%] lg:w-[48%] xl:top-[8%] xl:w-[53%]'>
            <div
              aria-hidden='true'
              className='absolute inset-x-[7%] inset-y-[7%] rotate-[8deg] rounded-[24px] bg-[#A3C9FF]'
            />
            <ResponsiveImage
              src={asset('score-progress')}
              sizes="(min-width: 1280px) 330px, (min-width: 1024px) 26vw, (min-width: 640px) 54vw, 88vw"
              width={800}
              height={600}
              loading='lazy'
              decoding='async'
              alt='Score chart with Ariella’s line highlighted as they come from behind to win with 50.'
              className={`${art} relative w-full -rotate-[2deg]`}
            />
          </div>
        </article>
        <article className='relative w-full min-w-0 overflow-hidden rounded-3xl bg-[#FFDBCB] text-[#171D1E] sm:aspect-[616/294] md:rounded-[32px]'>
          <div className='px-6 pt-7 sm:absolute sm:left-[5.4%] sm:top-[9%] sm:p-0'>
            <h3 className='text-[clamp(24px,2.2vw,31px)] font-extrabold leading-[1.2]'>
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
          <div className='mb-3 mt-4 flex justify-center px-2 sm:contents'>
            <ResponsiveImage
              src={asset('score-dice')}
              sizes="(min-width: 1280px) 180px, (min-width: 1024px) 14vw, (min-width: 640px) 28vw, 48vw"
              width={725}
              height={775}
              loading='lazy'
              decoding='async'
              alt='Two dice showing six and five, for a result of 11.'
              className={`${art} w-[48%] -rotate-[4deg] sm:absolute sm:right-[26.5%] sm:top-[20%] sm:w-[29%] lg:right-[24.5%] lg:top-[24%] lg:w-[26%] xl:right-[26.5%] xl:top-[20%] xl:w-[29%]`}
            />
            <ResponsiveImage
              src={asset('score-timer')}
              sizes="(min-width: 1280px) 180px, (min-width: 1024px) 14vw, (min-width: 640px) 28vw, 48vw"
              width={725}
              height={775}
              loading='lazy'
              decoding='async'
              alt='Turn timer running with 24 seconds left.'
              className={`${art} w-[48%] rotate-[4deg] sm:absolute sm:right-[0.5%] sm:top-[14%] sm:w-[29%] lg:top-[18%] lg:w-[26%] xl:top-[14%] xl:w-[29%]`}
            />
          </div>
        </article>
        <article className='relative w-full min-w-0 overflow-hidden rounded-3xl bg-[#A3C9FF] text-[#171D1E] sm:aspect-[1256/483] md:rounded-[32px] lg:col-span-2'>
          <div className='px-6 pt-7 sm:absolute sm:left-[4.5%] sm:top-1/2 sm:-translate-y-1/2 sm:p-0'>
            <h3 className='text-[clamp(27px,4.2vw,54px)] font-extrabold leading-[1.1]'>
              Crown the
              <br />
              <em className='sc-highlight'>winner</em>
            </h3>
            <p className='mt-3 text-[clamp(14px,1.6vw,20px)] leading-[1.45] text-[#1D3A63]'>
              Every game can end on a podium,
              <br />
              ready to share.
            </p>
          </div>
          <ResponsiveImage
            src={asset('score-podium')}
            sizes="(min-width: 1280px) 700px, (min-width: 640px) 55vw, 88vw"
            width={1130}
            height={730}
            loading='lazy'
            decoding='async'
            alt='Ink drawing of three round-eyed characters on a podium. The winner wears a crown.'
            className={`${art} mx-auto mb-4 mt-3 w-[94%] sm:absolute sm:bottom-[3%] sm:right-[2%] sm:m-0 sm:w-[55%]`}
          />
        </article>
      </div>
    </section>
  );
}
