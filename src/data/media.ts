import shitoHeroJar from '../assets/images/shito_hero_jar_1798576252207.jpg';
import shitoShowcaseTable from '../assets/images/shito_showcase_table_1798576255185.jpg';
import shitoShowcaseSpices from '../assets/images/shito_showcase_spices_1798576254313.jpg';
import shitoShowcaseFeast from '../assets/images/shito_showcase_feast_1798576254546.jpg';
import shitoCompareHot from '../assets/images/shito_compare_hot_1798576254043.jpg';
import shitoBentoPour from '../assets/images/shito_bento_pour_1798576255087.jpg';

export interface ShowcaseStage {
  src: string;
  alt: string;
  title: string;
  sub: string;
}

export const PRODUCT_IMAGES = {
  heroJar: shitoHeroJar,
  showcaseTable: shitoShowcaseTable,
  showcaseSpices: shitoShowcaseSpices,
  showcaseFeast: shitoShowcaseFeast,
  compareHot: shitoCompareHot,
  bentoPour: shitoBentoPour,
};

export const SHOWCASE_STAGES: ShowcaseStage[] = [
  {
    src: shitoShowcaseTable,
    alt: 'Bowl of dark shito beside rice and beans waakye and fried sweet plantains',
    title: 'Rich & Savory',
    sub: 'Made to pair with waakye, fried plantain, and rice',
  },
  {
    src: shitoShowcaseSpices,
    alt: 'Fresh scotch bonnet peppers, ginger, garlic, star anise, cloves, and dried shrimp on slate',
    title: 'Whole Spices',
    sub: 'Ginger, garlic, pepper, clove, and smoked shrimp',
  },
  {
    src: shitoCompareHot,
    alt: 'Extra hot shito on a black spoon beside red scotch bonnet peppers',
    title: 'Real Pepper Heat',
    sub: 'Slowly fried in oil for steady, lasting warmth',
  },
  {
    src: shitoShowcaseFeast,
    alt: 'Glass jar of shito beside grilled tilapia, onions, lime, and fried plantain at dusk',
    title: 'For Every Meal',
    sub: 'From quick lunches to grilled fish dinners',
  },
];
