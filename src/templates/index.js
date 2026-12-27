import Scholar from './Scholar.jsx'
import Spine, { SpineDecor } from './Spine.jsx'
import Blueprint, { BlueprintDecor } from './Blueprint.jsx'
import { Heritage, HeritageDecor, Bloom, BloomDecor } from './Centered.jsx'
import Arc, { ArcDecor } from './Arc.jsx'

// pad: [top, right, bottom, left] in page pixels
export const templates = [
  { id: 'scholar', colors: ['#2b3a55', '#2b3a55'], font: 'var(--font-serif)', align: 'center', name: 'Scholar', Component: Scholar, pad: [64, 64, 64, 64] },
  { id: 'spine', colors: ['#1f4d46', '#1f4d46'], font: 'var(--font-serif)', align: 'left', name: 'Spine', Component: Spine, Decor: SpineDecor, pad: [64, 56, 64, 226] },
  { id: 'blueprint', colors: ['#1b4f8a', '#1b4f8a'], font: 'var(--font-sans)', align: 'left', name: 'Blueprint', Component: Blueprint, Decor: BlueprintDecor, pad: [72, 72, 72, 72] },
  { id: 'heritage', colors: ['#16284a', '#a8842c'], font: 'var(--font-serif)', align: 'center', name: 'Heritage', Component: Heritage, Decor: HeritageDecor, pad: [80, 80, 80, 80] },
  { id: 'arc', colors: ['#b4232c', '#b4232c'], font: 'var(--font-sans)', align: 'left', name: 'Arc', Component: Arc, Decor: ArcDecor, pad: [230, 64, 64, 64] },
  { id: 'bloom', colors: ['#8c4a58', '#6f8062'], font: 'var(--font-serif)', align: 'center', name: 'Bloom', Component: Bloom, Decor: BloomDecor, pad: [72, 72, 72, 72] },
]
