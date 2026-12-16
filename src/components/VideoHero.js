import { useEffect, useRef, useState } from 'react';
import { dailyClip, HERO_CLIPS } from '../lib/heroClips';

function ClipPlayer({ media }) {
  const player = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  function togglePlayback() {
    const video = player.current;
    if (video.paused) video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  if (failed) return null;
  return (
    <>
      <video
        ref={player}
        className="race-hero-media"
        aria-hidden="true"
        muted
        playsInline
        loop
        autoPlay
        preload="metadata"
        poster={media + '.webp'}
        src={media + '.mp4'}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={playing ? 'Pause background video' : 'Play background video'}
        className="absolute z-20 bottom-5 right-6 w-11 h-11 grid place-items-center rounded-full bg-ink/70 border border-white/40 hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={playing ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M6 3v18l15-9Z'} />
        </svg>
      </button>
    </>
  );
}

export default function VideoHero() {
  const [clip, setClip] = useState(HERO_CLIPS[0]);
  const [canAnimate, setCanAnimate] = useState(false);

  useEffect(() => {
    const override = new URLSearchParams(window.location.search).get('hero');
    setClip(dailyClip(new Date(), override));

    // Do not mount a video or issue a media request on constrained devices.
    const motion = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    const connection = navigator.connection;
    const update = () => setCanAnimate(motion.matches && !connection?.saveData);
    update();
    motion.addEventListener('change', update);
    connection?.addEventListener?.('change', update);
    return () => {
      motion.removeEventListener('change', update);
      connection?.removeEventListener?.('change', update);
    };
  }, []);

  const media = '/media/crdc/v1/' + clip.id;
  return (
    <>
      <img
        src={media + '.webp'}
        alt={clip.alt}
        fetchpriority="high"
        loading="eager"
        decoding="async"
        className="race-hero-media"
      />
      {canAnimate && <ClipPlayer key={clip.id} media={media} />}
    </>
  );
}
