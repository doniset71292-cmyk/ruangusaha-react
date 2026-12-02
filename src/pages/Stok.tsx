import React, { useContext, useState } from 'react';
import { IonPage, IonContent, IonButton, IonInput, IonSearchbar } from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import { DataContext } from '../context/DataContext';

function Stok(): React.JSX.Element {
  const navigate = useNavigate();
  const { data, setData } = useContext(DataContext);
  const [search, setSearch] = useState('');
  const [showTambah, setShowTambah] = useState(false);
  const [namaBaru, setNamaBaru] = useState('');
  const [hargaBaru, setHargaBaru] = useState('');
  const [stokBaru, setStokBaru] = useState('');
  const [emojiBaru, setEmojiBaru] = useState('🥤');

  // 👇 1. TAMBAH STOK PER PRODUK (Klik +10, +50, dll)
  const tambahStok = (id: number, jumlah: number): void => {
    const newProduk = data.produk.map((p: any) => {
      if (p.id === id) return { ...p, stok: p.stok + jumlah };
      return p;
    });
    setData({ ...data, produk: newProduk });
    alert(`Stok nambah ${jumlah}!`);
  };

  // 👇 2. KURANGIN STOK KALAU RUSAK / HILANG
  const kurangStok = (id: number): void => {
    const newProduk = data.produk.map((p: any) => {
      if (p.id === id) return { ...p, stok: Math.max(0, p.stok - 1) };
      return p;
    });
    setData({ ...data, produk: newProduk });
  };

  // 👇 3. TAMBAH PRODUK BARU SAMA SEKALI
  const tambahProdukBaru = (): void => {
    if (!namaBaru || !hargaBaru) { alert('Isi nama & harga dulu!'); return; }
    const newId = Math.max(...data.produk.map((p: any) => p.id)) + 1;
    const produkBaru = {
      id: newId,
      nama: namaBaru,
      harga: parseInt(hargaBaru),
      stok: parseInt(stokBaru) || 0,
      qty: 0,
      emoji: emojiBaru,
    };
    setData({ ...data, produk: [...data.produk, produkBaru] });
    setNamaBaru(''); setHargaBaru(''); setStokBaru('');
    setShowTambah(false);
    alert(`${namaBaru} berhasil ditambah!`);
  };

  const filtered = data.produk.filter((p: any) => p.nama.toLowerCase().includes(search.toLowerCase()));

  return (
    <IonPage>
      <IonContent style={{ 'background': '#f8f8f8' }}>
        <div style={{ padding: '18px', maxWidth: '420px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h1 style={{ fontSize: '24px', fontWeight: '800', color: '#0A2540', margin: 0 }}>📦 Stok Bahan</h1>
            <IonButton type="button" onClick={() => navigate('/home', { replace: true })} fill="clear">← Home</IonButton>
          </div>
          <p style={{ color: '#666', fontSize: '13px' }}>Klik + buat nambah stok, jangan sampe kehabisan!</p>

          <IonSearchbar value={search} onIonChange={e => setSearch(e.detail.value || '')} placeholder="Cari produk..." style={{ padding: 0 }} />

          {/* TOMBOL TAMBAH PRODUK BARU */}
          <IonButton expand="block" type="button" onClick={() => setShowTambah(!showTambah)} style={{ '--background': '#0A9A4A', '--border-radius': '12px', margin: '12px 0' }}>
            {showTambah ? '✖️ Tutup' : '➕ Tambah Produk Baru'}
          </IonButton>

          {/* FORM TAMBAH PRODUK BARU */}
          {showTambah && (
            <div style={{ background: 'white', borderRadius: '14px', padding: '14px', marginBottom: '14px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <div style={{ display: 'flex', gap: '6px', marginBottom: '10px' }}>
                {['🥤', '☕', '🍞', '🍜', '🍔', '🧋', '🍰', '🍟'].map(e => (
                  <span key={e} onClick={() => setEmojiBaru(e)} style={{ fontSize: '24px', cursor: 'pointer', background: emojiBaru === e ? '#e8f5e9' : '#f5f5f5', borderRadius: '8px', padding: '4px' }}>{e}</span>
                ))}
              </div>
              <IonInput label="Nama Produk" value={namaBaru} onIonChange={e => setNamaBaru(e.detail.value || '')} placeholder="cth: Es Teh Jumbo" style={{ border: '1px solid #eee', borderRadius: '10px', marginBottom: '8px', padding: '0 8px' }} />
              <IonInput label="Harga Jual" type="number" value={hargaBaru} onIonChange={e => setHargaBaru(e.detail.value || '')} placeholder="15000" style={{ border: '1px solid #eee', borderRadius: '10px', marginBottom: '8px', padding: '0 8px' }} />
              <IonInput label="Stok Awal" type="number" value={stokBaru} onIonChange={e => setStokBaru(e.detail.value || '')} placeholder="50" style={{ border: '1px solid #eee', borderRadius: '10px', marginBottom: '10px', padding: '0 8px' }} />
              <IonButton expand="block" type="button" onClick={tambahProdukBaru} style={{ '--background': '#FF7A00' }}>Simpan Produk</IonButton>
            </div>
          )}

          {/* LIST STOK */}
          {filtered.map((p: any) => (
            <div key={p.id} style={{ background: 'white', borderRadius: '14px', padding: '14px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: p.stok < 10 ? '1px solid #FFC76A' : '1px solid #eee' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <div style={{ fontSize: '32px' }}>{p.emoji}</div>
                <div>
                  <b style={{ fontSize: '15px' }}>{p.nama}</b><br />
                  <span style={{ fontSize: '12px', color: '#666' }}>Rp {p.harga.toLocaleString('id-ID')}</span><br />
                  <span style={{ fontSize: '13px', fontWeight: '800', color: p.stok < 10 ? '#FF7A00' : '#0A9A4A' }}>Stok: {p.stok} {p.stok < 10 ? '⚠️ Menipis!' : ''}</span>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', alignItems: 'flex-end' }}>
                <div style={{ display: 'flex', gap: '5px' }}>
                  <button onClick={() => kurangStok(p.id)} style={{ width: '32px', height: '32px', borderRadius: '50%', border: 'none', background: '#ffe0e0', fontSize: '18px' }}>-</button>
                  <button onClick={() => tambahStok(p.id, 1)} style={{ width: '32px', height: '32px', borderRadius: '50%', border: 'none', background: '#e8f5e9', fontSize: '18px' }}>+</button>
                </div>
                <button onClick={() => tambahStok(p.id, 10)} style={{ background: '#FF7A00', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '700' }}>+10 Cepat</button>
                <button onClick={() => tambahStok(p.id, 50)} style={{ background: '#0A2540', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '700' }}>+50 Grosir</button>
              </div>
            </div>
          ))}
        </div>
      </IonContent>
    </IonPage>
  );
}
export default Stok;