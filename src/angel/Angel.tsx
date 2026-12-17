export default function Angel() {
  return (
    <svg
      className="angel"
      width="64"
      height="50"
      viewBox="0 0 32 25"
      fill="currentColor"
      shapeRendering="crispEdges"
      role="img"
      aria-label="Ángel de Black Angel"
    >
      <path id="halo" fillRule="evenodd" d="M12 0H20V1H22V3H20V4H12V3H10V1H12ZM12 1V3H20V1Z" />
      <path id="head" d="M14 6H18V7H19V8H20V12H19V13H18V14H14V13H13V12H12V8H13V7H14Z" />
      <path id="wing-left" d="M0 8H2V9H4V10H6V11H9V12H10V13H11V17H10V19H7V18H5V17H8V16H4V15H2V14H6V13H2V12H1V11H0Z" />
      <path id="wing-right" d="M32 8H30V9H28V10H26V11H23V12H22V13H21V17H22V19H25V18H27V17H24V16H28V15H30V14H26V13H30V12H31V11H32Z" />
      <path id="robe" d="M14 15H18V16H19V19H20V21H21V23H22V24H19V25H13V24H10V23H11V21H12V19H13V16H14Z" />
    </svg>
  );
}
