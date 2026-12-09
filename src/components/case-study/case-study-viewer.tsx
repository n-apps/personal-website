import { useId, useRef, useState, type ReactNode } from 'react';
import { RiCloseLine, RiFullscreenLine } from '@remixicon/react';
import './case-study-viewer.css';

type CaseStudyViewerProps = {
  label: string;
  captionId: string;
  preview: ReactNode;
  children: ReactNode;
};

export function CaseStudyViewer({ label, captionId, preview, children }: CaseStudyViewerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogId = useId();
  const [hasOpened, setHasOpened] = useState(false);

  return (
    <div className='relative rounded-xl'>
      {preview}
      <button
        type='button'
        className='case-study-viewer__trigger focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring'
        aria-label={`View full screen. ${label}`}
        aria-describedby={captionId}
        aria-haspopup='dialog'
        aria-controls={dialogId}
        onClick={event => {
          // Pointer activation does not focus buttons in every browser.
          event.currentTarget.focus({ preventScroll: true });
          setHasOpened(true);
          dialog.current?.showModal();
        }}>
        <span className='case-study-viewer__expand' aria-hidden='true'>
          <RiFullscreenLine size={16} />
        </span>
      </button>
      <dialog
        id={dialogId}
        ref={dialog}
        className='case-study-viewer__dialog'
        aria-label={label}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}>
        <button
          type='button'
          className='case-study-viewer__close focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
          aria-label='Close full-screen view'
          onClick={() => dialog.current?.close()}>
          <RiCloseLine size={22} aria-hidden='true' />
        </button>
        {hasOpened && children}
      </dialog>
    </div>
  );
}
