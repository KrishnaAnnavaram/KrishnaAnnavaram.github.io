/** Photos in public/images/life. Each exists as .webp and .jpg, metadata removed. */
export interface LifePhoto {
  src: string
  alt: string
  caption: string
  w: number
  h: number
}

const p = (name: string, caption: string, alt: string, w = 1000, h = 1250): LifePhoto => ({
  src: `/images/life/${name}`, caption, alt, w, h,
})

export const life = {
  graduation: p('graduation', 'Master’s, done', 'Krishna in a graduation cap and gown, holding a University of North Texas diploma folder'),
  walk: p('sunset-walk', 'Denton, 7:46 pm', 'Krishna seen from behind, walking along a rooftop car park at sunset'),
  teaching: p('teaching', 'Explaining things', 'Krishna presenting in front of a projected slide, hands mid-gesture', 960, 1200),
  hornbill: p('hornbill', 'Made a friend', 'Krishna smiling beside a large dark bird with a red crest on a branch'),
  portrait: { src: '/images/profile/portrait-studio', alt: 'Krishna Annavaram in a navy suit and red tie', caption: 'At work', w: 800, h: 1000 } as LifePhoto,
  stockyards: p('stockyards', 'Fort Worth', 'Krishna leaning on an old carriage under a Fort Worth Stock Yards sign'),
  sanAntonio: p('san-antonio', 'San Antonio in July', 'Krishna smiling in a blue palm-print shirt under green trees'),
  gulf: p('gulf-sunset', 'Sunset on the Texas coast', 'Orange sunset over calm, dark water', 1280, 960),
  austin: p('austin', 'Austin', 'Downtown Austin and an arched bridge across the river', 1280, 960),
  capitol: p('capitol', 'Look up', 'The inside of the Texas Capitol dome, seen from directly below'),
  mandir: p('mandir', 'A quiet afternoon', 'White marble temple at the top of a wide flight of steps', 1280, 960),
}

export const wall: LifePhoto[] = [
  life.hornbill, life.gulf, life.graduation, life.stockyards, life.austin,
  life.capitol, life.sanAntonio, life.mandir, life.walk,
]
