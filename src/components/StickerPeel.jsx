import { useEffect, useId, useRef } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import "./StickerPeel.css";

gsap.registerPlugin(Draggable);

const StickerPeel = ({
  imageSrc,
  rotate = 0,
  peelBackHoverPct = 20,
  peelBackActivePct = 38,
  width = "100%",
  shadowIntensity = 0.18,
  lightingIntensity = 0.08,
  initialPosition = "center",
  peelDirection = 0,
  enableDrag = false,
  className = "",
}) => {
  const containerRef = useRef(null);
  const dragTargetRef = useRef(null);
  const pointLightRef = useRef(null);
  const pointLightFlippedRef = useRef(null);
  const draggableInstanceRef = useRef(null);
  const instanceId = useId().replace(/:/g, "");
  const filterIds = {
    pointLight: `sticker-point-light-${instanceId}`,
    pointLightFlipped: `sticker-point-light-flipped-${instanceId}`,
    dropShadow: `sticker-drop-shadow-${instanceId}`,
    expandAndFill: `sticker-expand-fill-${instanceId}`,
  };

  useEffect(() => {
    const target = dragTargetRef.current;
    if (!target || initialPosition === "center") return;
    if (typeof initialPosition === "object" && initialPosition.x !== undefined && initialPosition.y !== undefined) {
      gsap.set(target, { x: initialPosition.x, y: initialPosition.y });
    }
  }, [initialPosition]);

  useEffect(() => {
    if (!enableDrag) return undefined;
    const target = dragTargetRef.current;
    const boundsEl = target?.parentNode;
    if (!target || !boundsEl) return undefined;

    draggableInstanceRef.current = Draggable.create(target, {
      type: "x,y",
      bounds: boundsEl,
      onDrag() {
        const rotation = gsap.utils.clamp(-8, 8, this.deltaX * 0.2);
        gsap.to(target, { rotation, duration: 0.15, ease: "power1.out" });
      },
      onDragEnd() {
        gsap.to(target, { rotation: 0, duration: 0.55, ease: "power2.out" });
      },
    })[0];

    const handleResize = () => draggableInstanceRef.current?.update();
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      draggableInstanceRef.current?.kill();
    };
  }, [enableDrag]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    const updateLight = (event) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      gsap.set(pointLightRef.current, { attr: { x, y } });
      if (Math.abs(peelDirection % 360) !== 180) {
        gsap.set(pointLightFlippedRef.current, { attr: { x, y: rect.height - y } });
      }
    };
    const handleTouchStart = () => container.classList.add("touch-active");
    const handleTouchEnd = () => container.classList.remove("touch-active");
    container.addEventListener("mousemove", updateLight);
    container.addEventListener("touchstart", handleTouchStart);
    container.addEventListener("touchend", handleTouchEnd);
    container.addEventListener("touchcancel", handleTouchEnd);
    return () => {
      container.removeEventListener("mousemove", updateLight);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchend", handleTouchEnd);
      container.removeEventListener("touchcancel", handleTouchEnd);
    };
  }, [peelDirection]);

  return (
    <div
      className={`sticker-peel-draggable ${className}`}
      ref={dragTargetRef}
      style={{
        "--sticker-rotate": `${rotate}deg`,
        "--sticker-p": "10px",
        "--sticker-peelback-hover": `${peelBackHoverPct}%`,
        "--sticker-peelback-active": `${peelBackActivePct}%`,
        "--sticker-width": typeof width === "number" ? `${width}px` : width,
        "--sticker-shadow-opacity": shadowIntensity,
        "--sticker-lighting-constant": lightingIntensity,
        "--peel-direction": `${peelDirection}deg`,
      }}
    >
      <svg className="sticker-peel-defs" aria-hidden="true">
        <defs>
          <filter id={filterIds.pointLight}>
            <feGaussianBlur stdDeviation="1" result="blur" />
            <feSpecularLighting result="spec" in="blur" specularExponent="100" specularConstant={lightingIntensity} lightingColor="white">
              <fePointLight ref={pointLightRef} x="100" y="100" z="300" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceGraphic" result="lit" />
            <feComposite in="lit" in2="SourceAlpha" operator="in" />
          </filter>
          <filter id={filterIds.pointLightFlipped}>
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feSpecularLighting result="spec" in="blur" specularExponent="100" specularConstant={lightingIntensity * 7} lightingColor="white">
              <fePointLight ref={pointLightFlippedRef} x="100" y="100" z="300" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceGraphic" result="lit" />
            <feComposite in="lit" in2="SourceAlpha" operator="in" />
          </filter>
          <filter id={filterIds.dropShadow}>
            <feDropShadow dx="2" dy="4" stdDeviation={3 * shadowIntensity} floodColor="black" floodOpacity={shadowIntensity} />
          </filter>
          <filter id={filterIds.expandAndFill}>
            <feOffset dx="0" dy="0" in="SourceAlpha" result="shape" />
            <feFlood floodColor="rgb(179,179,179)" result="flood" />
            <feComposite operator="in" in="flood" in2="shape" />
          </filter>
        </defs>
      </svg>

      <div className="sticker-peel-container" ref={containerRef}>
        <div className="sticker-peel-main" style={{ filter: `url(#${filterIds.dropShadow})` }}>
          <div className="sticker-peel-lighting" style={{ filter: `url(#${filterIds.pointLight})` }}>
            <img className="sticker-peel-image" src={imageSrc} alt="" draggable="false" onContextMenu={(event) => event.preventDefault()} />
          </div>
        </div>
        <div className="sticker-peel-flap">
          <div className="sticker-peel-flap-lighting" style={{ filter: `url(#${filterIds.pointLightFlipped})` }}>
            <img className="sticker-peel-flap-image" src={imageSrc} alt="" draggable="false" onContextMenu={(event) => event.preventDefault()} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StickerPeel;
