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
    transform: 1600,
    fade: 2000,
    finish: 3000,
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const loadTimeout = setTimeout(() => setLoaded(true), tim.load);
    const drawTimeout = setTimeout(() => setDraw(true), tim.draw);
    const fillTimeout = setTimeout(() => setFill(true), tim.fill);
    const transformTimeout = setTimeout(
      () => setTransform(true),
      tim.transform,
    );
    const fadeTimeout = setTimeout(() => {
      setFade(true);
      document.body.style.overflow = "";
    }, tim.fade);
    const finishTimeout = setTimeout(() => setFinish(true), tim.finish);

    return () => {
      document.body.style.overflow = "";
      clearTimeout(loadTimeout);
      clearTimeout(drawTimeout);
      clearTimeout(fillTimeout);
      clearTimeout(transformTimeout);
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
        viewBox="0 0 62 112"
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
          d="M18.082 96.3379C18.5261 98.8728 20.7374 100.8 23.3994 100.801C24.8925 100.801 26.2441 100.193 27.2217 99.2139L43.5986 107.012L30.5996 111.601L0 104.4L8.30566 94.709L18.082 96.3379ZM38.5488 85.585C39.3762 86.1006 40.3528 86.4002 41.3994 86.4004C41.783 86.4004 42.1576 86.3593 42.5186 86.2832L53.1299 103.647L48.4072 105.314L28.7695 95.9629C28.7887 95.7782 28.7998 95.5902 28.7998 95.4004C28.7998 94.7784 28.6926 94.181 28.499 93.625L38.5488 85.585ZM52.2002 84.6006L61.2002 100.8L56.6006 102.423L45.5889 84.4053C46.345 83.4761 46.7997 82.2912 46.7998 81C46.7996 79.3566 46.0638 77.8858 44.9053 76.8955L46.7412 72.123L52.2002 84.6006ZM22.6758 62.6357C23.2027 63.339 23.8984 63.9086 24.7012 64.2871L22.1143 90.1553C20.6347 90.5167 19.394 91.4877 18.6738 92.7871L11.043 91.5146L21.5996 79.2002L18 73.7998L10.7998 81L0 75.6006L2.3623 68.9844L22.6758 62.6357ZM37.0781 77.7627C36.4015 78.6646 36.0001 79.7857 36 81C36.0001 81.6214 36.1056 82.2188 36.2988 82.7744L26.25 90.8145C26.0725 90.7039 25.8878 90.6034 25.6973 90.5137L28.2832 64.6455C28.2973 64.6421 28.3121 64.6393 28.3262 64.6357L37.0781 77.7627ZM44.6885 67.4316L41.5459 75.6035C41.4974 75.6022 41.4482 75.6006 41.3994 75.6006C40.9417 75.6007 40.4967 75.6574 40.0723 75.7646L31.3213 62.6377C31.7276 62.0963 32.0343 61.4757 32.2148 60.8037L41.4766 60.0908L44.6885 67.4316ZM22.126 57.0723C21.8162 57.72 21.6333 58.4401 21.6055 59.1992L3.87793 64.7393L9 50.4004L12.5195 47.4658L22.126 57.0723ZM46.7998 50.4004L39.5996 55.7998L39.9482 56.5977L31.9375 57.2139C31.4043 56.0123 30.4461 55.0418 29.2529 54.4932L30.4443 41.4004H30.5996L32.3994 45L43.2002 39.6006L46.7998 50.4004ZM25.667 54.166C25.3208 54.2539 24.9877 54.3762 24.6719 54.5273L15.2969 45.1514L19.7998 41.4004H26.8291L25.667 54.166ZM18 39.6006L7.2002 46.7998L5.39941 39.6006L12.5996 34.2002L18 39.6006ZM39.9648 0C42.947 0.000211047 45.3643 2.41818 45.3643 5.40039C45.3641 7.88586 43.6844 9.97717 41.3984 10.6055V21.5996H49.1807L50.9863 17.082C49.5464 16.1122 48.5986 14.4663 48.5986 12.5996C48.5988 9.61758 51.017 7.20041 53.999 7.2002C56.9811 7.2003 59.3982 9.61751 59.3984 12.5996C59.3984 15.4106 57.2509 17.7185 54.5068 17.9746L52.0703 24.0684L51.6172 25.2002H41.3984V29.5459L31.8711 39.0732L30.5986 37.7998L29.3262 36.5273L37.7988 28.0547V10.3467C35.8952 9.51197 34.5646 7.61204 34.5645 5.40039C34.5645 2.41818 36.9827 0.000211084 39.9648 0ZM26.999 7.2002C29.9811 7.2003 32.3984 9.61751 32.3984 12.5996C32.3984 14.9505 30.8958 16.9489 28.7988 17.6904V31.3457L28.2715 31.873L22.8711 37.2725L20.3262 34.7275L25.1982 29.8545V27H15.2354L14.7012 26.1982L11.5947 21.541C11.3351 21.5794 11.0691 21.5996 10.7988 21.5996C7.81674 21.5994 5.39856 19.1823 5.39844 16.2002C5.39844 13.218 7.81667 10.8 10.7988 10.7998C13.7812 10.7998 16.1992 13.2179 16.1992 16.2002C16.1992 17.6021 15.6641 18.879 14.7881 19.8389L17.1621 23.4004H25.1982V17.6904C23.1017 16.9487 21.5986 14.9502 21.5986 12.5996C21.5988 9.61758 24.017 7.20041 26.999 7.2002Z"
        />
      </svg>
    </div>
  ) : (
    <></>
  );
};

export default Loader;
