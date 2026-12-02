import React, { useContext, useState } from 'react';
import { IonButton, IonContent, IonInput, IonPage } from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import { DataContext } from '../context/DataContext';

type PengeluaranItem = {
  id: number;
  nama: string;
  kuantitas: number;
  satuan: string;
  jumlah: number;
  tanggal: string;
};

const pilihanBahan = [
  { nama: 'Gula', satuan: 'kg', icon: '🧂' },
  { nama: 'Es batu', satuan: 'kantong', icon: '🧊' },
  { nama: 'Gelas cup', satuan: 'pcs', icon: '🥤' },
];

function formatRupiah(nilai: number): string {
  return `Rp ${nilai.toLocaleString('id-ID')}`;
}

function Pengeluaran(): React.JSX.Element {
  const navigate = useNavigate();
  const { data, setData } = useContext(DataContext);
  const [nama, setNama] = useState('');
  const [kuantitas, setKuantitas] = useState('');
  const [satuan, setSatuan] = useState('');
  const [jumlah, setJumlah] = useState('');
  const [error, setError] = useState('');
  const riwayat: PengeluaranItem[] = data.riwayatPengeluaran || [];
  const totalPengeluaran = riwayat.reduce((total, item) => total + item.jumlah, 0);

  const pilihBahan = (bahan: typeof pilihanBahan[number]): void => {
    setNama(bahan.nama);
    setSatuan(bahan.satuan);
    setError('');
  };

  const simpanPengeluaran = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const kuantitasAngka = Number(kuantitas);
    const jumlahAngka = Number(jumlah);

    if (!nama.trim() || !satuan.trim() || !Number.isFinite(kuantitasAngka) || kuantitasAngka <= 0 || !Number.isFinite(jumlahAngka) || jumlahAngka <= 0) {
      setError('Isi nama bahan, jumlah, satuan, dan total harga dengan benar.');
      return;
    }

    const pengeluaranBaru: PengeluaranItem = {
      id: Date.now(),
      nama: nama.trim(),
      kuantitas: kuantitasAngka,
      satuan: satuan.trim(),
      jumlah: jumlahAngka,
      tanggal: new Date().toISOString(),
    };

    setData({
      ...data,
      pengeluaran: (data.pengeluaran || 0) + jumlahAngka,
      riwayatPengeluaran: [pengeluaranBaru, ...riwayat],
    });
    setNama('');
    setKuantitas('');
    setSatuan('');
    setJumlah('');
    setError('');
  };

  return (
    <IonPage>
      <IonContent style={{ '--background': '#ffffff' } as React.CSSProperties}>
        <div style={{ padding: '20px 18px', maxWidth: '420px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
            <h1 style={{ fontSize: '24px', fontWeight: '800', color: '#0A2540', margin: 0 }}>🧾 Pengeluaran</h1>
            <IonButton fill="clear" type="button" onClick={() => navigate('/home')}>← Home</IonButton>
          </div>

          <div style={{ background: '#EAF4FF', border: '1px solid #D2E6FA', borderRadius: '14px', padding: '14px', marginBottom: '16px' }}>
            <div style={{ fontSize: '13px', color: '#4C647B' }}>Total pengeluaran tercatat</div>
            <div style={{ fontSize: '23px', fontWeight: '800', color: '#0A5B9A', marginTop: '4px' }}>{formatRupiah(totalPengeluaran)}</div>
          </div>

          <div style={{ background: '#fff', borderRadius: '14px', padding: '16px 14px', boxShadow: '0 2px 10px rgba(0,0,0,0.07)', marginBottom: '18px' }}>
            <h2 style={{ fontSize: '17px', fontWeight: '800', color: '#0A2540', margin: '0 0 12px' }}>Catat pembelian bahan</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '12px' }}>
              {pilihanBahan.map((bahan) => (
                <button
                  key={bahan.nama}
                  type="button"
                  onClick={() => pilihBahan(bahan)}
                  style={{ border: '1px solid #D2E6FA', borderRadius: '10px', padding: '9px 5px', background: nama === bahan.nama ? '#D7EBFF' : '#F4F9FF', color: '#0A2540', fontSize: '12px', fontWeight: '700' }}
                >
                  <span style={{ display: 'block', fontSize: '20px', marginBottom: '3px' }}>{bahan.icon}</span>
                  {bahan.nama}
                </button>
              ))}
            </div>

            <form onSubmit={simpanPengeluaran}>
              <IonInput
                label="Nama bahan"
                labelPlacement="stacked"
                value={nama}
                onIonInput={(event) => setNama(event.detail.value || '')}
                placeholder="Contoh: Gula pasir"
                style={{ marginBottom: '10px', border: '1px solid #ddd', borderRadius: '10px', padding: '0 10px' }}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <IonInput
                  label="Jumlah"
                  labelPlacement="stacked"
                  type="number"
                  min="0"
                  step="any"
                  value={kuantitas}
                  onIonInput={(event) => setKuantitas(event.detail.value || '')}
                  placeholder="Contoh: 2"
                  style={{ marginBottom: '10px', border: '1px solid #ddd', borderRadius: '10px', padding: '0 10px' }}
                />
                <IonInput
                  label="Satuan"
                  labelPlacement="stacked"
                  value={satuan}
                  onIonInput={(event) => setSatuan(event.detail.value || '')}
                  placeholder="kg / pcs"
                  style={{ marginBottom: '10px', border: '1px solid #ddd', borderRadius: '10px', padding: '0 10px' }}
                />
              </div>
              <IonInput
                label="Total harga (Rp)"
                labelPlacement="stacked"
                type="number"
                min="1"
                step="1"
                value={jumlah}
                onIonInput={(event) => setJumlah(event.detail.value || '')}
                placeholder="Contoh: 25000"
                style={{ marginBottom: '10px', border: '1px solid #ddd', borderRadius: '10px', padding: '0 10px' }}
              />
              {error && <p role="alert" style={{ color: '#c62828', fontSize: '12px', margin: '0 0 8px' }}>{error}</p>}
              <IonButton expand="block" type="submit" style={{ '--background': '#0A2540', '--border-radius': '12px', height: '46px', fontWeight: '800', textTransform: 'none' }}>
                Simpan Pengeluaran
              </IonButton>
            </form>
          </div>

          <h2 style={{ fontSize: '17px', fontWeight: '800', color: '#0A2540', margin: '0 0 10px' }}>Riwayat pembelian</h2>
          {riwayat.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#71869A', padding: '20px 8px' }}>Belum ada pengeluaran dicatat.</p>
          ) : (
            riwayat.map((item) => (
              <div key={item.id} style={{ background: '#fff', border: '1px solid #E5EDF4', borderRadius: '12px', padding: '12px', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                <div>
                  <div style={{ fontWeight: '700', color: '#0A2540' }}>{item.nama}</div>
                  <div style={{ fontSize: '12px', color: '#71869A', marginTop: '3px' }}>
                    {item.kuantitas} {item.satuan} · {new Date(item.tanggal).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}
                  </div>
                </div>
                <div style={{ fontWeight: '800', color: '#0A5B9A', whiteSpace: 'nowrap' }}>{formatRupiah(item.jumlah)}</div>
              </div>
            ))
          )}
        </div>
      </IonContent>
    </IonPage>
  );
}

export default Pengeluaran;
