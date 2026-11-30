/**
 * Motion primitives
 * - <Reveal>: fade/slide/unveil content as it enters the viewport.
 * - <ParallaxImage>: image that drifts slower than the page (depth effect).
 * - <HeroSlideshow>: slow cross-fading background photos with a gentle Ken Burns zoom.
 * - <PipeRun>: a copper "pipe" that fills with water as you scroll through a section.
 *
 * Everything respects prefers-reduced-motion and is SSR-safe (no layout shift,
 * content is server-rendered and simply animated in on the client).
 */
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

/* ------------------------------ shared helpers ----------------------------- */

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

type FrameCallback = () => void;
const frameSubscribers = new Set<FrameCallback>();
let frameQueued = false;
let listening = false;

function runSubscribers() {
  frameQueued = false;
  frameSubscribers.forEach((cb) => cb());
}

function requestFrame() {
  if (!frameQueued) {
    frameQueued = true;
    requestAnimationFrame(runSubscribers);
  }
}

/** One passive scroll/resize listener + rAF loop shared by every parallax element. */
function subscribeToScroll(cb: FrameCallback) {
  frameSubscribers.add(cb);
  if (!listening) {
    listening = true;
    window.addEventListener("scroll", requestFrame, { passive: true });
    window.addEventListener("resize", requestFrame, { passive: true });
  }
  requestFrame();
  return () => {
    frameSubscribers.delete(cb);
    if (frameSubscribers.size === 0 && listening) {
      listening = false;
      window.removeEventListener("scroll", requestFrame);
      window.removeEventListener("resize", requestFrame);
    }
  };
}

/* ---------------------------------- Reveal --------------------------------- */

type RevealVariant = "up" | "left" | "right" | "scale" | "unveil";

export function Reveal({
  children,
  as: Tag = "div",
  variant = "up",
  delay = 0,
  className,
  style,
}: {
  children: ReactNode;
  as?: ElementType;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      className={className}
      style={{ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------ ParallaxImage ------------------------------ */

/**
 * Renders an image inside a clipped frame and translates it on scroll.
 * `strength` is the share of the frame height the image may travel (0.1–0.35 feels natural).
 */
export function ParallaxImage({
  src,
  alt,
  strength = 0.18,
  className,
  imgClassName,
  priority = false,
  children,
}: {
  src: string;
  alt: string;
  strength?: number;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  children?: ReactNode;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img || prefersReducedMotion()) return;

    return subscribeToScroll(() => {
      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -100 || rect.top > vh + 100) return;
      // -1 when the frame enters at the bottom, +1 when it leaves at the top
      const progress = ((vh - rect.top) / (vh + rect.height)) * 2 - 1;
      const offset = -progress * strength * rect.height * 0.5;
      img.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.001)`;
    });
  }, [strength]);

  const bleed = `${Math.round(strength * 50 + 2)}%`;

  return (
    <div ref={frameRef} className={cn("relative overflow-hidden", className)}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        className={cn("absolute inset-x-0 w-full object-cover will-change-transform", imgClassName)}
        style={{ top: `-${bleed}`, height: `calc(100% + ${bleed} * 2)` }}
      />
      {children}
    </div>
  );
}

/* ------------------------------ HeroSlideshow ------------------------------ */

/**
 * Slow cross-fade between photos with a Ken Burns zoom, wrapped in a parallax layer.
 * Reduced-motion users get the first photo, static.
 */
export function HeroSlideshow({
  images,
  interval = 7000,
  className,
  overlayClassName,
}: {
  images: { src: string; alt: string }[];
  interval?: number;
  className?: string;
  overlayClassName?: string;
}) {
  const [active, setActive] = useState(0);
  const layerRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (images.length < 2 || prefersReducedMotion()) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % images.length), interval);
    return () => window.clearInterval(id);
  }, [images.length, interval]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const layer = layerRef.current;
    if (!wrap || !layer || prefersReducedMotion()) return;
    return subscribeToScroll(() => {
      const rect = wrap.getBoundingClientRect();
      if (rect.bottom < 0) return;
      const y = Math.max(0, -rect.top) * 0.35;
      layer.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    });
  }, []);

  return (
    <div ref={wrapRef} className={cn("absolute inset-0 overflow-hidden", className)}>
      <div ref={layerRef} className="absolute inset-0 will-change-transform">
        {images.map((img, i) => (
          <img
            key={img.src + i}
            src={img.src}
            alt={img.alt}
            aria-hidden={i === active ? undefined : true}
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : undefined}
            decoding="async"
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-out",
              i === active ? "opacity-100 kenburns" : "opacity-0",
            )}
          />
        ))}
      </div>
      <div className={cn("absolute inset-0", overlayClassName)} />
    </div>
  );
}

/* --------------------------------- PipeRun --------------------------------- */

/**
 * A vertical copper pipe that "fills with water" as its parent section scrolls past.
 * Place it absolutely inside a relatively positioned container.
 */
export function PipeRun({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const fill = fillRef.current;
    if (!el || !fill) return;
    if (prefersReducedMotion()) {
      fill.style.transform = "scaleY(1)";
      return;
    }
    return subscribeToScroll(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.65 - rect.top) / rect.height));
      fill.style.transform = `scaleY(${p.toFixed(3)})`;
    });
  }, []);

  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none", className)}>
      <div className="relative h-full w-[6px] rounded-full bg-copper/15">
        <div
          ref={fillRef}
          className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-copper via-copper to-sky-500"
          style={{ transform: "scaleY(0)" }}
        />
      </div>
    </div>
  );
}
