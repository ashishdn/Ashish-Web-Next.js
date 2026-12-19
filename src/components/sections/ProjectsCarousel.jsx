'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import WorkCard from '../ui/WorkCard';

const ease = [0.22, 1, 0.36, 1];

export default function ProjectsCarousel({ projects }) {
  const trackRef = useRef(null);
  const animRef = useRef(null);
  const dragRef = useRef({ active: false, moved: false, startX: 0, startLeft: 0 });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [dragging, setDragging] = useState(false);
  const reduceMotion = useReducedMotion();

  const { scrollXProgress } = useScroll({ container: trackRef });
  const progress = useSpring(scrollXProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
  }, []);

  useMotionValueEvent(scrollXProgress, 'change', updateEdges);

  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, [updateEdges]);

  // Horizontal trackpad swipes belong to the carousel, not the page's smooth scroller.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    const onWheel = (event) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) event.stopPropagation();
    };
    el.addEventListener('wheel', onWheel, { passive: true });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const cardOffsets = () => {
    const el = trackRef.current;
    if (!el) return [];
    return Array.from(el.querySelectorAll('[data-card]')).map((card) => card.offsetLeft - el.offsetLeft);
  };

  // Eased programmatic scroll (snap is paused during the animation so it never fights it).
  const smoothScrollTo = (left) => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const target = Math.max(0, Math.min(max, left));
    animRef.current?.stop();
    if (reduceMotion) {
      el.scrollLeft = target;
      return;
    }
    el.style.scrollSnapType = 'none';
    animRef.current = animate(el.scrollLeft, target, {
      duration: 0.75,
      ease,
      onUpdate: (value) => {
        el.scrollLeft = value;
      },
      onComplete: () => {
        el.style.scrollSnapType = '';
      },
    });
  };

  const nearestIndex = () => {
    const el = trackRef.current;
    const offsets = cardOffsets();
    if (!el || !offsets.length) return 0;
    let best = 0;
    offsets.forEach((offset, i) => {
      if (Math.abs(offset - el.scrollLeft) < Math.abs(offsets[best] - el.scrollLeft)) best = i;
    });
    return best;
  };

  const step = (dir) => {
    const offsets = cardOffsets();
    if (!offsets.length) return;
    const next = Math.max(0, Math.min(offsets.length - 1, nearestIndex() + dir));
    smoothScrollTo(offsets[next]);
  };

  // Mouse drag-to-scroll (touch devices keep native momentum scrolling).
  const onPointerDown = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const el = trackRef.current;
    animRef.current?.stop();
    dragRef.current = { active: true, moved: false, startX: event.clientX, startLeft: el.scrollLeft };
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    const dx = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(dx) > 5) {
      drag.moved = true;
      setDragging(true);
      trackRef.current.style.scrollSnapType = 'none';
      trackRef.current.setPointerCapture?.(event.pointerId);
    }
    if (drag.moved) trackRef.current.scrollLeft = drag.startLeft - dx;
  };

  const endDrag = () => {
    const drag = dragRef.current;
    if (!drag.active) return;
    drag.active = false;
    if (drag.moved) {
      setDragging(false);
      const offsets = cardOffsets();
      smoothScrollTo(offsets[nearestIndex()] ?? 0);
    }
  };

  // Swallow the click that ends a drag so cards don't open accidentally.
  const onClickCapture = (event) => {
    if (dragRef.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      dragRef.current.moved = false;
    }
  };

  return (
    <div>
      <div
        ref={trackRef}
        className={`no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory overscroll-x-contain pt-3 pb-14 -mb-11 ${
          dragging ? 'cursor-grabbing select-none' : 'md:cursor-grab'
        }`}
        tabIndex={0}
        aria-label="Featured projects"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(event) => event.preventDefault()}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault();
            step(1);
          }
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            step(-1);
          }
        }}
      >
        {projects.map((project, index) => (
          <div
            key={project.id || project.slug}
            data-card
            className="snap-start shrink-0 w-[86%] sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]"
          >
            <WorkCard project={project} index={index} />
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center gap-5">
        <div className="relative flex-1 h-[2px] rounded-full bg-[var(--border-subtle)] overflow-hidden">
          <motion.span
            className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
            style={{ scaleX: progress }}
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={!canPrev}
            aria-label="Previous projects"
            className="w-11 h-11 rounded-full border border-[var(--border-default)] flex items-center justify-center text-[var(--text-primary)] transition-[background-color,border-color,opacity] duration-300 hover:border-[var(--border-accent)] hover:bg-[var(--accent-primary)] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:border-[var(--border-default)] disabled:cursor-not-allowed cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={!canNext}
            aria-label="Next projects"
            className="w-11 h-11 rounded-full border border-[var(--border-default)] flex items-center justify-center text-[var(--text-primary)] transition-[background-color,border-color,opacity] duration-300 hover:border-[var(--border-accent)] hover:bg-[var(--accent-primary)] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:border-[var(--border-default)] disabled:cursor-not-allowed cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
