import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** New pages open at the top. Links with a #section jump to that section once the page has loaded. */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      return;
    }
    let frame = 0;
    const giveUp = performance.now() + 4000;
    const look = () => {
      const section = document.getElementById(hash.slice(1));
      if (section) section.scrollIntoView();
      else if (performance.now() < giveUp) frame = requestAnimationFrame(look);
    };
    look();
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
