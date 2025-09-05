import React from "react";
import { SvgCss } from 'react-native-svg/css';

const Settings = () => {
    const xml = `
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="33"
    height="33"
    fill="none"
    viewBox="0 0 33 33"
  >
    <g
      stroke="#B7FFEE"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      filter="url(#filter0_d_2_34)"
      shapeRendering="crispEdges"
    >
      <path d="M14.732 8.39c.45-1.854 3.086-1.854 3.537 0a1.82 1.82 0 0 0 2.715 1.125c1.629-.992 3.493.872 2.5 2.501a1.82 1.82 0 0 0 1.125 2.716c1.854.45 1.854 3.086 0 3.537a1.82 1.82 0 0 0-1.124 2.715c.992 1.629-.872 3.493-2.501 2.5a1.82 1.82 0 0 0-2.716 1.125c-.45 1.854-3.086 1.854-3.536 0a1.82 1.82 0 0 0-2.716-1.124c-1.629.992-3.493-.872-2.5-2.501a1.82 1.82 0 0 0-1.126-2.716c-1.854-.45-1.854-3.086 0-3.536a1.82 1.82 0 0 0 1.125-2.716c-.992-1.629.872-3.493 2.501-2.5a1.82 1.82 0 0 0 2.716-1.126"></path>
      <path d="M19.667 16.5a3.167 3.167 0 1 1-6.334 0 3.167 3.167 0 0 1 6.334 0"></path>
    </g>
  </svg>
    `
     return <SvgCss xml={xml} />
 }
 

export default Settings;