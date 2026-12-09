import { useId } from 'react';
import { CaseStudyViewer } from '@/components/case-study/case-study-viewer';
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
      <CaseStudyViewer
        label={title}
        captionId={captionId}
        preview={<div className='screen-pair__preview'>{renderImages('lazy')}</div>}>
        <div className='screen-pair__enlarged'>{renderImages('eager')}</div>
      </CaseStudyViewer>
      <figcaption
        id={captionId}
        className='pt-3 text-pretty text-muted-foreground'
        style={{ fontSize: fluidSmall, lineHeight: 1.5 }}>
        {nbsp(caption)}
      </figcaption>
    </figure>
  );
}
