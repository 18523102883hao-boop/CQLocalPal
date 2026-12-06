const commons = 'https://commons.wikimedia.org/wiki/File:';

export const tourPhotos = [
  { file: 'liziba', height: 641, caption: { en: 'Liziba · Line 2 through the building', zh: '李子坝 · 轨道交通 2 号线穿楼' }, author: 'Chen Hualin', license: '4.0', source: commons + 'A_train_of_Chongqing_Rail_Transit_Line_2_coming_through_a_residential_building_at_Liziba.jpg' },
  { file: 'hongyadong', height: 720, caption: { en: 'Hongyadong after dark', zh: '夜幕下的洪崖洞' }, author: 'Youyiy33', license: '4.0', source: commons + 'Hongyadong_in_Chongqing.jpg' },
  { file: 'natural-bridges', height: 720, caption: { en: 'Three Natural Bridges · Tianfu Post House in the valley', zh: '天生三桥 · 谷底的天福官驿' }, author: 'RoyalCathayan', license: '4.0', source: commons + 'Three_Natural_Bridges.jpg' },
  { file: 'fairy-mountain', height: 638, caption: { en: 'Fairy Mountain · forested hills', zh: '仙女山 · 林海暮色' }, author: '杨志强Zhiqiang', license: '3.0', source: commons + encodeURIComponent('重庆武隆仙女山_-_panoramio_(1).jpg') },
];

export function photosForTour(slug: string) {
  switch (slug) {
    case 'chongqing-city-one-day': return tourPhotos.slice(0, 2);
    case 'chongqing-wulong-two-days': return tourPhotos;
    default: return [];
  }
}
