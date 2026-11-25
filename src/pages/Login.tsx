import { IonContent, IonInput, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem } from '@ionic/react';
import { useState, useContext } from 'react';
import { useHistory } from 'react-router-dom';
import { DataContext } from '../App';
import './Login.css';

export default function Login() {
  const { data, setData } = useContext(DataContext);
  const [hp, setHp] = useState('08123456789');
  const [pw, setPw] = useState('123456');
  const [msg, setMsg] = useState('');
  const [locked, setLocked] = useState(false);
  const history = useHistory();

  const login = () => {
    if (hp === '08123456789' && pw === '123456') {
      if (!data.isAktif) { setLocked(true); setMsg('Akun kamu terkunci. Perpanjang dulu ya!'); return; }
      history.push('/home');
    } else setMsg('HP / Password salah');
  };

  return (
    <IonContent className="ion-padding">
      <img src="assets/logo.png" className="login-logo" alt="RuangUsaha" />
      <h2>Selamat Datang Kembali 👋</h2>
      <p className="sub">Masuk ke akun usahamu</p>

      <IonItem><IonInput label="Nomor HP / Email" labelPlacement="floating" value={hp} onIonChange={e => setHp(e.detail.value!)} /></IonItem>
      <IonItem style={{ marginTop: 12 }}><IonInput label="Password" labelPlacement="floating" type="password" value={pw} onIonChange={e => setPw(e.detail.value!)} /></IonItem>

      <IonButton expand="block" color="warning" onClick={login} style={{ marginTop: 16 }}>Masuk →</IonButton>
      {locked && (
        <IonCard color="danger">
          <IonCardHeader><IonCardTitle>🔒 Masa aktif berakhir 25 Des 2026</IonCardTitle></IonCardHeader>
          <IonCardContent>
            Perpanjang Rp 49.000/bulan untuk buka akses kasir.
            <IonButton expand="block" color="success" onClick={() => { setData({ ...data, isAktif: true }); setLocked(false); alert('Berhasil! Aktif 30 hari lagi'); history.push('/home'); }}>Perpanjang - Rp 49.000</IonButton>
          </IonCardContent>
        </IonCard>
      )}
      {msg && <p style={{ color: '#E11D48', textAlign: 'center' }}>{msg}</p>}
      <p style={{ textAlign: 'center', fontSize: 11, color: '#999', marginTop: 20 }}>PT Ruang Karya Digital Indonesia</p>
    </IonContent>
  );
}