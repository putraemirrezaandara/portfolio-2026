import React from 'react';
import { createRoot } from 'react-dom/client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { useGSAP } from '@gsap/react';
import App from './App.jsx';
import './styles/overrides.css';

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother);

createRoot(document.getElementById('root')).render(<App />);
