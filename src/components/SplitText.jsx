import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function splitTextContent(text, splitType) {
  if (!text) return [];
  if (splitType === "words") return text.split(/(\s+)/).filter(Boolean);
  return Array.from(text);
}

const SplitText = ({
  text = "",
  className = "",
  delay = 50,
  duration = 1.25,
  ease = "power3.out",
  splitType = "chars",
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "-100px",
  textAlign = "left",
  tag = "p",
  onLetterAnimationComplete,
}) => {
  const ref = useRef(null);
  const tokens = useMemo(() => splitTextContent(text, splitType), [text, splitType]);

  useGSAP(
    () => {
      if (!ref.current || !tokens.length) return;

      const el = ref.current;
      const targets = el.querySelectorAll(".split-token");
      if (!targets.length) return;

      const startPct = (1 - threshold) * 100;
      const marginMatch = /^(-?\d+(?:\.\d+)?)(px|em|rem|%)?$/.exec(rootMargin);
      const marginValue = marginMatch ? parseFloat(marginMatch[1]) : 0;
      const marginUnit = marginMatch ? marginMatch[2] || "px" : "px";
      const sign =
        marginValue === 0 ? "" : marginValue < 0 ? `-=${Math.abs(marginValue)}${marginUnit}` : `+=${marginValue}${marginUnit}`;
      const start = `top ${startPct}%${sign}`;

      gsap.set(targets, { ...from });

      gsap.to(targets, {
        ...to,
        duration,
        ease,
        stagger: delay / 1000,
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
          fastScrollEnd: true,
          anticipatePin: 0.4,
        },
        onComplete: () => {
          onLetterAnimationComplete?.();
        },
      });
    },
    {
      dependencies: [tokens.join(""), delay, duration, ease, threshold, rootMargin, JSON.stringify(from), JSON.stringify(to)],
      scope: ref,
    }
  );

  const Tag = tag;

  return (
    <Tag
      ref={ref}
      className={`split-parent ${className}`.trim()}
      style={{
        textAlign,
        overflow: "hidden",
        display: "inline-block",
        whiteSpace: "normal",
        wordWrap: "break-word",
      }}
    >
      {tokens.map((token, index) => (
        <span key={`${token}-${index}`} className="split-token" style={{ display: "inline-block", whiteSpace: token === " " ? "pre" : "normal" }}>
          {token}
        </span>
      ))}
    </Tag>
  );
};

export default SplitText;
