'use client';
// Calm 2D illustrations for the three application cards (replace the WebGL
// sculptures). Pure SVG, brand-coloured, labelled "Illustrative" where they
// look like data.
import React from 'react';
import { Box } from '@mui/material';
import { keyframes } from '@emotion/react';
import { useReducedMotion } from 'framer-motion';
import { tint, useContent } from '../../../site/runtime';
import pageCopy from '../../../content/home';

const grow = keyframes`from{transform:scaleY(0)}to{transform:scaleY(1)}`;
const dash = keyframes`to{stroke-dashoffset:0}`;
const flow = keyframes`to{stroke-dashoffset:-40}`;
const ping = keyframes`0%{r:5;opacity:.7}100%{r:22;opacity:0}`;
const font = "'Poppins', 'Inter', sans-serif";

function Reduction({ c, reduce, play }) {
  const tx = useContent(pageCopy, 'ui.reduction');
  const bars = [100, 90, 78, 66, 52, 38, 22];
  const x0 = 46; const w = 26; const gap = 14; const base = 176;
  const ptsTop = bars.map((h, i) => [x0 + i * (w + gap) + w / 2, base - h * 1.25]);
  return (
    <>
      <line x1="30" x2="330" y1={base} y2={base} stroke={`${tint(c, '55')}`} strokeWidth="1" />
      {bars.map((h, i) => {
        const H = h * 1.25; const x = x0 + i * (w + gap);
        const s3 = H * 0.55; const s2 = H * 0.28; const s1 = H - s3 - s2;
        return (
          <Box component="g" key={i} sx={{ transformOrigin: `0 ${base}px`, transformBox: 'view-box', animation: reduce || !play ? 'none' : `${grow} .9s cubic-bezier(.22,1,.36,1) ${i * 0.07}s both` }}>
            <rect x={x} y={base - H} width={w} height={s1} rx="4" fill={c} />
            <rect x={x} y={base - H + s1} width={w} height={s2} fill={c} opacity=".55" />
            <rect x={x} y={base - s3} width={w} height={s3} fill={c} opacity=".22" />
          </Box>
        );
      })}
      <Box component="polyline" points={ptsTop.map((p) => p.join(',')).join(' ')} fill="none" stroke="var(--gx-dark5)" strokeWidth="1.5" strokeDasharray="300" strokeDashoffset="300"
        sx={{ animation: reduce || !play ? 'none' : `${dash} 1.4s ease .6s forwards`, strokeDashoffset: reduce || !play ? 0 : 300 }} />
      <circle cx={ptsTop[6][0]} cy={ptsTop[6][1]} r="5" fill="var(--gx-card)" stroke="var(--gx-dark5)" strokeWidth="1.5" />
      <text x={ptsTop[6][0] + 10} y={ptsTop[6][1] - 8} fontFamily={font} fontSize="11" fontWeight="700" fill="var(--gx-dark5)">{tx.netZero}</text>
      <g fontFamily={font} fontSize="9" fill="var(--gx-label)">
        <rect x="30" y="18" width="8" height="8" rx="2" fill={c} /><text x="42" y="25">{tx.scope1}</text>
        <rect x="88" y="18" width="8" height="8" rx="2" fill={c} opacity=".55" /><text x="100" y="25">{tx.scope2}</text>
        <rect x="146" y="18" width="8" height="8" rx="2" fill={c} opacity=".22" /><text x="158" y="25">{tx.scope3}</text>
      </g>
    </>
  );
}

function Pathways({ c, tags, reduce }) {
  const tx = useContent(pageCopy, 'ui.pathways');
  const outs = (tags?.length ? tags : ['BRSR', 'GRI', tx.ifrsS1S2]).slice(0, 3);
  const ys = [56, 110, 164];
  return (
    <>
      {/* one dataset: stacked sheets */}
      {[0, 1, 2].map((k) => (
        <rect key={k} x={44 + k * 5} y={86 - k * 7} width="84" height="56" rx="9" fill="var(--gx-card)" stroke={`${c}${k === 2 ? 'AA' : '55'}`} strokeWidth="1.2" />
      ))}
      <g transform="translate(54,72)">
        {[0, 1, 2, 3].map((r) => <rect key={r} x="8" y={10 + r * 9} width={r === 0 ? 40 : 58 - r * 6} height="4" rx="2" fill={c} opacity={r === 0 ? 0.9 : 0.3} />)}
      </g>
      <text x="96" y="168" textAnchor="middle" fontFamily={font} fontSize="10" fontWeight="600" fill="var(--gx-label)">{tx.oneEsgDataset}</text>
      {ys.map((y, i) => {
        const d = `M138,104 C190,104 190,${y} 236,${y}`;
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={`${tint(c, '66')}`} strokeWidth="1.5" />
            {!reduce && <Box component="path" d={d} fill="none" stroke={c} strokeWidth="2" strokeDasharray="6 34" sx={{ animation: `${flow} ${1.6 + i * 0.3}s linear infinite` }} />}
            <rect x="236" y={y - 14} width="96" height="28" rx="14" fill="var(--gx-card)" stroke={`${tint(c, '66')}`} />
            <circle cx="252" cy={y} r="4" fill={c} />
            <text x="262" y={y + 4} fontFamily={font} fontSize="11" fontWeight="700" fill="var(--gx-dark5)">{outs[i]}</text>
          </g>
        );
      })}
    </>
  );
}

function Contours({ c, reduce }) {
  const tx = useContent(pageCopy, 'ui.contours');
  const rings = [[118, 74], [96, 60], [74, 47], [52, 33], [30, 20]];
  return (
    <>
      {rings.map(([rx, ry], i) => (
        <ellipse key={i} cx={176 + i * 4} cy={112 - i * 3} rx={rx} ry={ry} transform={`rotate(${-8 + i * 3} 180 110)`} fill={i === rings.length - 1 ? `${tint(c, '22')}` : 'none'} stroke={c} strokeOpacity={0.25 + i * 0.13} strokeWidth="1.3" />
      ))}
      {[[92, 128], [248, 86], [150, 160], [226, 150]].map(([x, y], i) => (
        <g key={i}>
          {!reduce && <Box component="circle" cx={x} cy={y} r="5" fill="none" stroke={c} sx={{ animation: `${ping} 2.4s ease-out ${i * 0.6}s infinite` }} />}
          <circle cx={x} cy={y} r="3.5" fill="var(--gx-card)" stroke={c} strokeWidth="1.5" />
        </g>
      ))}
      <g transform="translate(196,64)">
        <path d="M0,0 C-10,-12 -10,-26 0,-30 C10,-26 10,-12 0,0 Z" fill="var(--gx-dark5)" />
        <circle cx="0" cy="-19" r="4" fill="var(--gx-card)" />
        <rect x="12" y="-40" width="118" height="24" rx="12" fill="var(--gx-card)" stroke={`${tint(c, '66')}`} />
        <text x="24" y="-24" fontFamily={font} fontSize="10.5" fontWeight="700" fill="var(--gx-dark5)">{tx.verificationReady}</text>
      </g>
    </>
  );
}

export function AppVisual({ variant, color, tags, play = true }) {
  const tx = useContent(pageCopy, 'ui.appVisual');
  const reduce = useReducedMotion();
  return (
    <Box component="svg" viewBox="0 0 360 210" role="img" aria-label={tx.illustrativeProductVisualAria} sx={{ width: '100%', height: '100%', display: 'block' }}>
      {variant === 'carbon' && <Reduction c={color} reduce={reduce} play={play} />}
      {variant === 'esg' && <Pathways c={color} tags={tags} reduce={reduce} />}
      {variant === 'project' && <Contours c={color} reduce={reduce} />}
    </Box>
  );
}
