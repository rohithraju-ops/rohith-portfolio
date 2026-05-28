"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";

interface SlideContextType {
  currentSlide: number;
  goTo: (index: number) => void;
  totalSlides: number;
  hasNavigated: boolean;
}

const SlideContext = createContext<SlideContextType>({
  currentSlide: 0,
  goTo: () => {},
  totalSlides: 6,
  hasNavigated: false,
});

const TOTAL = 6;

export function SlideProvider({ children }: { children: React.ReactNode }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hasNavigated, setHasNavigated] = useState(false);
  const lockRef = useRef(false);
  const touchStartRef = useRef(0);
  // Keep a ref in sync so handlers always read the latest slide
  const currentSlideRef = useRef(0);

  const navigate = useCallback((dir: 1 | -1) => {
    if (lockRef.current) return;
    lockRef.current = true;
    setTimeout(() => { lockRef.current = false; }, 750);

    setCurrentSlide((prev) => {
      const next = Math.max(0, Math.min(TOTAL - 1, prev + dir));
      currentSlideRef.current = next;
      return next;
    });
    setHasNavigated(true);
  }, []);

  const goTo = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(TOTAL - 1, index));
    setCurrentSlide(clamped);
    currentSlideRef.current = clamped;
    setHasNavigated(true);
  }, []);

  // Keyboard
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", "PageDown"].includes(e.key)) {
        e.preventDefault();
        navigate(1);
      } else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        navigate(-1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [navigate]);

  // Wheel — preventDefault stops any native scroll on the page
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      navigate(delta > 0 ? 1 : -1);
    };
    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [navigate]);

  // Touch swipe
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      touchStartRef.current = e.touches[0].clientX;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      const delta = touchStartRef.current - e.changedTouches[0].clientX;
      if (Math.abs(delta) < 50) return;
      navigate(delta > 0 ? 1 : -1);
    };
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [navigate]);

  return (
    <SlideContext.Provider value={{ currentSlide, goTo, totalSlides: TOTAL, hasNavigated }}>
      {children}
    </SlideContext.Provider>
  );
}

export const useSlideStore = () => useContext(SlideContext);
