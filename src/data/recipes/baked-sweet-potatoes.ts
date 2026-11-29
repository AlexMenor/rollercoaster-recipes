import type { Recipe } from './types';
import picture from '../../assets/baked-sweet-potatoes.png';

const recipe: Recipe = {
  id: 'baked-sweet-potatoes',
  createdAt: '2026-08-29',
  prepTime: 5,
  totalTime: 50,
  cooking: {
    method: 'oven',
    temperatureC: 190,
    timing: { kind: 'duration', minutes: 45, approximate: true },
  },
  picture,
  servings: { default: 2, min: 1, max: 6 },
  spotifyTrackId: '7xB3hSztVbX6xFvQqEGKud',
  ingredients: [
    {
      ingredientId: 'sweet-potato',
      amount: 1,
      unit: 'pcs',
      name: { en: 'medium sweet potato', tr: 'orta boy tatlı patates', es: 'boniato mediano' },
    },
    {
      ingredientId: 'olive-oil',
      amount: 1,
      unit: 'tbsp',
      name: { en: 'olive oil', tr: 'zeytinyağı', es: 'aceite de oliva' },
    },
    {
      ingredientId: 'salt',
      amount: 1,
      unit: 'pinch',
      name: { en: 'salt', tr: 'tuz', es: 'sal' },
    },
    {
      ingredientId: 'black-pepper',
      amount: 1,
      unit: 'pinch',
      name: { en: 'black pepper', tr: 'karabiber', es: 'pimienta negra' },
    },
  ],
  steps: [
    {
      ingredients: [{ ingredient: 0 }],
      amounts: { potato: { ingredient: 0 } },
      text: {
        en: 'Heat the oven to 190°C. Line a baking tray with baking paper. Wash the sweet potato ({amount:potato}) and cut it in half lengthwise.',
        tr: 'Fırını 190°C’ye ısıtın. Bir fırın tepsisini yağlı kağıtla kaplayın. Tatlı patatesi ({amount:potato}) yıkayıp boylamasına ikiye kesin.',
        es: 'Precalienta el horno a 190 °C. Forra una bandeja con papel de horno. Lava el boniato ({amount:potato}) y córtalo por la mitad a lo largo.',
      },
    },
    {
      ingredients: [{ ingredient: 1 }, { ingredient: 2 }, { ingredient: 3 }],
      amounts: { oil: { ingredient: 1 }, salt: { ingredient: 2 }, pepper: { ingredient: 3 } },
      text: {
        en: 'Divide the olive oil ({amount:oil}), salt ({amount:salt}), and black pepper ({amount:pepper}) between all the halves. Rub the exposed flesh with the oil, covering every cut surface, then season.',
        tr: 'Zeytinyağını ({amount:oil}), tuzu ({amount:salt}) ve karabiberi ({amount:pepper}) tüm yarımlar arasında paylaştırın. Açıkta kalan etli kısımları, kesik yüzeylerin tamamını kaplayacak şekilde yağla ovun, ardından tuz ve karabiber serpin.',
        es: 'Reparte el aceite de oliva ({amount:oil}), la sal ({amount:salt}) y la pimienta negra ({amount:pepper}) entre todas las mitades. Unta la pulpa con el aceite, cubriendo toda la superficie cortada, y después sazona.',
      },
    },
    {
      ingredients: [],
      text: {
        en: 'Place the halves cut-side down on the lined tray, with the flesh touching the paper. Bake for about 45 minutes, until tender when pierced with a knife.',
        tr: 'Yarımları etli kısımları kağıda değecek şekilde, kesik yüzleri aşağı bakacak biçimde tepsiye koyun. Bıçakla kolayca delininceye kadar yaklaşık 45 dakika pişirin.',
        es: 'Coloca las mitades con la parte cortada hacia abajo sobre la bandeja forrada, con la pulpa tocando el papel. Hornea unos 45 minutos, hasta que estén tiernas al pincharlas con un cuchillo.',
      },
    },
  ],
  translations: {
    en: {
      slug: 'baked-sweet-potatoes',
      title: 'Baked Sweet Potato',
      indexSummary: 'A tender oven-baked sweet potato with olive oil, salt, and black pepper.',
      summary: 'An easy two-serving side, with one sweet potato baked cut-side down until soft and naturally sweet.',
    },
    tr: {
      slug: 'firinda-tatli-patates',
      title: 'Fırında Tatlı Patates',
      indexSummary: 'Zeytinyağı, tuz ve karabiberle fırınlanmış yumuşacık bir tatlı patates.',
      summary: 'Kesik yüzü aşağı gelecek şekilde pişirilerek yumuşacık ve doğal olarak tatlı hale gelen, tek tatlı patatesle hazırlanan iki kişilik kolay bir tarif.',
    },
    es: {
      slug: 'boniatos-al-horno',
      title: 'Boniato al horno',
      indexSummary: 'Un boniato tierno al horno con aceite de oliva, sal y pimienta negra.',
      summary: 'Una guarnición fácil para dos, con un solo boniato horneado boca abajo hasta que quede tierno y naturalmente dulce.',
    },
  },
};

export default recipe;
