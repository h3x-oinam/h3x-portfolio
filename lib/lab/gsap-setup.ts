'use client';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

let registered = false;

if (typeof window !== 'undefined' && !registered) {
  gsap.registerPlugin(useGSAP, DrawSVGPlugin, MotionPathPlugin);
  registered = true;
}

export { gsap, useGSAP, DrawSVGPlugin, MotionPathPlugin };
