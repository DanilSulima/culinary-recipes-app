import { Network } from '@capacitor/network';

const BASE = 'https://www.themealdb.com/api/json/v1/1';

/* =========================
   TYPES
   ========================= */

export type MealListItem = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
};

export type MealDetails = MealListItem & {
  strCategory?: string;
  strArea?: string;
  strInstructions?: string;
  strYoutube?: string;
  strSource?: string;
  [key: string]: unknown; // strIngredient1..20, strMeasure1..20
};

/* =========================
   NETWORK GUARD
   ========================= */

async function ensureOnline() {
  const status = await Network.getStatus();
  if (!status.connected) {
    throw new Error('No internet connection');
  }
}

/* =========================
   FETCH HELPER
   ========================= */

async function getJson<T>(url: string): Promise<T> {
  await ensureOnline();

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP error ${res.status}`);
  }

  return res.json();
}

/* =========================
   API METHODS
   ========================= */

export async function searchByName(q: string): Promise<MealListItem[]> {
  const data = await getJson<{ meals: MealListItem[] | null }>(
    `${BASE}/search.php?s=${encodeURIComponent(q)}`
  );
  return data.meals ?? [];
}

export async function searchByIngredient(ing: string): Promise<MealListItem[]> {
  const data = await getJson<{ meals: MealListItem[] | null }>(
    `${BASE}/filter.php?i=${encodeURIComponent(ing)}`
  );
  return data.meals ?? [];
}

export async function getMealById(id: string): Promise<MealDetails | null> {
  const data = await getJson<{ meals: MealDetails[] | null }>(
    `${BASE}/lookup.php?i=${encodeURIComponent(id)}`
  );
  return data.meals?.[0] ?? null;
}

/* =========================
   INGREDIENTS PARSER
   ========================= */

export function extractIngredients(
  meal: MealDetails
): { name: string; measure: string }[] {
  const out: { name: string; measure: string }[] = [];

  for (let i = 1; i <= 20; i++) {
    const name = String(meal[`strIngredient${i}`] ?? '').trim();
    const measure = String(meal[`strMeasure${i}`] ?? '').trim();

    if (name) {
      out.push({ name, measure });
    }
  }

  return out;
}

/* =========================
   REAL RANDOM MEALS
   ========================= */

export async function getRandomMeals(
  count = 6
): Promise<MealListItem[]> {
  const results: MealListItem[] = [];
  const seen = new Set<string>();

  while (results.length < count) {
    const data = await getJson<{ meals: MealListItem[] }>(
      `${BASE}/random.php`
    );

    const meal = data.meals?.[0];
    if (!meal) continue;

    if (seen.has(meal.idMeal)) continue;

    seen.add(meal.idMeal);
    results.push(meal);
  }

  return results;
}
