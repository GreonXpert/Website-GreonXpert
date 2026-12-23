'use client';
// Hero visual: data sources → GreOn governed data → three applications.
// Pure SVG (no runtime cost), scales to its container, readable on dark bg.
import React from 'react';
import { Box } from '@mui/material';

const SOURCES = ['Utility & fuel', 'ERP & finance', 'Suppliers', 'Field & IoT', 'ESG spreadsheets'];
const APPS = [
  { name: 'Zero Carbon', sub: 'Carbon intelligence', color: '#1AC99F' },
  { name: 'ESGLink', sub: 'ESG governance', color: '#4FC3C7' },
  { name: 'Carbon Project OS', sub: 'Climate projects', color: '#7FA8F0' },
];

export default function EcosystemDiagram({ sources = SOURCES, apps = APPS }) {
  const sy = (i) => 40 + i * 64;
  const ay = (i) => 72 + i * 96;
  return (
    <Box
      component="figure"
      sx={{ m: 0, width: '100%' }}
      aria-label="Diagram: operational data sources flow into GreOn governed data, which powers Zero Carbon, ESGLink and Carbon Project OS"
    >
      <Box component="svg" viewBox="0 0 560 360" role="img" sx={{ width: '100%', height: 'auto', display: 'block' }}>
        <title>GreOn ecosystem</title>
        <defs>
          <linearGradient id="eco-core" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#1AC99F" />
            <stop offset="1" stopColor="#2E8B8B" />
          </linearGradient>
        </defs>

        {/* connectors */}
        {sources.map((_, i) => (
          <path key={`s${i}`} d={`M152 ${sy(i)} C 200 ${sy(i)}, 200 180, 230 180`} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
        ))}
        {apps.map((a, i) => (
          <path key={`a${i}`} d={`M330 180 C 360 180, 360 ${ay(i)}, 392 ${ay(i)}`} fill="none" stroke={a.color} strokeOpacity="0.7" strokeWidth="2" />
        ))}

        {/* sources */}
        {sources.map((s, i) => (
          <g key={s}>
            <rect x="8" y={sy(i) - 18} width="144" height="36" rx="18" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" />
            <text x="80" y={sy(i) + 5} textAnchor="middle" fill="rgba(255,255,255,0.85)" fontFamily="Inter, sans-serif" fontSize="13">{s}</text>
          </g>
        ))}

        {/* governed core */}
        <rect x="230" y="120" width="100" height="120" rx="20" fill="url(#eco-core)" />
        <text x="280" y="168" textAnchor="middle" fill="#0B2420" fontFamily="Poppins, sans-serif" fontWeight="600" fontSize="15">GreOn</text>
        <text x="280" y="188" textAnchor="middle" fill="#0B2420" fontFamily="Inter, sans-serif" fontSize="11.5">governed</text>
        <text x="280" y="203" textAnchor="middle" fill="#0B2420" fontFamily="Inter, sans-serif" fontSize="11.5">data</text>

        {/* apps */}
        {apps.map((a, i) => (
          <g key={a.name}>
            <rect x="392" y={ay(i) - 32} width="160" height="64" rx="14" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.2)" />
            <rect x="392" y={ay(i) - 32} width="160" height="4" rx="2" fill={a.color} />
            <text x="408" y={ay(i) - 2} fill="#FFFFFF" fontFamily="Poppins, sans-serif" fontWeight="600" fontSize="14">{a.name}</text>
            <text x="408" y={ay(i) + 17} fill="rgba(255,255,255,0.65)" fontFamily="Inter, sans-serif" fontSize="12">{a.sub}</text>
          </g>
        ))}
      </Box>
    </Box>
  );
}
