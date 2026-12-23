'use client';
// Small Mapbox view of one project's location (detail page). Loaded with
// ssr:false by the caller.
import React from 'react';
import Map, { Marker, NavigationControl } from 'react-map-gl/mapbox';
import { Box } from '@mui/material';
import { T } from '../Home/common';
import { applyIndiaWorldview } from '../../utils/mapWorldview';
import { MAPBOX_TOKEN } from '../../utils/mapboxToken';
import 'mapbox-gl/dist/mapbox-gl.css';


export default function ProjectSiteMap({ coordinates, n }) {
  const [lng, lat] = coordinates;
  if (!MAPBOX_TOKEN) return null;
  return (
    <Map initialViewState={{ longitude: lng, latitude: lat, zoom: 4.2 }} mapboxAccessToken={MAPBOX_TOKEN} mapStyle="mapbox://styles/mapbox/light-v11" onStyleData={applyIndiaWorldview}
      style={{ width: '100%', height: '100%' }} cooperativeGestures attributionControl={false}>
      <NavigationControl position="bottom-right" showCompass={false} />
      <Marker longitude={lng} latitude={lat} anchor="center">
        <Box sx={{ position: 'relative', width: 46, height: 46 }}>
          <Box sx={{ position: 'absolute', inset: 0, borderRadius: '50%', bgcolor: 'rgba(26,201,159,.35)', animation: 'siteRing 2s ease-out infinite', '@keyframes siteRing': { from: { transform: 'scale(.6)', opacity: 1 }, to: { transform: 'scale(2.2)', opacity: 0 } }, '@media (prefers-reduced-motion: reduce)': { animation: 'none' } }} />
          <Box sx={{ position: 'absolute', inset: 4, borderRadius: '50%', display: 'grid', placeItems: 'center', background: `linear-gradient(135deg, ${T.dark}, #0E4A3F)`, border: '3px solid #fff', boxShadow: '0 10px 24px -8px rgba(6,46,40,.7)', color: '#fff', fontFamily: T.head, fontWeight: 700, fontSize: 14 }}>{n}</Box>
        </Box>
      </Marker>
    </Map>
  );
}
