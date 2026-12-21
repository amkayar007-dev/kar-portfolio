import { useEffect, useState } from "react";

// Active section = the last one whose top has passed 40% of the screen.
// At the bottom of the page the final section wins, however short it is.
export function useScrollSpy(sectionIds) {
  const [activeId, setActiveId] = useState(null);
  const key = sectionIds.join(",");

  useEffect(() => {
    const ids = key.split(",");
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = ids.filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= window.innerHeight * 0.4);
      setActiveId(atBottom ? ids.at(-1) : passed.at(-1) ?? null);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [key]);

  return activeId;
}

export default useScrollSpy;
