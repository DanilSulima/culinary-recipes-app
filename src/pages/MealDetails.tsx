import React, { useEffect, useState } from 'react';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonImg,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonSpinner,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { RouteComponentProps } from 'react-router';
import { Share } from '@capacitor/share';

import { extractIngredients, getMealById, MealDetails } from '../api/meals';
import { addFavorite, isFavorite, removeFavorite } from '../storage/favorites';

type Props = RouteComponentProps<{ id: string }>;

const MealDetailsPage: React.FC<Props> = ({ match }) => {
  const id = match.params.id;

  const [meal, setMeal] = useState<MealDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [fav, setFav] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      setErr(null);
      setLoading(true);
      try {
        const m = await getMealById(id);
        setMeal(m);
        setFav(m ? await isFavorite(m.idMeal) : false);
      } catch (e: unknown) {
        setErr(e instanceof Error ? e.message : String(e));
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const toggleFav = async () => {
    if (!meal) return;

    if (fav) {
      await removeFavorite(meal.idMeal);
      setFav(false);
    } else {
      await addFavorite({
        idMeal: meal.idMeal,
        strMeal: meal.strMeal,
        strMealThumb: meal.strMealThumb,
      });
      setFav(true);
    }
  };

  const shareRecipe = async () => {
    if (!meal) return;

    // Якщо є source — супер. Якщо ні, спробуємо YouTube. Якщо ні — просто текст.
    const url =
      (meal as any).strSource ||
      meal.strYoutube ||
      `https://www.themealdb.com/meal/${meal.idMeal}`;

    await Share.share({
      title: meal.strMeal,
      text: `Рецепт: ${meal.strMeal}`,
      url,
      dialogTitle: 'Поділитися рецептом',
    });
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Recipe</IonTitle>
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

        {!loading && !meal && (
          <div className="page-padding">
            <IonText>Not found</IonText>
          </div>
        )}

        {meal && (
          <div className="page-padding">
            <div className="recipe-image">
              <IonImg src={meal.strMealThumb} />
            </div>

            <h2 style={{ marginTop: 8 }}>{meal.strMeal}</h2>

            <div className="recipe-actions">
              <IonButton onClick={toggleFav}>
                {fav ? 'Remove from favorites' : 'Add to favorites'}
              </IonButton>

              <IonButton color="medium" onClick={shareRecipe}>
                Share
              </IonButton>
            </div>

            <div className="section-title">Ingredients</div>
            <IonList>
              {extractIngredients(meal).map((x, idx) => (
                <IonItem key={idx}>
                  <IonLabel>
                    {x.name}
                    {x.measure ? ` — ${x.measure}` : ''}
                  </IonLabel>
                </IonItem>
              ))}
            </IonList>

            <div className="section-title">Instructions</div>
            <p className="recipe-instructions">{meal.strInstructions}</p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default MealDetailsPage;
