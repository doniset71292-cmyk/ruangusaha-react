import React, { useContext, useState } from 'react';
import { IonButton, IonContent, IonPage, IonSearchbar } from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import { DataContext } from '../context/DataContext';

function Kasir(): React.JSX.Element {
  const navigate = useNavigate();
  const { data, setData } = useContext(DataContext);
  const [search, setSearch] = useState('');
  const [logoError, setLogoError] = useState(false);

  const klikProduk = (id: number): void => {
    const newProduk = data.produk.map((p: any) => {
      if (p.id === id) return { ...p, qty: (p.qty || 0) + 1 };
      return p;
    });
    setData({ ...data, produk: newProduk });
  };

  const kurangin = (id: number, event: React.MouseEvent<HTMLButtonElement>): void => {
    event.stopPropagation();
    const newProduk = data.produk.map((p: any) => {
      if (p.id === id) return { ...p, qty: Math.max(0, (p.qty || 0) - 1) };
      return p;
    });
    setData({ ...data, produk: newProduk });
  };

  const filtered = data.produk.filter((p: any) => p.nama.toLowerCase().includes(search.toLowerCase()));
  const total = data.produk.reduce((sum: number, p: any) => sum + (p.qty || 0) * p.harga, 0);
  const totalItem = data.produk.reduce((sum: number, p: any) => sum + (p.qty || 0), 0);

  const bayar = (): void => {
    const tanggalPenjualan = new Date().toISOString();
    const totalOmset = data.produk.reduce((sum: number, p: any) => sum + (p.qty || 0) * p.harga, 0);
    const totalUntung = data.produk.reduce((sum: number, p: any) => {
      const modal = p.modal || 0;
      return sum + (p.qty || 0) * (p.harga - modal);
    }, 0);

    alert(`Bayar Berhasil! 🎉\nOmset: Rp ${totalOmset.toLocaleString('id-ID')}\nUntung Bersih: Rp ${totalUntung.toLocaleString('id-ID')}`);

    const reset = data.produk.map((p: any) => ({ ...p, qty: 0, stok: p.stok - (p.qty || 0) }));
    setData({
      ...data,
      produk: reset,
      omset: data.omset + totalOmset,
      untung: data.untung + totalUntung,
      riwayatPenjualan: totalOmset > 0
        ? [...(data.riwayatPenjualan || []), { tanggal: tanggalPenjualan, omset: totalOmset, labaBersih: totalUntung }]
        : (data.riwayatPenjualan || []),
    });
    navigate('/home');
  };

  return (
    <IonPage>
      <IonContent style={{ '--background': '#ffffff' } as React.CSSProperties}>
        <div style={{ padding: '20px 18px 160px', maxWidth: '420px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
              {!logoError ? (
                <img
                  src="/assets/logo.png"
                  alt="RuangUsaha"
                  onError={() => setLogoError(true)}
                  style={{ width: '56px', height: '56px', flex: 'none', borderRadius: '50%', objectFit: 'cover', background: '#fff', clipPath: 'circle(50%)' }}
                />
              ) : (
                <div style={{ width: '56px', height: '56px', flex: 'none', background: '#FF7A00', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }}>🏪</div>
              )}
              
            </div>
            <IonButton
              fill="clear"
              type="button"
              onClick={() => navigate('/home', { replace: true })}
              style={{ '--color': '#0A2540', '--padding-start': '8px', '--padding-end': '8px' }}
            >
              ← Home
            </IonButton>
          </div>

          <h1 style={{ fontSize: '26px', fontWeight: '800', color: '#0A2540', margin: '0 0 4px' }}>Kasir</h1>
          <p style={{ fontSize: '13px', color: '#666', margin: '0 0 14px' }}>Pilih produk untuk ditambahkan ke pesanan.</p>

          <IonSearchbar
            value={search}
            onIonChange={event => setSearch(event.detail.value || '')}
            placeholder="Cari produk..."
            style={{ padding: 0, marginBottom: '10px', '--background': '#f5f6f7', '--border-radius': '12px' } as React.CSSProperties}
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }}>
            {filtered.map((p: any) => (
              <div
                key={p.id}
                onClick={() => klikProduk(p.id)}
                style={{
                  background: p.qty > 0 ? '#e8f5e9' : 'white',
                  borderRadius: '14px',
                  padding: '14px 10px',
                  textAlign: 'center',
                  boxShadow: '0 2px 8px rgba(10,37,64,0.07)',
                  border: p.qty > 0 ? '2px solid #0A9A4A' : '1px solid #edf0f2',
                  cursor: 'pointer',
                  position: 'relative',
                  transform: p.qty > 0 ? 'scale(0.98)' : 'scale(1)',
                  transition: '0.1s',
                }}
              >
                {p.qty > 0 && (
                  <div style={{ position: 'absolute', top: '8px', right: '8px', background: '#FF7A00', color: 'white', minWidth: '25px', height: '25px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '12px', boxShadow: '0 2px 5px rgba(0,0,0,0.14)' }}>
                    {p.qty}
                  </div>
                )}
                <div style={{ fontSize: '42px', lineHeight: 1.2 }}>{p.emoji}</div>
                <div style={{ fontWeight: '700', color: '#0A2540', marginTop: '8px', minHeight: '34px' }}>{p.nama}</div>
                <div style={{ color: '#FF7A00', fontSize: '14px', fontWeight: '800', marginTop: '4px' }}>Rp {p.harga.toLocaleString('id-ID')}</div>
                <div style={{ fontSize: '11px', color: p.stok < 10 ? '#c62828' : '#888', marginTop: '4px' }}>
                  Stok: {p.stok} {p.stok < 10 ? '⚠️' : ''}
                </div>
                {p.qty > 0 && (
                  <button
                    type="button"
                    onClick={(event) => kurangin(p.id, event)}
                    style={{ marginTop: '9px', background: '#fff', color: '#0A2540', border: '1px solid #dfe5e8', padding: '5px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: '700' }}
                  >
                    − Kurangi
                  </button>
                )}
              </div>
            ))}
          </div>
          {filtered.length === 0 && (
            <p style={{ textAlign: 'center', color: '#888', padding: '28px 8px' }}>Produk tidak ditemukan.</p>
          )}
        </div>

        <div style={{ position: 'fixed', bottom: 'max(10px, env(safe-area-inset-bottom))', left: 0, right: 0, zIndex: 10, padding: '0 18px', pointerEvents: 'none' }}>
          <div style={{ maxWidth: '384px', margin: '0 auto', background: 'white', borderRadius: '16px', padding: '14px', boxShadow: '0 2px 16px rgba(10,37,64,0.16)', pointerEvents: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><b style={{ color: '#0A2540' }}>{totalItem} Item</b><br /><span style={{ fontSize: '12px', color: '#888' }}>Total Belanja</span></div>
              <div style={{ fontSize: '20px', fontWeight: '800', color: '#0A9A4A' }}>Rp {total.toLocaleString('id-ID')}</div>
            </div>
            <IonButton
              expand="block"
              type="button"
              onClick={bayar}
              style={{ '--background': '#FF7A00', '--border-radius': '12px', height: '48px', fontWeight: '800', marginTop: '10px', textTransform: 'none' }}
            >
              💰 Bayar Sekarang
            </IonButton>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
}

export default Kasir;
