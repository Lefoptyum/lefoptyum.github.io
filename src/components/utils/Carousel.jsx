import { useRef, useEffect, useState } from "react";
import hImg1 from "../../assets/lefo-fra39.jpg";
import hImg2 from "../../assets/lefo-highlands7.jpg";
import hImg3 from "../../assets/lefo-newroad3.jpg";
import hImg4 from "../../assets/lefo-flobby.jpg";

const CARD_POSITIONS = [
  { r: 6, x: 10, y: -10 },
  { r: -14, x: -30, y: -20 },
  { r: 14, x: 30, y: -25 },
  { r: -8, x: -15, y: -5 },
];

const SLIDES = [
  { cardBg: hImg1 },
  { cardBg: hImg2 },
  { cardBg: hImg3 },
  { cardBg: hImg4 },
];

function ArrowRight() {
  return (
    <button className="car-arrow-btn cflex car-arrow-right">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M5 12h14M13 5l7 7-7 7"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

function ArrowLeft() {
  return (
    <button className="car-arrow-btn cflex car-arrow-left">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M19 12H5M11 5l-7 7 7 7"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export default function Carousel() {
  const [activeDot, setActiveDot] = useState(0);
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const stateRef = useRef(null);

  useEffect(() => {
    const count = SLIDES.length;
    const cards = cardRefs.current.filter(Boolean);
    if (!cards.length) return;

    const abortController = new AbortController();
    const { signal } = abortController;

    const st = {
      current: 0,
      step: count > 1 ? 1 / (count - 1) : 1,
      simulatedProgress: 0,
      isAnimating: false,
      animationFrame: null,
    };
    stateRef.current = st;

    const updateCard = (el, index) => {
      const { current, simulatedProgress, step } = st;
      const rawP = (simulatedProgress - step * index) / step;
      const progress = rawP - Math.round(rawP / count) * count;
      const absoluteProgress = Math.abs(progress);
      const activeProgress = simulatedProgress / step - current;
      const rawDist = Math.abs(current - index);
      const distanceFromCurrent = Math.min(rawDist, count - rawDist);

      const isBehind =
        index === current ? absoluteProgress > 0.4 : absoluteProgress >= 1;

      const content = el.querySelector(".cardstack-card-content");
      if (content)
        content.style.filter = isBehind ? "brightness(0.72)" : "brightness(1)";

      let translateX = 0;
      if (index === current) {
        translateX = Math.sin(progress * Math.PI) * -70;
      }

      const rotateY =
        index === current
          ? (absoluteProgress < 0.5 ? absoluteProgress : 1 - absoluteProgress) *
            -90 *
            Math.sign(progress || 1)
          : (Math.abs(activeProgress) < 0.5
              ? Math.abs(activeProgress)
              : 1 - Math.abs(activeProgress)) *
            -75 *
            Math.sign(activeProgress) *
            (1 - distanceFromCurrent / count);

      const targetPos = CARD_POSITIONS[index % CARD_POSITIONS.length];
      const rotateZ = targetPos.r * Math.min(1, absoluteProgress);
      const offsetX = targetPos.x * Math.min(1, absoluteProgress);
      const offsetY = targetPos.y * Math.min(1, absoluteProgress);

      const zIndex =
        1000 -
        Math.round(absoluteProgress * 100) +
        (index === current ? 50 : 0);

      const perspective = 800;
      const currentZ = 200 - absoluteProgress * 40;
      const perspScale = perspective / (perspective - currentZ);
      const scale = 1 / perspScale;

      el.style.transform =
        `translateX(calc(${translateX - 50}% + ${offsetX}px)) translateY(calc(-50% + ${offsetY}px)) ` +
        `translateZ(${currentZ}px) rotateY(${rotateY}deg) ` +
        `rotateZ(${rotateZ}deg) scale(${scale})`;
      el.style.zIndex = zIndex;
    };

    const updateUI = (simulatedProgress = null, targetIndex = null) => {
      const idx = targetIndex ?? st.current;
      st.simulatedProgress = simulatedProgress ?? st.current / (count - 1);
      setActiveDot(idx);
      cards.forEach((card, i) => updateCard(card, i));
    };

    const animateToIndex = (targetIndex, startProgress = null) => {
      if (targetIndex < 0 || targetIndex >= count) return;
      const startP = startProgress ?? st.current / (count - 1);
      const fwd = (((targetIndex - st.current) % count) + count) % count;
      const bwd = (((st.current - targetIndex) % count) + count) % count;
      const offset =
        fwd < bwd ? fwd : bwd < fwd ? -bwd : targetIndex - st.current;
      const targetP = st.current / (count - 1) + offset * st.step;
      const startTime = performance.now();

      const tick = (now) => {
        const t = Math.min((now - startTime) / 800, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        updateUI(startP + (targetP - startP) * eased, targetIndex);
        if (t < 1) {
          st.animationFrame = requestAnimationFrame(tick);
        } else {
          st.current = targetIndex;
          st.isAnimating = false;
          updateUI();
          requestAnimationFrame(() => updateUI());
        }
      };

      if (st.animationFrame) cancelAnimationFrame(st.animationFrame);
      st.isAnimating = true;
      st.animationFrame = requestAnimationFrame(tick);
    };

    const setActiveIndex = (newIndex) => {
      const wrapped = ((newIndex % count) + count) % count;
      if (wrapped === st.current || st.isAnimating) return;
      animateToIndex(wrapped);
    };

    const DRAG_THRESHOLD = 200;
    let isDragging = false,
      startX = 0,
      currentDrag = 0;

    const onMove = (e) => {
      if (!isDragging || st.isAnimating) return;
      const cx = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
      e.preventDefault();

      const delta = (startX - cx) / DRAG_THRESHOLD;
      const { current } = st;
      currentDrag = Math.max(-1, Math.min(1, delta));

      if (Math.abs(currentDrag) >= 0.5) {
        isDragging = false;
        const dir = currentDrag > 0 ? 1 : -1;
        const target = (((current + dir) % count) + count) % count;
        const baseP = current / (count - 1);
        const sP = baseP + currentDrag * st.step;
        target !== current
          ? animateToIndex(target, sP)
          : animateToIndex(current);
        currentDrag = 0;
        return;
      }

      const baseP = current / (count - 1);
      const sP = baseP + currentDrag * st.step;
      let tIdx = current;
      if (Math.abs(currentDrag) > 0.3) {
        const dir = currentDrag > 0 ? 1 : -1;
        tIdx = (((current + dir) % count) + count) % count;
      }
      updateUI(sP, tIdx);
    };

    const onEnd = () => {
      if (!isDragging) return;
      isDragging = false;
      const { current } = st;
      let target = current;
      if (Math.abs(currentDrag) > 0.3) {
        const dir = currentDrag > 0 ? 1 : -1;
        target = (((current + dir) % count) + count) % count;
      }
      const baseP = current / (count - 1);
      animateToIndex(target, baseP + currentDrag * st.step);
      currentDrag = 0;
    };

    const cardContainer = containerRef.current?.querySelector(
      ".cardstack-container",
    );
    if (cardContainer) {
      cardContainer.addEventListener(
        "mousedown",
        (e) => {
          if (st.isAnimating) return;
          isDragging = true;
          startX = e.clientX;
          currentDrag = 0;
        },
        { signal },
      );
      cardContainer.addEventListener(
        "touchstart",
        (e) => {
          if (st.isAnimating) return;
          isDragging = true;
          startX = e.touches[0].clientX;
          currentDrag = 0;
        },
        { signal, passive: true },
      );
    }

    document.addEventListener("mousemove", onMove, { signal });
    document.addEventListener("mouseup", onEnd, { signal });
    document.addEventListener("touchmove", onMove, { signal, passive: false });
    document.addEventListener("touchend", onEnd, { signal, passive: false });

    const lBtn = containerRef.current?.querySelector(".car-arrow-left");
    const rBtn = containerRef.current?.querySelector(".car-arrow-right");
    lBtn?.addEventListener("click", () => setActiveIndex(st.current - 1), {
      signal,
    });
    rBtn?.addEventListener("click", () => setActiveIndex(st.current + 1), {
      signal,
    });

    const dots = containerRef.current?.querySelectorAll(".car-dot") ?? [];
    dots.forEach((dot, i) =>
      dot.addEventListener("click", () => setActiveIndex(i), { signal }),
    );

    containerRef.current?.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          setActiveIndex(st.current + 1);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          setActiveIndex(st.current - 1);
        }
      },
      { signal },
    );

    updateUI();

    return () => {
      if (st.animationFrame) cancelAnimationFrame(st.animationFrame);
      abortController.abort();
    };
  }, []);

  return (
    <div className="carousel cflex" ref={containerRef}>
      <div className="cardstack-container">
        {SLIDES.map((slide, i) => (
          <div
            key={i}
            className="cardstack-card cflex"
            ref={(el) => (cardRefs.current[i] = el)}
          >
            <div
              className="cardstack-card-content cflex"
              style={{ background: `url(${slide.cardBg})` }}
            />
          </div>
        ))}
      </div>

      <div className="carousel-controls cflex">
        <ArrowLeft />

        <div className="car-dots-wrap">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className={`car-dot${i === activeDot ? " car-dot-active" : ""}`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <ArrowRight />
      </div>
    </div>
  );
}
