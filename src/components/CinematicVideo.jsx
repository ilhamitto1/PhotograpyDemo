import { memo, useCallback, useEffect, useRef, useState } from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { useParallax } from "../hooks/useParallax";

const POSTER = "/assets/video-poster.jpg";
const POSTER_FALLBACK = "/assets/foto5.jpeg";
const MP4 = "/assets/video.mp4";
const WEBM = "/assets/video.webm";
const MP4_FALLBACK = "/assets/video1.mp4";

function PlayButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Videonu oynat"
      className="group absolute inset-0 z-30 flex items-center justify-center"
    >
      <span className="absolute inset-0 bg-film-black/40 backdrop-blur-[2px] transition-opacity duration-500 group-hover:bg-film-black/50" />
      <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-cream/30 bg-film-black/60 backdrop-blur-md transition-transform duration-500 group-hover:scale-110 group-active:scale-95 md:h-20 md:w-20">
        <span className="ml-1 h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-cream md:border-y-[12px] md:border-l-[20px]" />
      </span>
      <span className="absolute bottom-8 text-[10px] uppercase tracking-[0.35em] text-cream/70">
        Oynat
      </span>
    </button>
  );
}

const CinematicVideo = memo(function CinematicVideo({
  className = "",
  aspectClass = "aspect-[3/4] md:aspect-[4/5]",
  showCaption = true,
  parallax = true,
  priority = false,
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const parallaxRef = useParallax(parallax, 0.06);

  const [observerRef, isVisible] = useIntersectionObserver({
    rootMargin: priority ? "400px 0px" : "250px 0px",
  });

  const [shouldLoad, setShouldLoad] = useState(priority);
  const [isPlaying, setIsPlaying] = useState(false);
  const [needsPlayButton, setNeedsPlayButton] = useState(false);
  const [posterLoaded, setPosterLoaded] = useState(false);
  const [posterSrc, setPosterSrc] = useState(POSTER);

  const setRefs = useCallback(
    (node) => {
      containerRef.current = node;
      observerRef.current = node;
    },
    [observerRef],
  );

  useEffect(() => {
    if (isVisible) setShouldLoad(true);
  }, [isVisible]);

  const attemptPlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    try {
      await video.play();
      setIsPlaying(true);
      setNeedsPlayButton(false);
    } catch {
      setNeedsPlayButton(true);
      setIsPlaying(false);
    }
  }, []);

  const handleManualPlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    setShouldLoad(true);
    try {
      await video.play();
      setIsPlaying(true);
      setNeedsPlayButton(false);
    } catch {
      setNeedsPlayButton(true);
    }
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;
    const video = videoRef.current;
    if (!video) return;

    const onCanPlay = () => attemptPlay();
    const onPlaying = () => {
      setIsPlaying(true);
      setNeedsPlayButton(false);
    };
    const onPause = () => {
      if (!video.ended) setIsPlaying(false);
    };

    video.addEventListener("canplay", onCanPlay, { once: true });
    video.addEventListener("playing", onPlaying);
    video.addEventListener("pause", onPause);

    if (video.readyState >= 3) attemptPlay();

    return () => {
      video.removeEventListener("canplay", onCanPlay);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("pause", onPause);
    };
  }, [shouldLoad, attemptPlay]);

  useEffect(() => {
    return () => {
      const video = videoRef.current;
      if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
    };
  }, []);

  return (
    <div
      ref={setRefs}
      className={`film-frame relative w-full overflow-hidden bg-film-black ${aspectClass} ${className}`}
      style={{ contain: "layout style paint" }}
    >
      {/* Poster — prevents CLS, shows while video loads */}
      <img
        src={posterSrc}
        alt=""
        aria-hidden="true"
        width={720}
        height={960}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
        onLoad={() => setPosterLoaded(true)}
        onError={() => setPosterSrc(POSTER_FALLBACK)}
        className={`absolute inset-0 z-10 h-full w-full object-contain object-center transition-opacity duration-700 ${
          isPlaying ? "pointer-events-none opacity-0" : "opacity-100"
        } ${posterLoaded ? "" : "animate-pulse bg-film-charcoal"}`}
      />

      {/* Parallax GPU layer — video never re-renders on scroll */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 will-change-transform"
        style={{
          transform: "translate3d(0,0,0)",
          backfaceVisibility: "hidden",
        }}
      >
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          autoPlay
          preload={shouldLoad ? "auto" : "metadata"}
          poster={posterSrc}
          disablePictureInPicture
          disableRemotePlayback
          controls={false}
          controlsList="nodownload noplaybackrate noremoteplayback"
          className="absolute inset-0 h-full w-full object-contain object-center opacity-0 transition-opacity duration-700 [transform:translateZ(0)] data-[playing=true]:opacity-100"
          data-playing={isPlaying}
          style={{ WebkitPlaysinline: "true" }}
          {...{
            "webkit-playsinline": "true",
            "x-webkit-airplay": "deny",
            "x5-playsinline": "true",
            "x5-video-player-type": "h5",
            "x5-video-player-fullscreen": "false",
          }}
        >
          {shouldLoad && (
            <>
              <source src={WEBM} type="video/webm" />
              <source src={MP4} type="video/mp4; codecs=avc1.42E01E,mp4a.40.2" />
              <source src={MP4_FALLBACK} type="video/mp4" />
            </>
          )}
        </video>
      </div>

      {/* Cinematic overlays */}
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{ background: "rgba(0,0,0,0.25)" }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-film-black/70 via-transparent to-film-black/30" />

      {showCaption && (
        <div className="absolute bottom-0 left-0 right-0 z-[25] p-6 md:p-8">
          <div className="inline-block rounded-sm bg-film-black/30 px-4 py-3 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-[0.3em] text-cream/60">
              Cinematic Preview
            </p>
            <p className="font-serif mt-1 text-lg italic text-cream/95 md:text-xl">
              Anlar kadr-kadr yaşanır
            </p>
          </div>
        </div>
      )}

      <div
        className="pointer-events-none absolute left-4 top-4 z-[25] flex gap-1"
        aria-hidden="true"
      >
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="h-2 w-2 rounded-full border border-cream/30"
          />
        ))}
      </div>

      {needsPlayButton && !isPlaying && (
        <PlayButton onClick={handleManualPlay} />
      )}
    </div>
  );
});

export default CinematicVideo;
