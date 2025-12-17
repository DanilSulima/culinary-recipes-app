import React, { useEffect, useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonList,
  IonItem,
  IonSpinner,
  IonText,
} from '@ionic/react';
import {
  searchByIngredient,
  searchByName,
  getRandomMeals,
  MealListItem,
} from '../api/meals';


const Tab1: React.FC = () => {
  const [mode, setMode] = useState<'name' | 'ingredient'>('name');
  const [q, setQ] = useState('');
  const [items, setItems] = useState<MealListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

useEffect(() => {
  (async () => {
    setLoading(true);
    try {
      const randomMeals = await getRandomMeals(6);
      setItems(randomMeals);
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  })();
}, []);


  async function runSearch(val: string) {
    setErr(null);
    setLoading(true);
    try {
      const v = val.trim();
      if (!v) {
        setItems([]);
        return;
      }
      setItems(
        mode === 'name'
          ? await searchByName(v)
          : await searchByIngredient(v)
      );
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Recipes</IonTitle>
        </IonToolbar>

        <IonToolbar>
          <IonSegment
            value={mode}
            onIonChange={(e) => setMode(e.detail.value as any)}
          >
            <IonSegmentButton value="name">
              <IonLabel>By name</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="ingredient">
              <IonLabel>By ingredient</IonLabel>
            </IonSegmentButton>
          </IonSegment>
        </IonToolbar>

        <IonToolbar>
          <IonSearchbar
            value={q}
            placeholder={
              mode === 'name'
                ? 'Search by recipe name…'
                : 'Search by ingredient…'
            }
            debounce={400}
            onIonInput={(e) => setQ(e.detail.value ?? '')}
            onIonChange={(e) => runSearch(e.detail.value ?? '')}
          />
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        {loading && (
          <div className="page-padding">
            <IonSpinner />
          </div>
        )}

        {err && (
          <div className="page-padding">
            <IonText color="danger">{err}</IonText>
          </div>
        )}

        <IonList>
          {items.map((m) => (
            <IonItem
              key={m.idMeal}
              routerLink={`/meal/${m.idMeal}`}
              detail
            >
              <div className="recipe-card">
                <div className="recipe-thumb">
                  <img src={m.strMealThumb} alt={m.strMeal} />
                </div>
                <div className="recipe-title">{m.strMeal}</div>
              </div>
            </IonItem>
          ))}
        </IonList>

        {!loading && items.length === 0 && q.trim() && (
          <div className="empty-text">No results found</div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
