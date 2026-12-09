import { useId, useRef, useState } from 'react';
import { RiCloseLine, RiFullscreenLine } from '@remixicon/react';
import { nbsp } from '@/lib/nbsp';
import { fluidSmall } from '@/lib/typography';
import './screen-pair.css';

type Screen = { name: string; alt: string };

type ScreenPairProps = {
  title: string;
  caption: string;
  screens: readonly [Screen, Screen];
  width: number;
  height: number;
};

export function ScreenPair({ title, caption, screens, width, height }: ScreenPairProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [hasOpened, setHasOpened] = useState(false);
  const dialogId = useId();
  const captionId = useId();
  const renderImages = (loading: 'lazy' | 'eager') => screens.map(({ name, alt }) => (
    <img
      key={name}
      src={`/images/score-counter/case-study/${name}.webp`}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding='async'
      draggable={false}
    />
  ));

  return (
    <figure>
      <button
        type='button'
        className='screen-pair__preview focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring'
        aria-label={`View ${title} full screen`}
        aria-describedby={captionId}
        aria-haspopup='dialog'
        aria-controls={dialogId}
        onClick={event => {
          // Pointer activation does not focus buttons in every browser.
          event.currentTarget.focus({ preventScroll: true });
          setHasOpened(true);
          dialog.current?.showModal();
        }}>
        {renderImages('lazy')}
        <span className='screen-pair__expand' aria-hidden='true'>
          <RiFullscreenLine size={16} />
        </span>
      </button>
      <figcaption
        id={captionId}
        className='pt-3 text-pretty text-muted-foreground'
        style={{ fontSize: fluidSmall, lineHeight: 1.5 }}>
        {nbsp(caption)}
      </figcaption>
      <dialog
        id={dialogId}
        ref={dialog}
        className='screen-pair__dialog'
        aria-label={title}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}>
        <button
          type='button'
          className='screen-pair__close focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
          aria-label='Close full-screen view'
          onClick={() => dialog.current?.close()}>
          <RiCloseLine size={22} aria-hidden='true' />
        </button>
        <div className='screen-pair__enlarged'>{hasOpened && renderImages('eager')}</div>
      </dialog>
    </figure>
  );
}
