import type { Recipe } from './types';
import picture from '../../assets/pasta-bolognese.png';

const recipe: Recipe = {
  id: 'pasta-bolognese',
  createdAt: '2026-08-29',
  prepTime: 15,
  totalTime: 45,
  origin: { en: 'Italy', tr: 'İtalya', es: 'Italia' },
  picture,
  servings: { default: 2, min: 1, max: 6 },
  spotifyTrackId: '7037bX3jdaUWUAXL12CHGy',
  ingredients: [
    {
      ingredientId: 'pasta',
      amount: 220,
      unit: 'g',
      name: {
        en: 'pasta',
        tr: 'makarna',
        es: 'pasta',
      },
    },
    {
      ingredientId: 'beef',
      amount: 250,
      unit: 'g',
      name: { en: 'ground beef', tr: 'kıyma', es: 'carne picada de ternera' },
    },
    {
      ingredientId: 'onion',
      amount: 0.5,
      unit: 'pcs',
      name: { en: 'onion', tr: 'soğan', es: 'cebolla' },
    },
    {
      ingredientId: 'carrot',
      amount: 1,
      unit: 'pcs',
      name: { en: 'small carrot', tr: 'küçük havuç', es: 'zanahoria pequeña' },
    },
    {
      ingredientId: 'tomato',
      amount: 300,
      unit: 'g',
      name: { en: 'tomato passata', tr: 'domates püresi', es: 'passata de tomate' },
    },
    {
      ingredientId: 'olive-oil',
      amount: 1,
      unit: 'tbsp',
      name: { en: 'olive oil', tr: 'zeytinyağı', es: 'aceite de oliva' },
    },
    {
      ingredientId: 'salt',
      amount: 0.75,
      unit: 'tsp',
      name: { en: 'fine salt, plus more for the pasta water', tr: 'ince tuz, makarna suyu için biraz daha', es: 'sal fina, y un poco más para el agua de la pasta' },
    },
    {
      ingredientId: 'black-pepper',
      amount: 0.5,
      unit: 'tsp',
      name: { en: 'black pepper', tr: 'karabiber', es: 'pimienta negra' },
    },
    {
      ingredientId: 'garlic',
      amount: 1,
      unit: 'pcs',
      optional: true,
      name: { en: 'garlic clove', tr: 'diş sarımsak', es: 'diente de ajo' },
    },
    {
      ingredientId: 'wine',
      amount: 60,
      unit: 'ml',
      optional: true,
      name: { en: 'red or white wine', tr: 'kırmızı veya beyaz şarap', es: 'vino tinto o blanco' },
    },
    {
      ingredientId: 'oregano',
      amount: 1,
      unit: 'tsp',
      optional: true,
      name: { en: 'dried oregano', tr: 'kuru kekik', es: 'orégano seco' },
    },
    {
      ingredientId: 'bay-leaf',
      amount: 1,
      unit: 'pcs',
      optional: true,
      name: { en: 'bay leaf', tr: 'defne yaprağı', es: 'hoja de laurel' },
    },
    {
      ingredientId: 'parmesan',
      amount: 20,
      unit: 'g',
      optional: true,
      name: { en: 'Parmesan, finely grated', tr: 'ince rendelenmiş Parmesan', es: 'parmesano, finamente rallado' },
    },
  ],
  steps: [
    {
      ingredients: [{ ingredient: 8 }, { ingredient: 2 }, { ingredient: 3 }],
      amounts: { garlic: { ingredient: 8 }, onion: { ingredient: 2 }, carrot: { ingredient: 3 } },
      text: {
        en: 'Finely chop the onion ({amount:onion}) and carrot ({amount:carrot}). If using garlic ({amount:garlic}), finely chop it too.',
        tr: 'Soğanı ({amount:onion}) ve havucu ({amount:carrot}) ince ince doğrayın. Sarımsak ({amount:garlic}) kullanıyorsanız onu da ince doğrayın.',
        es: 'Pica muy fina la cebolla ({amount:onion}) y la zanahoria ({amount:carrot}). Si usas ajo ({amount:garlic}), pícalo también.',
      },
    },
    {
      ingredients: [{ ingredient: 2 }, { ingredient: 3 }, { ingredient: 6, portion: 'divided' }, { ingredient: 5 }],
      amounts: { onion: { ingredient: 2 }, carrot: { ingredient: 3 }, salt: { ingredient: 6 }, oil: { ingredient: 5 } },
      text: {
        en: 'Measure out the salt ({amount:salt}) for the sauce. Heat the olive oil ({amount:oil}) in a wide pan over medium heat. Add the onion ({amount:onion}), carrot ({amount:carrot}), and some of that salt. Cook for 8-10 minutes, stirring now and then, until very soft but not browned.',
        tr: 'Sos için tuzu ({amount:salt}) ölçün. Zeytinyağını ({amount:oil}) geniş bir tavada orta ateşte ısıtın. Soğanı ({amount:onion}), havucu ({amount:carrot}) ve ölçtüğünüz tuzun bir kısmını ekleyin. Ara sıra karıştırarak iyice yumuşayana ancak kızarmayana kadar 8-10 dakika pişirin.',
        es: 'Mide la sal ({amount:salt}) para la salsa. Calienta el aceite de oliva ({amount:oil}) en una sartén amplia a fuego medio. Añade la cebolla ({amount:onion}), la zanahoria ({amount:carrot}) y parte de esa sal. Cocina 8-10 minutos, removiendo de vez en cuando, hasta que quede muy tierno sin dorarse.',
      },
    },
    {
      ingredients: [{ ingredient: 1 }, { ingredient: 8 }],
      amounts: { beef: { ingredient: 1 }, garlic: { ingredient: 8 } },
      text: {
        en: 'Raise the heat slightly, add the ground beef ({amount:beef}) and garlic ({amount:garlic}) if using, then break the beef up with a spatula. Cook until it loses its raw color and browns a little. To develop good color and flavor, do not stir too often: break up the beef, let it cook for 1-2 minutes, then stir and repeat.',
        tr: 'Ateşi biraz yükseltin, kıymayı ({amount:beef}) ve kullanıyorsanız sarımsağı ({amount:garlic}) ekleyin, ardından kıymayı spatulayla ufalayın. Çiğ rengi kaybolup hafifçe kızarana kadar pişirin. İyi bir renk ve lezzet için çok sık karıştırmayın: kıymayı ufalayın, 1-2 dakika pişmeye bırakın, sonra karıştırıp tekrarlayın.',
        es: 'Sube un poco el fuego, añade la carne picada ({amount:beef}) y, si lo usas, el ajo ({amount:garlic}) y desmenúzala con una espátula. Cocina hasta que pierda el color crudo y se dore un poco. Para que se dore bien y tenga sabor, no remuevas demasiado. Rompe la carne y deja que se cocine 1-2 minutos antes de remover y repetir.',
      },
    },
    {
      ingredients: [{ ingredient: 9 }, { ingredient: 4 }, { ingredient: 7 }, { ingredient: 10 }, { ingredient: 11 }, { ingredient: 6, portion: 'remaining' }],
      amounts: { wine: { ingredient: 9 }, tomato: { ingredient: 4 }, pepper: { ingredient: 7 }, oregano: { ingredient: 10 }, bay: { ingredient: 11 } },
      text: {
        en: 'If using wine ({amount:wine}), pour it in and let it bubble for 1-2 minutes until nearly evaporated. Add the passata ({amount:tomato}), pepper ({amount:pepper}), remaining salt, and the oregano ({amount:oregano}) or bay leaf ({amount:bay}) if using.',
        tr: 'Şarap ({amount:wine}) kullanıyorsanız ekleyin ve neredeyse tamamen buharlaşana kadar 1-2 dakika kaynatın. Domates püresini ({amount:tomato}), karabiberi ({amount:pepper}), kalan tuzu ve kullanıyorsanız kekik ({amount:oregano}) veya defne yaprağını ({amount:bay}) ekleyin.',
        es: 'Si usas vino ({amount:wine}), añádelo y deja que hierva 1-2 minutos, hasta que se evapore casi por completo. Incorpora la passata ({amount:tomato}), la pimienta ({amount:pepper}), el resto de la sal y el orégano ({amount:oregano}) o laurel ({amount:bay}) si los usas.',
      },
    },
    {
      ingredients: [],
      text: {
        en: 'Simmer over low to medium-low heat for 20-30 minutes, stirring occasionally. If you would like to cook it longer, even better: it can simmer gently for 2-3 hours. Taste and adjust the salt.',
        tr: 'Kısık ile orta-kısık ateş arasında, ara sıra karıştırarak 20-30 dakika pişirin. Daha uzun pişirmek isterseniz daha da iyi olur: sos 2-3 saat kısık ateşte rahatlıkla pişebilir. Tadına bakıp tuzunu ayarlayın.',
        es: 'Cocina a fuego bajo o medio-bajo durante 20-30 minutos, removiendo de vez en cuando. Si quieres cocinarlo más, incluso mejor. Puede estar 2-3 horas perfectamente a fuego lento. Prueba y ajusta la sal.',
      },
    },
    {
      ingredients: [{ ingredient: 0 }],
      amounts: { pastaWater: { amount: 1, unit: 'cup' }, pasta: { ingredient: 0 } },
      text: {
        en: 'Near the end of the simmering time, cook the pasta ({amount:pasta}) in well-salted boiling water until just al dente. Reserve {amount:pastaWater} of the cooking water, then drain.',
        tr: 'Sosun pişmesinin sonlarına doğru makarnayı ({amount:pasta}) bol tuzlu kaynar suda tam al dente kıvamına gelene kadar haşlayın. {amount:pastaWater} haşlama suyunu ayırın, ardından süzün.',
        es: 'Hacia el final de la cocción de la salsa, cuece la pasta ({amount:pasta}) en abundante agua hirviendo con sal hasta que quede al dente. Reserva {amount:pastaWater} del agua de cocción y escúrrela.',
      },
    },
    {
      ingredients: [{ ingredient: 0 }, { ingredient: 12 }],
      amounts: { pasta: { ingredient: 0 }, parmesan: { ingredient: 12 } },
      text: {
        en: 'Toss the cooked pasta ({amount:pasta} before cooking) with the ragù in the pan for 1 minute, loosening with a little reserved pasta water if needed. Finish with Parmesan ({amount:parmesan}).',
        tr: 'Makarnayı ({amount:pasta}, haşlamadan önceki miktar) ragù sosuyla tavada 1 dakika karıştırın, gerekirse ayırdığınız makarna suyundan biraz ekleyin. Parmesanla ({amount:parmesan}) bitirin.',
        es: 'Mezcla la pasta ({amount:pasta} antes de cocer) con el ragú en la sartén durante 1 minuto, añadiendo un poco del agua reservada si hace falta. Termina con parmesano ({amount:parmesan}).',
      },
    },
  ],
  translations: {
    en: {
      slug: 'pasta-bolognese',
      title: 'Pasta Bolognese',
      indexSummary: 'A rich beef and tomato ragù tossed with pasta and Parmesan.',
      summary: 'A flexible pasta Bolognese with a softened onion and carrot base, well-browned beef, and tomato passata.',
    },
    tr: {
      slug: 'bolonez-makarna',
      title: 'Bolonez Soslu Makarna',
      indexSummary: 'Kıymalı domates ragù sosu ve Parmesanla hazırlanan doyurucu bir makarna.',
      summary: 'Yumuşamış soğan ve havuç tabanı, iyice kızarmış kıyma ve domates püresiyle hazırlanan esnek bir Bolonez makarna.',
    },
    es: {
      slug: 'pasta-bolonesa',
      title: 'Pasta boloñesa',
      indexSummary: 'Un rico ragú de carne y tomate mezclado con pasta y parmesano.',
      summary: 'Una boloñesa sencilla para entre semana, con cebolla y zanahoria bien pochadas, carne dorada y passata de tomate.',
    },
  },
};

export default recipe;
