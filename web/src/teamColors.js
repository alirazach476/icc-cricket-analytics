// Kit-style accent colours for the scoreboard (decoration only; flags carry the identity).
const C = {
  India: '#1e6bd6', Australia: '#f2b600', England: '#c8102e', Pakistan: '#0b6b3a', 'South Africa': '#1a9b5a',
  'New Zealand': '#8b95a7', 'Sri Lanka': '#1d4e9e', Bangladesh: '#0e7c4a', Afghanistan: '#2b6cb0', 'West Indies': '#8a1f45',
  Zimbabwe: '#d62828', Ireland: '#1aa34a', Scotland: '#2a5db0', Netherlands: '#f97316', Namibia: '#2a5db0', Nepal: '#c8102e',
  Oman: '#c8102e', 'United Arab Emirates': '#0a8f4e', 'United States of America': '#2d4fa3', Canada: '#d80621', Kenya: '#b91c1c',
  Bermuda: '#d62828', 'Papua New Guinea': '#c8102e', 'Hong Kong': '#de2910', Italy: '#1b5bd8', Uganda: '#e6c200',
}
export const teamColor = (name, fallback = '#4c8dff') => C[name] || fallback

// [shirt, trim] of each side's coloured (ODI / T20) playing kit, for the line-up silhouettes
const KIT = {
  India: ['#1f5fd1', '#f58220'], Pakistan: ['#0b7a3e', '#a3e635'], Australia: ['#f4c300', '#0b5d3b'], England: ['#1d4fb8', '#c8102e'],
  'South Africa': ['#0b7a3e', '#ffb81c'], 'New Zealand': ['#1c1c1c', '#9ca3af'], 'Sri Lanka': ['#1d4ed8', '#f5c400'], Bangladesh: ['#0b7a3e', '#d62828'],
  Afghanistan: ['#1d4ed8', '#d62828'], 'West Indies': ['#7b1c3a', '#f5c400'], Zimbabwe: ['#d62828', '#f5c400'], Ireland: ['#16a34a', '#ffffff'],
  Scotland: ['#5b2a86', '#ffffff'], Netherlands: ['#f97316', '#1e3a8a'], Namibia: ['#1d4ed8', '#d62828'], Nepal: ['#1d4ed8', '#d62828'],
  Oman: ['#d62828', '#0b7a3e'], 'United Arab Emirates': ['#c8102e', '#0b7a3e'], 'United States of America': ['#1e3a8a', '#d62828'], Canada: ['#d62828', '#ffffff'],
  Kenya: ['#0b7a3e', '#d62828'], Bermuda: ['#1d4ed8', '#d62828'], 'Papua New Guinea': ['#c8102e', '#f5c400'], 'Hong Kong': ['#d62828', '#ffffff'],
  Italy: ['#1d4ed8', '#ffffff'], Uganda: ['#f5c400', '#1c1c1c'], 'East Africa': ['#0b7a3e', '#f5c400'],
}
export const teamKit = (name) => KIT[name] || [teamColor(name, '#5b6b80'), '#ffffff']
