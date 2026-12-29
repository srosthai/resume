import { useEffect, useRef, useState } from 'react';

let lanyardPromise;

const loadLanyard = () => {
  if (!lanyardPromise) {
    lanyardPromise = import('./reactbits/Lanyard').then((module) => module.default);
    // Do not cache a failed import, so a later attempt can succeed.
    lanyardPromise.catch(() => {
      lanyardPromise = undefined;
    });
  }
  return lanyardPromise;
};

export default function ProfileLanyard() {
  const dialogRef = useRef(null);
  const [compact, setCompact] = useState(false);
  const [Lanyard, setLanyard] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 900px)');
    const sync = () => setCompact(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    let alive = true;
    const stopWaiting = () => {
      window.removeEventListener('online', retry);
      document.removeEventListener('visibilitychange', retry);
    };
    const load = () => {
      loadLanyard().then(
        (component) => {
          if (alive) setLanyard(() => component);
        },
        () => {
          // Keep the static card and retry on reconnect or when the tab is shown again.
          if (!alive) return;
          window.addEventListener('online', retry);
          document.addEventListener('visibilitychange', retry);
        }
      );
    };
    const retry = () => {
      if (document.hidden) return;
      stopWaiting();
      load();
    };
    load();
    return () => {
      alive = false;
      stopWaiting();
    };
  }, []);

  const openPortrait = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  };

  const closePortrait = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  };

  return (
    <>
      <p className="sr-only">
        Sros Thai, Full Stack Developer. Profile badge. Use View portrait to open the full photo.
      </p>

      <div className="lanyard-wrap">
        {(!Lanyard || !ready) && (
          <button type="button" className="lanyard-static" onClick={openPortrait} aria-label="View portrait of Sros Thai">
            <span className="lanyard-static__strap" aria-hidden="true" />
            <span className="lanyard-static__clip" aria-hidden="true" />
            <img
              src="/card-front.webp"
              alt="Sros Thai, Full Stack Developer"
              width="1024"
              height="1440"
            />
          </button>
        )}

        {Lanyard ? (
          <Lanyard
            frontImage="/card-front.webp"
            backImage="/card-back.webp"
            imageFit="cover"
            cardColor="#fbfbfb"
            orientation="portrait"
            finish="matte"
            cornerRadius={0.3}
            size={compact ? 0.64 : 0.55}
            anchor={compact ? 'center' : 'right'}
            strapLength={0.52}
            strapColor="#111111"
            strapWidth={0.65}
            metal="graphite"
            gravity={1}
            damping={0.8}
            elasticity={0.3}
            breeze={0}
            interactive
            intro={false}
            className="hero-lanyard"
            // Hidden until painted, so the static card stays visible and clickable underneath.
            style={ready ? undefined : { visibility: 'hidden' }}
            onReady={() => setReady(true)}
          />
        ) : null}
      </div>

      <button type="button" className="portrait-view" onClick={openPortrait}>
        View portrait
      </button>

      <dialog
        ref={dialogRef}
        className="portrait-dialog"
        aria-label="Portrait of Sros Thai"
        onClick={(event) => {
          if (event.target === event.currentTarget) closePortrait();
        }}
      >
        <button
          type="button"
          className="portrait-dialog__close"
          onClick={closePortrait}
          aria-label="Close portrait"
        >
          <span aria-hidden="true">×</span>
        </button>
        <img src="/portrait-full.webp" alt="Portrait of Sros Thai" width="1200" height="1200" />
      </dialog>
    </>
  );
}
