import React from 'react';
import {
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
  IonList, IonItem, IonThumbnail, IonImg, IonLabel, IonButton, IonText
} from '@ionic/react';
import { useIonViewWillEnter } from '@ionic/react';
import { useState } from 'react';
import { getFavorites, removeFavorite, FavMeal } from '../storage/favorites';

export default function Tab2() {
  const [items, setItems] = useState<FavMeal[]>([]);

  async function refresh() {
    setItems(await getFavorites());
  }

  useIonViewWillEnter(() => { refresh(); });

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Favorites</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonList>
          {items.map(m => (
            <IonItem key={m.idMeal} detail routerLink={`/meal/${m.idMeal}`}>
              <IonThumbnail slot="start">
                <IonImg src={m.strMealThumb} />
              </IonThumbnail>
              <IonLabel>{m.strMeal}</IonLabel>
              <IonButton
                slot="end"
                color="danger"
                onClick={async (e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  await removeFavorite(m.idMeal);
                  await refresh();
                }}
              >
                Remove
              </IonButton>
            </IonItem>
          ))}
        </IonList>

        {items.length === 0 && (
          <div style={{ padding: 16 }}>
            <IonText>No favorites yet</IonText>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
}
