import { useEffect, useRef } from "react";
import "./InteractivePortfolioHero.css";

const CARD_COUNT = 10;
const HERO_IMAGE_PATHS = Array.from({ length: CARD_COUNT }, (_, index) =>
  `/assets/works/hero/${index + 1}.jpg`
);

export default function InteractivePortfolioHero() {
  const componentRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    const component = componentRef.current;
    const scene = sceneRef.current;
    if (!component || !scene) return undefined;

    const cards = Array.from(scene.querySelectorAll(".orbit-card"));
    const cardMotions = cards.map((card) => card.querySelector(".orbit-card-motion"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

    let orbitAngle = -0.36;
    let orbitVelocity = reducedMotion ? 0 : 0.0001;
    let lastFrameTime = performance.now();
    let animationFrame = 0;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerTime = 0;
    let hasDealt = false;
    let dealAnimations = [];

    const playDealAnimation = (positions) => {
      if (hasDealt) return;
      hasDealt = true;

      if (reducedMotion) {
        cardMotions.forEach((motion) => {
          if (!motion) return;
          motion.style.opacity = "1";
          motion.style.transform = "none";
        });
        component.dataset.dealAnimation = "reduced";
        return;
      }

      component.dataset.dealAnimation = "playing";
      let completedCards = 0;

      dealAnimations = cardMotions.map((motion, index) => {
        if (!motion) return null;
        const { x, y, scale } = positions[index];
        const startX = -x / scale;
        const startY = -y / scale;
        const startRotation = index % 2 === 0 ? -14 : 14;
        const animation = motion.animate(
          [
            {
              opacity: 0,
              transform: `translate3d(${startX.toFixed(2)}px, ${startY.toFixed(2)}px, 0) rotate(${startRotation}deg) scale(.28)`,
            },
            {
              opacity: 1,
              transform: "translate3d(0, 0, 0) rotate(1.5deg) scale(1.035)",
              offset: 0.82,
            },
            { opacity: 1, transform: "translate3d(0, 0, 0) rotate(0deg) scale(1)" },
          ],
          {
            duration: 800,
            delay: index * 80,
            easing: "cubic-bezier(.2, .82, .25, 1)",
            fill: "both",
          }
        );

        animation.finished.then(() => {
          motion.style.opacity = "1";
          motion.style.transform = "none";
          animation.cancel();
          completedCards += 1;
          if (completedCards === cardMotions.length) {
            component.dataset.dealAnimation = "complete";
          }
        }).catch(() => {});

        return animation;
      }).filter(Boolean);
    };

    const renderOrbit = (time) => {
      const delta = Math.min(time - lastFrameTime, 34);
      lastFrameTime = time;

      if (!isDragging) {
        orbitAngle += orbitVelocity * delta;
        orbitVelocity *= Math.pow(0.982, delta / 16.67);
        const cruiseSpeed = reducedMotion ? 0 : 0.0001;
        orbitVelocity += (cruiseSpeed - orbitVelocity) * 0.018;
      }

      const rect = component.getBoundingClientRect();
      const compact = rect.width <= 720;
      const radiusX = compact ? rect.width * 0.36 : Math.min(rect.width * 0.4, 620);
      const radiusY = compact ? rect.height * 0.31 : Math.min(rect.height * 0.31, 285);
      const depth = compact ? 135 : Math.min(rect.width * 0.2, 280);

      const positions = [];

      cards.forEach((card, index) => {
        const angle = orbitAngle + (index / cards.length) * Math.PI * 2;
        const sine = Math.sin(angle);
        const cosine = Math.cos(angle);
        const x = cosine * radiusX;
        const y = sine * radiusY;
        const z = sine * depth;
        const depthRatio = (sine + 1) / 2;
        const tilt = cosine * (compact ? 5 : 8);
        const scale = 0.82 + depthRatio * 0.2;
        positions.push({ x, y, scale });

        card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateZ(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.zIndex = String(1000 + Math.round(z));
        card.style.filter = `brightness(${(0.84 + depthRatio * 0.16).toFixed(3)}) blur(${((1 - depthRatio) * 0.48).toFixed(2)}px) drop-shadow(0 ${(10 + depthRatio * 18).toFixed(1)}px ${(12 + depthRatio * 20).toFixed(1)}px rgba(0, 0, 0, ${(0.035 + depthRatio * 0.1).toFixed(3)}))`;
      });

      playDealAnimation(positions);

      animationFrame = requestAnimationFrame(renderOrbit);
    };

    const handlePointerDown = (event) => {
      if (event.button !== 0) return;
      isDragging = true;
      lastPointerX = event.clientX;
      lastPointerTime = performance.now();
      component.classList.add("is-dragging");
      component.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event) => {
      const rect = component.getBoundingClientRect();
      const pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      component.style.setProperty("--pointer-x", pointerX.toFixed(3));
      component.style.setProperty("--pointer-y", pointerY.toFixed(3));

      if (!isDragging) return;
      const now = performance.now();
      const dx = event.clientX - lastPointerX;
      const elapsed = Math.max(now - lastPointerTime, 8);
      orbitAngle += dx * 0.0065;
      orbitVelocity = clamp((dx / elapsed) * 0.004, -0.0024, 0.0024);
      lastPointerX = event.clientX;
      lastPointerTime = now;
    };

    const finishDrag = (event) => {
      if (!isDragging) return;
      isDragging = false;
      component.classList.remove("is-dragging");
      if (component.hasPointerCapture(event.pointerId)) {
        component.releasePointerCapture(event.pointerId);
      }
    };

    const handlePointerLeave = () => {
      if (isDragging) return;
      component.style.setProperty("--pointer-x", 0);
      component.style.setProperty("--pointer-y", 0);
    };

    const handleWheel = (event) => {
      event.preventDefault();
      orbitVelocity = clamp(orbitVelocity + (event.deltaY + event.deltaX) * 0.0000045, -0.0022, 0.0022);
    };

    component.addEventListener("pointerdown", handlePointerDown);
    component.addEventListener("pointermove", handlePointerMove);
    component.addEventListener("pointerup", finishDrag);
    component.addEventListener("pointercancel", finishDrag);
    component.addEventListener("pointerleave", handlePointerLeave);
    component.addEventListener("wheel", handleWheel, { passive: false });
    animationFrame = requestAnimationFrame(renderOrbit);

    return () => {
      cancelAnimationFrame(animationFrame);
      dealAnimations.forEach((animation) => animation.cancel());
      component.removeEventListener("pointerdown", handlePointerDown);
      component.removeEventListener("pointermove", handlePointerMove);
      component.removeEventListener("pointerup", finishDrag);
      component.removeEventListener("pointercancel", finishDrag);
      component.removeEventListener("pointerleave", handlePointerLeave);
      component.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <section className="orbit-component" ref={componentRef} aria-label="可拖拽的 3D 图片轨道">
      <div className="orbit-scene" ref={sceneRef} aria-hidden="true">
        <img className="orbit-center-image" src="/assets/745.png" alt="" draggable="false" />
        {Array.from({ length: CARD_COUNT }, (_, index) => (
          <div className="orbit-card" key={index}>
            <div className="orbit-card-motion">
              <img src={HERO_IMAGE_PATHS[index]} alt="" draggable="false" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
