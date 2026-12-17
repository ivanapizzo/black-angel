import "./Angel.scss";

export type AngelStatus = "entering" | "idle" | "thinking";

type AngelProps = {
  status: AngelStatus;
  onLanded?: () => void;
};

const wing = "M0 51H31V61H46V71H31V61H11V79H22V96H36V114H51V124H26V105H11V84H0Z";

export default function Angel({ status, onLanded }: AngelProps) {
  const thinking = status === "thinking";

  return (
    <svg
      className={`angel angel--${status}`}
      width="60"
      height="50"
      viewBox="0 0 184 152"
      fill="currentColor"
      shapeRendering="crispEdges"
      role="img"
      aria-label={thinking ? "Ángel pensando" : "Ángel de Black Angel"}
      onAnimationEnd={(event) => {
        if (status === "entering" && event.target === event.currentTarget) {
          onLanded?.();
        }
      }}
    >
      <path fillRule="evenodd" d="M67 0H117V9H128V19H117V28H67V19H56V9H67ZM67 9V19H117V9Z" />
      <path className="angel__wing" d={wing} />
      <g transform="translate(184 0) scale(-1 1)">
        <path className="angel__wing" d={wing} />
      </g>
      <path d="M70 39H114V50H128V71H138V81H128V95H119V105H133V114H141V124H133V138H120V152H99V138H85V152H64V138H51V124H43V114H51V105H65V95H56V81H46V71H56V50H70Z" />
    </svg>
  );
}
