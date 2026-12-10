import { CaseStudyViewer } from '@/components/case-study/case-study-viewer';
import './screen-pair.css';

type Screen = { name: string; alt: string };

type ScreenPairProps = {
  title: string;
  screens: readonly [Screen, Screen];
  width: number;
  height: number;
};

export function ScreenPair({ title, screens, width, height }: ScreenPairProps) {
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
        preview={<div className='screen-pair__preview'>{renderImages('lazy')}</div>}>
        <div className='screen-pair__enlarged'>{renderImages('eager')}</div>
      </CaseStudyViewer>
    </figure>
  );
}
