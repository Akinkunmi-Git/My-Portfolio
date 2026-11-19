import { smcMedical } from './case-studies/smc-medical.js'
import { tapplay } from './case-studies/tapplay.js'
import { tapplayLandingPage } from './case-studies/tapplay-landing-page.js'
import { namelessShop } from './case-studies/nameless-shop.js'
import { instapass } from './case-studies/instapass.js'
import { bellezaWorld } from './case-studies/belleza-world.js'
import { breadcrumbz } from './case-studies/breadcrumbz.js'
import { therightwayFoundation } from './case-studies/therightway-foundation.js'
import { kruzinConnect } from './case-studies/kruzin-connect.js'

/*
  Desktop icon positions come from the 1728 × 857 homepage frame.
  x = horizontal centre of the thumbnail, y = top of the thumbnail.
  Labels use "\n" where the design breaks onto two lines.
*/
export const DESKTOP_FRAME = { width: 1728, height: 857 }

export const projects = [
  { id: 'therightway-foundation', title: 'The RightWay Foundation', label: 'The RightWay\nFoundation', x: 1164.5, y: 114.5, caseStudy: therightwayFoundation },
  { id: 'nameless-shop', title: 'NamelessShop', label: 'NamelessShop', x: 622.5, y: 156.5, caseStudy: namelessShop },
  { id: 'smc-medical', title: 'SMC Medical Consultants', label: 'SMC Medical', x: 954.5, y: 220.5, caseStudy: smcMedical },
  { id: 'belleza-world', title: 'Belleza Detty December', label: 'Belleza Detty\nDecember', x: 845.5, y: 380.5, caseStudy: bellezaWorld },
  { id: 'tappplay-landing-page', title: 'TapPlay Landing Page', label: 'TapPlay\nLanding Page', x: 582, y: 342.5, caseStudy: tapplayLandingPage },
  { id: 'instapass', title: 'InstaPass', label: 'InstaPass', x: 1255, y: 332, caseStudy: instapass },
  { id: 'tappplay', title: 'TapPlay', label: 'TapPlay', x: 1064, y: 460, caseStudy: tapplay },
  { id: 'kruzin-connect', title: 'Kruzin Connect', label: 'Kruzin Connect', x: 471.5, y: 524, caseStudy: kruzinConnect },
  { id: 'breadcrumbz', title: 'Breadcrumbz', label: 'Breadcrumbz', x: 862, y: 552.5, caseStudy: breadcrumbz },
].map((project) => ({
  ...project,
  thumbnail: `/assets/desktop/${project.id}.webp`,
}))
