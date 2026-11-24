import bakingPowder from '../assets/ingredients/baking-powder.png';
import bakingSoda from '../assets/ingredients/baking-soda.png';
import bayLeaf from '../assets/ingredients/bay-leaf.png';
import beef from '../assets/ingredients/beef.png';
import bellPepper from '../assets/ingredients/bell-pepper.png';
import blackOlives from '../assets/ingredients/black-olives.png';
import blackPepper from '../assets/ingredients/black-pepper.png';
import bread from '../assets/ingredients/bread.png';
import butter from '../assets/ingredients/butter.png';
import buttermilk from '../assets/ingredients/buttermilk.png';
import carrot from '../assets/ingredients/carrot.png';
import chicken from '../assets/ingredients/chicken.png';
import chili from '../assets/ingredients/chili.png';
import cinnamon from '../assets/ingredients/cinnamon.png';
import creamCheese from '../assets/ingredients/cream-cheese.png';
import cumin from '../assets/ingredients/cumin.png';
import egg from '../assets/ingredients/egg.png';
import eggplant from '../assets/ingredients/eggplant.png';
import flour from '../assets/ingredients/flour.png';
import garlic from '../assets/ingredients/garlic.png';
import greenOlives from '../assets/ingredients/green-olives.png';
import honey from '../assets/ingredients/honey.png';
import lemon from '../assets/ingredients/lemon.png';
import mapleSyrup from '../assets/ingredients/maple-syrup.png';
import milk from '../assets/ingredients/milk.png';
import oats from '../assets/ingredients/oats.png';
import oliveOil from '../assets/ingredients/olive-oil.png';
import onion from '../assets/ingredients/onion.png';
import orange from '../assets/ingredients/orange.png';
import oregano from '../assets/ingredients/oregano.png';
import paprika from '../assets/ingredients/paprika.png';
import parmesan from '../assets/ingredients/parmesan.png';
import parsley from '../assets/ingredients/parsley.png';
import pasta from '../assets/ingredients/pasta.png';
import pomegranate from '../assets/ingredients/pomegranate.png';
import potato from '../assets/ingredients/potato.png';
import redOnion from '../assets/ingredients/red-onion.png';
import rice from '../assets/ingredients/rice.png';
import salt from '../assets/ingredients/salt.png';
import sugar from '../assets/ingredients/sugar.png';
import sweetPotato from '../assets/ingredients/sweet-potato.png';
import tomato from '../assets/ingredients/tomato.png';
import vanillaExtract from '../assets/ingredients/vanilla-extract.png';
import vanillaSugar from '../assets/ingredients/vanilla-sugar.png';
import vegetableOil from '../assets/ingredients/vegetable-oil.png';
import vinegar from '../assets/ingredients/vinegar.png';
import walnut from '../assets/ingredients/walnut.png';
import water from '../assets/ingredients/water.png';
import wine from '../assets/ingredients/wine.png';
import yogurt from '../assets/ingredients/yogurt.png';
import zucchini from '../assets/ingredients/zucchini.png';

/** One source illustration per ingredient, independent of recipe and locale. */
export const ingredientIcons = {
  'baking-powder': bakingPowder,
  'baking-soda': bakingSoda,
  'bay-leaf': bayLeaf,
  'beef': beef,
  'bell-pepper': bellPepper,
  'black-olives': blackOlives,
  'black-pepper': blackPepper,
  'bread': bread,
  'butter': butter,
  'buttermilk': buttermilk,
  'carrot': carrot,
  'chicken': chicken,
  'chili': chili,
  'cinnamon': cinnamon,
  'cream-cheese': creamCheese,
  'cumin': cumin,
  'egg': egg,
  'eggplant': eggplant,
  'flour': flour,
  'garlic': garlic,
  'green-olives': greenOlives,
  'honey': honey,
  'lemon': lemon,
  'maple-syrup': mapleSyrup,
  'milk': milk,
  'oats': oats,
  'olive-oil': oliveOil,
  'onion': onion,
  'orange': orange,
  'oregano': oregano,
  'paprika': paprika,
  'parmesan': parmesan,
  'parsley': parsley,
  'pasta': pasta,
  'pomegranate': pomegranate,
  'potato': potato,
  'red-onion': redOnion,
  'rice': rice,
  'salt': salt,
  'sugar': sugar,
  'sweet-potato': sweetPotato,
  'tomato': tomato,
  'vanilla-extract': vanillaExtract,
  'vanilla-sugar': vanillaSugar,
  'vegetable-oil': vegetableOil,
  'vinegar': vinegar,
  'walnut': walnut,
  'water': water,
  'wine': wine,
  'yogurt': yogurt,
  'zucchini': zucchini,
} satisfies Record<string, ImageMetadata>;

export type IngredientId = keyof typeof ingredientIcons;
