import { Preferences } from '@capacitor/preferences';

const KEY = 'favorites_v1';

export type FavMeal = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
};

export async function getFavorites(): Promise<FavMeal[]> {
  const { value } = await Preferences.get({ key: KEY });
  if (!value) return [];
  try { return JSON.parse(value) as FavMeal[]; } catch { return []; }
}

export async function isFavorite(idMeal: string): Promise<boolean> {
  const favs = await getFavorites();
  return favs.some(x => x.idMeal === idMeal);
}

export async function addFavorite(meal: FavMeal): Promise<void> {
  const favs = await getFavorites();
  if (favs.some(x => x.idMeal === meal.idMeal)) return;
  favs.unshift(meal);
  await Preferences.set({ key: KEY, value: JSON.stringify(favs) });
}

export async function removeFavorite(idMeal: string): Promise<void> {
  const favs = await getFavorites();
  const next = favs.filter(x => x.idMeal !== idMeal);
  await Preferences.set({ key: KEY, value: JSON.stringify(next) });
}
