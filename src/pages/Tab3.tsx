import React, { useEffect, useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonToggle,
} from '@ionic/react';

const Tab3: React.FC = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const isDark = document.body.classList.contains('dark');
    setDark(isDark);
  }, []);

  const toggleDark = (checked: boolean) => {
    setDark(checked);
    document.body.classList.toggle('dark', checked);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Про застосунок</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonCard className="about-card">
          <IonCardHeader>
            <IonCardTitle>Culinary Recipes</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            Застосунок для пошуку, перегляду та збереження кулінарних рецептів
            з використанням відкритого API TheMealDB.
          </IonCardContent>
        </IonCard>

        <IonCard className="about-card">
          <IonCardHeader>
            <IonCardTitle>Налаштування</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonItem lines="none">
              <IonLabel>🌙 Dark mode</IonLabel>
              <IonToggle
                checked={dark}
                onIonChange={(e) => toggleDark(e.detail.checked)}
              />
            </IonItem>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Tab3;
