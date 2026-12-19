import React, { useEffect, useRef } from "react";

const Scroll = ({ children }) => {
  const cntRef = useRef(null);

  useEffect(() => {
    const cnt = cntRef.current;
    if (!cnt) return;

    const elms = cnt.querySelectorAll(".scroll");

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("play");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    elms.forEach((element) => obs.observe(element));

    return () => obs.disconnect();
  }, []);

  return (
    <div ref={cntRef} className="scrollCnt">
      {children}
    </div>
  );
};

export default Scroll;
