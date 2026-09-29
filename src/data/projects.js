import { smcMedical } from './case-studies/smc-medical.js'
import { tapplay } from './case-studies/tapplay.js'

/*
  Desktop icon positions come from the 1728 × 857 homepage frame.
  x = horizontal centre of the thumbnail, y = top of the thumbnail.
  Labels use "\n" where the design breaks onto two lines.
*/
export const DESKTOP_FRAME = { width: 1728, height: 857 }

export const projects = [
  { id: 'therightway-foundation', title: 'TheRightway Foundation', label: 'TheRightway\nFoundation', x: 1164.5, y: 114.5 },
  { id: 'nameless-shop', title: 'Nameless shop', label: 'Nameless shop', x: 622.5, y: 156.5 },
  { id: 'smc-medical', title: 'SMC Medical Consultants', label: 'SMC Medical', x: 954.5, y: 220.5, caseStudy: smcMedical },
  { id: 'belleza-world', title: 'Belleza World', label: 'Belleza World', x: 1255, y: 332 },
  { id: 'tappplay-landing-page', title: 'Tappplay Landing page', label: 'Tappplay\nLanding page', x: 582, y: 342.5 },
  { id: 'instapass', title: 'InstaPass', label: 'InstaPass', x: 845.5, y: 380.5 },
  { id: 'tappplay', title: 'Tapplay', label: 'Tappplay', x: 1064, y: 460, caseStudy: tapplay },
  { id: 'kruzin-connect', title: 'Kruzin Connect', label: 'Kruzin Connect', x: 471.5, y: 524 },
  { id: 'breadcrumbz', title: 'Breadcrumbz', label: 'Breadcrumbz', x: 862, y: 552.5 },
].map((project) => ({
  ...project,
  thumbnail: `/assets/desktop/${project.id}.webp`,
}))
