import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Globe from "./globe";
import { cn } from "@/lib/utils";

// One globe position per portfolio section. Values are in viewport units.
// Adapted from the ScrollGlobe landing page by Umair Waheed on 21st.dev:
// https://21st.dev/@m.umairwaheedansari/components/landing-page
const SECTIONS = [
  { id: "home", badge: "Welcome", top: 50, left: 75, scale: 1.4 },
  { id: "about", badge: "About", top: 25, left: 50, scale: 0.9 },
  { id: "projects", badge: "Projects", top: 15, left: 90, scale: 2 },
  { id: "contact", badge: "Contact", top: 50, left: 50, scale: 1.8 },
];

const toTransform = ({ top, left, scale }) =>
  `translate3d(${left}vw, ${top}vh, 0) translate3d(-50%, -50%, 0) scale3d(${scale}, ${scale}, 1)`;

function ScrollGlobe({ sections = SECTIONS, className, children }) {
  const [activeSection, setActiveSection] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [globeTransform, setGlobeTransform] = useState(() =>
    toTransform(sections[0])
  );
  const containerRef = useRef(null);
  const sectionRefs = useRef([]);
  const animationFrameId = useRef();

  const positions = useMemo(
    () =>
      sections.map(({ top, left, scale }) => ({ top, left, scale })),
    [sections]
  );

  // Read scroll position, find the section nearest the viewport center,
  // and move the globe to that section's position.
  const updateScrollPosition = useCallback(() => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

    setScrollProgress(progress);

    const viewportCenter = window.innerHeight / 2;
    let newActiveSection = 0;
    let minDistance = Infinity;

    sectionRefs.current.forEach((el, index) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const sectionCenter = rect.top + rect.height / 2;
      const distance = Math.abs(sectionCenter - viewportCenter);

      if (distance < minDistance) {
        minDistance = distance;
        newActiveSection = index;
      }
    });

    setActiveSection(newActiveSection);
    setGlobeTransform(toTransform(positions[newActiveSection]));
  }, [positions]);

  // Throttled scroll handler with requestAnimationFrame.
  useEffect(() => {
    sectionRefs.current = sections.map((section) =>
      document.getElementById(section.id)
    );

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        animationFrameId.current = requestAnimationFrame(() => {
          updateScrollPosition();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    updateScrollPosition(); // Initial call

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [sections, updateScrollPosition]);

  const goToSection = (index) => {
    sectionRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full max-w-screen overflow-x-hidden min-h-screen bg-background text-foreground",
        className
      )}
    >
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-0.5 bg-gradient-to-r from-border/20 via-border/40 to-border/20 z-50">
        <div
          className="h-full bg-gradient-to-r from-primary via-blue-600 to-blue-900 will-change-transform shadow-sm"
          style={{
            transform: `scaleX(${scrollProgress})`,
            transformOrigin: "left center",
            transition: "transform 0.15s ease-out",
            filter: "drop-shadow(0 0 2px rgba(59, 130, 246, 0.3))",
          }}
        />
      </div>

      {/* Right-side dot navigation */}
      <div className="fixed right-3 sm:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-40">
        <div className="relative flex flex-col items-center space-y-4 lg:space-y-6">
          {/* Navigation line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 lg:w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent -translate-x-1/2 -z-10" />

          {sections.map((section, index) => (
            <div key={section.id} className="relative group flex items-center">
              {/* Section label: shown for the active dot, or on hover */}
              <div
                className={cn(
                  "hidden sm:block pointer-events-none absolute right-5 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2",
                  "px-2 sm:px-3 lg:px-4 py-1 sm:py-1.5 lg:py-2 rounded-md sm:rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap",
                  "bg-background/95 backdrop-blur-md border border-border/60 shadow-xl z-50",
                  "transition-opacity duration-300",
                  activeSection === index
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100"
                )}
              >
                <div className="flex items-center gap-1.5 lg:gap-2">
                  <div className="w-1.5 lg:w-2 h-1.5 lg:h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs sm:text-sm lg:text-base text-foreground">
                    {section.badge}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => goToSection(index)}
                className={cn(
                  "relative w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full border-2 transition-all duration-300 hover:scale-125 cursor-pointer",
                  "before:absolute before:inset-0 before:rounded-full before:transition-all before:duration-300",
                  activeSection === index
                    ? "bg-primary border-primary shadow-lg before:animate-ping before:bg-primary/20"
                    : "bg-transparent border-muted-foreground/40 hover:border-primary/60 hover:bg-primary/10"
                )}
                aria-label={`Go to ${section.badge}`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Fixed globe layer. It stays in place; only its transform changes. */}
      <div
        className="fixed z-10 pointer-events-none will-change-transform transition-all duration-[1400ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
        style={{
          transform: globeTransform,
          // Dim the globe on the last section so it works as a backdrop.
          filter: `opacity(${activeSection === sections.length - 1 ? 0.4 : 0.85})`,
        }}
      >
        <div className="scale-75 sm:scale-90 lg:scale-100">
          <Globe />
        </div>
      </div>

      {/* Page content sits above the globe */}
      <div className="relative z-20">{children}</div>
    </div>
  );
}

export default ScrollGlobe;
