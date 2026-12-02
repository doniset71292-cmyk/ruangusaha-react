import React, { useContext, useState } from 'react';
import { IonButton, IonContent, IonInput, IonPage } from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { DataContext } from '../context/DataContext';
import './Login.css';

function Login(): React.JSX.Element {
  const navigate = useNavigate();
  const { data, setData } = useContext(DataContext);
  const [namaToko, setNamaToko] = useState('');
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault();
    setError('');

    if (!phone || !pin) {
      setError('Isi nomor HP dan PIN terlebih dahulu.');
      return;
    }

    const { data: userLama, error: findError } = await supabase
      .from('users')
      .select('*')
      .eq('phone', phone)
      .maybeSingle();

    if (findError) {
      if (findError.code === '42501') {
        setError('Akses tabel users ditolak Supabase. Aktifkan izin SELECT/INSERT untuk role anon atau terapkan kebijakan RLS yang benar.');
      } else {
        setError(`Tidak dapat menghubungi server: ${findError.message}`);
      }
      return;
    }

    if (userLama) {
      if (userLama.pin !== pin) {
        setError('PIN salah.');
        return;
      }

      const sekarang = new Date();
      const jatuhTempo = new Date(userLama.trial_end_at);

      if (!userLama.is_aktif) {
        setError('Akun kamu DINONAKTIFKAN admin. Hubungi admin untuk bayar Rp 30.000.');
        return;
      }

      if (sekarang > jatuhTempo && !userLama.is_bayar) {
        setError('Masa gratis 30 hari kamu HABIS! Bayar Rp 30.000 untuk lanjut.');
        return;
      }

      setData({ ...data, namaToko: userLama.nama_toko, isAktif: true });
      navigate('/home');
      return;
    }

    if (!namaToko) {
      setError('Nama toko wajib diisi untuk akun baru.');
      return;
    }

    const trialEndAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    const { data: userBaru, error: insertError } = await supabase
      .from('users')
      .insert([{
        nama_toko: namaToko,
        phone,
        pin,
        first_login_at: new Date().toISOString(),
        trial_end_at: trialEndAt,
        is_aktif: true,
        is_bayar: false,
      }])
      .select()
      .single();

    if (insertError || !userBaru) {
      setError('Pendaftaran gagal. Periksa koneksi atau data yang dimasukkan.');
      return;
    }

    setData({ ...data, namaToko: userBaru.nama_toko, isAktif: true });
    alert(`Selamat datang ${namaToko}! Masa gratis 30 hari kamu dimulai hari ini sampai ${new Date(userBaru.trial_end_at).toLocaleDateString('id-ID')}`);
    navigate('/home');
  };

  return (
    <IonPage>
      <IonContent>
        <form onSubmit={handleLogin} style={{ maxWidth: '420px', margin: '0 auto', padding: '24px 18px' }}>
          <div className="header-wrap">
            <img className="header-logo" src="/assets/logo.png" alt="RuangUsaha" />
            <div className="login-brand-copy">
              <div className="login-brand-name">RUANG KARYA DIGITAL INDONESIA</div>
              <div className="login-brand-url">ruangusahamikro.com</div>
            </div>
          </div>
          <p className="sub" style={{ textAlign: 'center' }}>Gunakan nomor HP dan PIN untuk masuk.</p>

          <IonInput
            label="Nama Toko (akun baru)"
            labelPlacement="stacked"
            value={namaToko}
            onIonInput={(event) => setNamaToko(event.detail.value || '')}
            placeholder="Contoh: Boba Bekasi"
            style={{ marginBottom: '10px', border: '1px solid #ddd', borderRadius: '10px', padding: '0 10px' }}
          />
          <IonInput
            label="Nomor HP"
            labelPlacement="stacked"
            type="tel"
            value={phone}
            onIonInput={(event) => setPhone(event.detail.value || '')}
            placeholder="0812..."
            style={{ marginBottom: '10px', border: '1px solid #ddd', borderRadius: '10px', padding: '0 10px' }}
          />
          <IonInput
            label="PIN"
            labelPlacement="stacked"
            type="password"
            value={pin}
            onIonInput={(event) => setPin(event.detail.value || '')}
            placeholder="Masukkan PIN"
            style={{ marginBottom: '10px', border: '1px solid #ddd', borderRadius: '10px', padding: '0 10px' }}
          />

          {error && (
            <p role="alert" style={{ color: '#c62828', fontSize: '13px', textAlign: 'center' }}>{error}</p>
          )}

          <IonButton expand="block" type="submit" style={{ '--background': '#FF7A00', marginTop: '8px' }}>
            Masuk
          </IonButton>
        </form>
      </IonContent>
    </IonPage>
  );
}

export default Login;
