import { profile } from '../data/profile'

// Every object on the desk and the page it opens. box is where it sits in the 1600 x 900 room: x, y, width, height.
// tall is the same for the 800 x 1300 room on phones.
// pill is how far down the label sits inside the box, in percent.
export const places = [
  { id: 'projects', to: '/projects', name: 'Projects', box: [480, 246, 640, 404], pill: null, tall: { box: [32, 370, 736, 465], pill: null } },
  { id: 'about', to: '/about', name: 'About me', box: [1150, 160, 264, 172], pill: -6, tall: { box: [370, 120, 270, 175], pill: -8 } },
  { id: 'awards', to: '/awards', name: 'Awards', box: [1418, 222, 134, 112], pill: -32, tall: { box: [643, 182, 134, 112], pill: -38 } },
  { id: 'apps', to: '/apps', name: 'Apps', box: [1110, 556, 104, 162], pill: -8, tall: { box: [258, 915, 114, 235], pill: 78 } },
  { id: 'teaching', to: '/teaching', name: 'Teaching', box: [1240, 462, 108, 262], pill: -5, tall: { box: [415, 830, 120, 320], pill: 83 } },
  { id: 'contact', to: '/contact', name: 'Contact', box: [1356, 560, 144, 162], pill: 10, tall: { box: [580, 960, 170, 190], pill: 71 } },
  { id: 'experience', to: '/experience', name: 'Experience', box: [60, 814, 420, 86], pill: 40, tall: { box: [20, 1165, 240, 135], pill: 38 } },
  { id: 'skills', to: '/skills', name: 'Skills', box: [590, 814, 420, 86], pill: 40, tall: { box: [280, 1165, 240, 135], pill: 38 } },
  { id: 'cv', href: profile.resumePath, name: 'My CV', box: [1120, 814, 420, 86], pill: 40, tall: { box: [540, 1165, 240, 135], pill: 38 } },
]

export const menu = ['projects', 'experience', 'skills', 'awards', 'teaching', 'about', 'contact'].map((id) => places.find((p) => p.id === id))
