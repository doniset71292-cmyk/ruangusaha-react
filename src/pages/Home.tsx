import { IonContent, IonHeader, IonToolbar, IonButton, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonBadge, IonGrid, IonRow, IonCol } from '@ionic/react';
import { useContext } from 'react';
import { useHistory } from 'react-router-dom';
import { DataContext } from '../App';
import './Home.css';

export default function Home() {
  const { data } = useContext(DataContext);
  const history = useHistory();
  return (
    <>
      <IonHeader>
        <IonToolbar>
          <div className="header-wrap">
            <img src="assets/logo.png" className="header-logo" />
            <IonBadge color="success">● Aktif s/d 25 Des 2026</IonBadge>
          </div>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <h2>Halo, Boba Boba Bekasi 👋</h2>
        <p className="sub">Kamis, 26 Okt 2024 • Toko Boba Boba Bekasi</p>
        <IonGrid><IonRow>
          <IonCol><IonCard><IonCardHeader><IonCardSubtitle>🟠 Omset Hari Ini</IonCardSubtitle><IonCardTitle>Rp {data.omset.toLocaleString('id-ID')}</IonCardTitle><p style={{ color: '#00A651' }}>▲ 12% dari kemarin</p></IonCardHeader></IonCard></IonCol>
          <IonCol><IonCard><IonCardHeader><IonCardSubtitle>🟢 Untung Bersih</IonCardSubtitle><IonCardTitle style={{ color: '#00A651' }}>Rp {data.untung.toLocaleString('id-ID')}</IonCardTitle></IonCardHeader></IonCard></IonCol>
        </IonRow></IonGrid>
        <IonCard color="danger"><IonCardHeader><IonCardTitle>🔴 Stok Menipis - 3 Item</IonCardTitle><IonCardSubtitle>Gula 2kg, Boba 1kg, Cup 20pcs</IonCardSubtitle></IonCardHeader></IonCard>
        <IonGrid><IonRow>
          <IonCol><IonButton expand="block" fill="outline" onClick={() => history.push('/kasir')}>🧾<br />Kasir</IonButton></IonCol>
          <IonCol><IonButton expand="block" fill="outline" onClick={() => history.push('/stok')}>📦<br />Stok</IonButton></IonCol>
          <IonCol><IonButton expand="block" fill="outline">🍹<br />Menu</IonButton></IonCol>
        </IonRow></IonGrid>
        <IonButton expand="block" color="warning" onClick={() => history.push('/kasir')}>Kasir Sekarang →</IonButton>
      </IonContent>
    </>
  );
}