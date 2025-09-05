import React from "react";
import { SvgCss } from 'react-native-svg/css';

 const Delete = () => {
   const xml = `<svg
   xmlns="http://www.w3.org/2000/svg"
   width="28"
   height="28"
   fill="none"
   viewBox="0 0 24 24"
 >
   <path
     stroke="#000"
     strokeLinecap="round"
     strokeLinejoin="round"
     strokeWidth="2"
     d="M10 12v5M14 12v5M4 7h16M6 10v8a3 3 0 003 3h6a3 3 0 003-3v-8M9 5a2 2 0 012-2h2a2 2 0 012 2v2H9V5z"
   ></path>
 </svg>`
    return <SvgCss xml={xml} />
}

export default Delete;