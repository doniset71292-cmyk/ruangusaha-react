import { IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonCard, IonItem, IonLabel, IonBadge } from '@ionic/react';
import { useContext } from 'react';
import { DataContext } from '../App';

export default function Stok() {
  const { data } = useContext(DataContext);
  return (
    <>
      <IonHeader><IonToolbar><IonButtons slot="start"><IonBackButton defaultHref="/home" /></IonButtons><IonTitle>Stok Bahan</IonTitle></IonToolbar></IonHeader>
      <IonContent className="ion-padding">
        {data.bahan.map((b: any, i: number) => (
          <IonCard key={i}><IonItem><IonLabel><h2>{b.nama}</h2><p>Sisa {b.stok}</p></IonLabel><IonBadge color={b.color}>{b.status}</IonBadge></IonItem></IonCard>
        ))}
      </IonContent>
    </>
  );
}