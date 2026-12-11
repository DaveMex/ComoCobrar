import React from "react";

interface XiknalIconProps {
  size?: number;
  color?: string;
  className?: string;
  decorative?: boolean;
}

/**
 * Isotipo vectorial oficial de Xiknal.
 */
export function XiknalIcon({
  size = 16,
  color = "#16A34A",
  className = "",
  decorative = true,
}: XiknalIconProps) {
  const height = Math.max(1, Math.round(size * (415.83 / 553.04)));

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 553.04 415.83"
      width={size}
      height={height}
      fill="none"
      className={`inline-block shrink-0 align-middle ${className}`.trim()}
      {...(decorative
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": "Isotipo Xiknal" })}
    >
      <path
        fill={color}
        d="M50.31,407.2l196.74-196.75v175.91c0,16.28,13.19,29.47,29.47,29.47,16.28,0,29.47-13.19,29.47-29.47v-217.58s217.59,0,217.59,0c16.28,0,29.47-13.19,29.47-29.47,0-16.28-13.19-29.47-29.47-29.47H29.47C13.19,109.85,0,123.04,0,139.32c0,16.28,13.19,29.47,29.47,29.47h175.9S8.63,365.53,8.63,365.53C2.88,371.28,0,378.83,0,386.37s2.88,15.08,8.63,20.84c11.51,11.51,30.17,11.51,41.68,0Z"
      />
      <circle fill={color} cx="275.69" cy="29.45" r="29.45" />
    </svg>
  );
}
