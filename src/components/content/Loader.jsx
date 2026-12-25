/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";

export const Loader = () => {
  const [loaded, setLoaded] = useState(false);
  const [draw, setDraw] = useState(false);
  const [fill, setFill] = useState(false);
  const [transform, setTransform] = useState(false);
  const [fade, setFade] = useState(false);
  const [finish, setFinish] = useState(false);

  const tim = {
    load: 100,
    draw: 500,
    fill: 1100,
    trans: 1600,
    fade: 2000,
    finish: 3000,
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const loadTimeout = setTimeout(() => setLoaded(true), tim.load);
    const drawTimeout = setTimeout(() => setDraw(true), tim.draw);
    const fillTimeout = setTimeout(() => setFill(true), tim.fill);
    const transTimeout = setTimeout(() => setTransform(true), tim.trans);
    const fadeTimeout = setTimeout(() => setFade(true), tim.fade);
    const finishTimeout = setTimeout(() => setFinish(true), tim.finish);

    return () => {
      document.body.style.overflow = "";
      clearTimeout(loadTimeout);
      clearTimeout(drawTimeout);
      clearTimeout(fillTimeout);
      clearTimeout(transTimeout);
      clearTimeout(fadeTimeout);
      clearTimeout(finishTimeout);
    };
  }, []);

  return !finish ? (
    <div
      className="content-section loader cflex"
      style={{
        opacity: fade ? 0 : 1,
        pointerEvents: fade ? "none" : "all",
      }}
    >
      <svg
        width="62"
        height="112"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        className="loader-logo"
        style={{
          opacity: loaded ? 1 : 0,
          transform: transform ? "scale(0.1)" : "scale(1)",
        }}
      >
        <path
          className="loader-path"
          style={{
            strokeDashoffset: draw ? 0 : 933.4843139648438,
            fill: fill ? "#fff" : "transparent",
          }}
          d="M11.5144 1.12584C11.8164 0.958052 12.1836 0.958052 12.4856 1.12584L21.4845 6.12522C21.4921 6.12942 21.4996 6.13372 21.5071 6.13813C21.8125 6.31781 22 6.64568 22 7V17C22 17.3632 21.8031 17.6978 21.4856 17.8742L12.4856 22.8742C12.1791 23.0445 11.8059 23.0416 11.5022 22.8673L2.51436 17.874C2.19689 17.6977 2 17.3631 2 16.9999V7C2 6.64568 2.18749 6.3177 2.49287 6.13802L2.5073 6.13784L2.51436 6.12584L11.5144 1.12584ZM12.0001 10.856L5.05923 6.99995L12 3.14396L18.9409 7L12.0001 10.856ZM4 8.69951V16.4115L11 20.3004V12.5884L4 8.69951ZM13 12.5884V20.3005L20 16.4116V8.69951L13 12.5884Z"
        />
      </svg>
    </div>
  ) : (
    <></>
  );
};

export default Loader;
