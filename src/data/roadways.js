import haryanaInterior from '../assets/interiors/haryana.jpg';
import punjabInterior from '../assets/interiors/punjab.jpg';
import rajasthanInterior from '../assets/interiors/rajasthan.jpg';
import upInterior from '../assets/interiors/up.jpg';
import himachalInterior from '../assets/interiors/himachal.jpg';
import delhiInterior from '../assets/interiors/delhi.jpg';
import maharashtraInterior from '../assets/interiors/maharashtra.jpg';
import karnatakaInterior from '../assets/interiors/karnataka.jpg';

export const PLAYLIST_ID = 'PLa0lLeBZ2zikvsewH6pnLwi0bzeht30-4';

export const REGIONS = [
  {
    id: 'haryana',
    name: 'Haryana',
    corporation: 'Haryana Roadways',
    badge: 'HR',
    livery: { primary: '#4E7A6B', secondary: '#C9A66B' },
    tint: null,
    playlistId: PLAYLIST_ID,
    busInteriorImage: haryanaInterior,
  },
  {
    id: 'punjab',
    name: 'Punjab',
    corporation: 'Punjab Roadways',
    badge: 'PB',
    livery: { primary: '#1B7A3D', secondary: '#FFFFFF' },
    tint: null,
    playlistId: PLAYLIST_ID,
    busInteriorImage: punjabInterior,
  },
  {
    id: 'rajasthan',
    name: 'Rajasthan',
    corporation: 'RSRTC',
    badge: 'RJ',
    livery: { primary: '#D6336C', secondary: '#6C757D' },
    tint: null,
    playlistId: PLAYLIST_ID,
    busInteriorImage: rajasthanInterior,
  },
  {
    id: 'up',
    name: 'Uttar Pradesh',
    corporation: 'UPSRTC',
    badge: 'UP',
    livery: { primary: '#FF7722', secondary: '#FFFFFF' },
    tint: null,
    playlistId: PLAYLIST_ID,
    busInteriorImage: upInterior,
  },
  {
    id: 'himachal',
    name: 'Himachal Pradesh',
    corporation: 'HRTC',
    badge: 'HP',
    livery: { primary: '#2E7D32', secondary: '#FFFFFF' },
    tint: null,
    playlistId: PLAYLIST_ID,
    busInteriorImage: himachalInterior,
  },
  {
    id: 'delhi',
    name: 'Delhi',
    corporation: 'DTC',
    badge: 'DL',
    livery: { primary: '#C1272D', secondary: '#2E7D32' },
    tint: null,
    playlistId: PLAYLIST_ID,
    busInteriorImage: delhiInterior,
  },
  {
    id: 'maharashtra',
    name: 'Maharashtra',
    corporation: 'MSRTC',
    badge: 'MH',
    livery: { primary: '#B5292F', secondary: '#F0E6D2' },
    tint: null,
    playlistId: PLAYLIST_ID,
    busInteriorImage: maharashtraInterior,
  },
  {
    id: 'karnataka',
    name: 'Karnataka',
    corporation: 'Karnataka SRTC',
    badge: 'KA',
    livery: { primary: '#1E88E5', secondary: '#FFFFFF' },
    tint: null,
    playlistId: PLAYLIST_ID,
    busInteriorImage: karnatakaInterior,
  },
];

export const DEFAULT_REGION_ID = 'haryana';

export const getRegionById = (id) =>
  REGIONS.find((r) => r.id === id) ?? REGIONS.find((r) => r.id === DEFAULT_REGION_ID);
