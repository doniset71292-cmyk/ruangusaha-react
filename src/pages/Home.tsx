import React, { useContext, useState } from 'react';
import { IonPage, IonContent, IonButton } from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import { DataContext } from '../context/DataContext';
import './HomeMenu.css';

function tanggalKey(tanggal: Date): string {
  const tahun = tanggal.getFullYear();
  const bulan = String(tanggal.getMonth() + 1).padStart(2, '0');
  const hari = String(tanggal.getDate()).padStart(2, '0');
  return `${tahun}-${bulan}-${hari}`;
}

function Home(): React.JSX.Element {
  const navigate = useNavigate();
  const { data } = useContext(DataContext);
  const [logoError, setLogoError] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const hariIni = tanggalKey(new Date());
  const penjualanHariIni = (data.riwayatPenjualan || []).filter(
    (item: { tanggal: string }) => tanggalKey(new Date(item.tanggal)) === hariIni,
  );
  const pengeluaranHariIni = (data.riwayatPengeluaran || [])
    .filter((item: { tanggal: string }) => tanggalKey(new Date(item.tanggal)) === hariIni)
    .reduce((total: number, item: { jumlah: number }) => total + item.jumlah, 0);
  const omsetHariIni = penjualanHariIni.reduce((total: number, item: { omset: number }) => total + item.omset, 0);
  const labaHariIni = penjualanHariIni.reduce((total: number, item: { labaBersih: number }) => total + item.labaBersih, 0) - pengeluaranHariIni;
  const stokMenipis = data.produk.filter((produk: { stok: number }) => produk.stok < 10).length;

  const menus = [
    { label: 'Menu/Produk', icon: '🥤', color: '#0A2540', path: '/kasir' },
    { label: 'Stok Bahan', icon: '📦', color: '#0A9A4A', path: '/stok' },
    { label: 'Laporan', icon: '📊', color: '#DCEEFF', path: '/laporan' },
    { label: 'Pengeluaran', icon: '🧾', color: '#FF7A00', path: '/pengeluaran' },
  ];

  return (
    <IonPage>
      <IonContent style={{ '--background': '#ffffff' } as React.CSSProperties}>
        <div style={{ padding: '20px 18px', maxWidth: '420px', margin: '0 auto' }}>

          {/* HEADER */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {!logoError ? (
                <img src="/assets/logo.png" alt="RuangUsaha" onError={() => setLogoError(true)} style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', background: '#fff', clipPath: 'circle(50%)' }} />
              ) : (
                <div style={{ width: '56px', height: '56px', background: '#FF7A00', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }}>🏪</div>
              )}
              <div>
                <div style={{ fontSize: '10px', fontWeight: '800', color: '#0A2540' }}>RUANG KARYA DIGITAL INDONESIA</div>
                <div style={{ fontSize: '12px', fontWeight: '700', color: '#0A9A4A' }}>ruangusahamikro.com</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span style={{ fontSize: '22px' }}>🔔</span>
              <div
                className="home-profile-menu"
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                    setProfileMenuOpen(false);
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') {
                    setProfileMenuOpen(false);
                  }
                }}
              >
                <button
                  type="button"
                  className="home-profile-trigger"
                  aria-label="Buka menu akun"
                  aria-expanded={profileMenuOpen}
                  aria-controls="home-profile-dropdown"
                  onClick={() => setProfileMenuOpen((isOpen) => !isOpen)}
                >
                  👤
                </button>
                <div
                  className="home-profile-dropdown"
                  id="home-profile-dropdown"
                  hidden={!profileMenuOpen}
                >
                  <button
                    type="button"
                    onClick={() => navigate('/login', { replace: true })}
                  >
                    Keluar / Ganti Akun
                  </button>
                </div>
              </div>
            </div>
          </div>

          <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#0A2540', margin: '22px 0 16px', lineHeight: '1.1' }}>Halo, {data?.namaToko || 'Toko Anda'}!</h1>

          {/* 3 KARTU ATAS */}
          <div className="home-summary-grid">
            <div className="home-summary-card home-summary-orange">
              <div className="home-summary-icon">📈</div>
              <div className="home-summary-label">Omset Hari Ini</div>
              <div className="home-summary-value">Rp {omsetHariIni.toLocaleString('id-ID')}</div>
            </div>
            <div className="home-summary-card home-summary-green">
              <div className="home-summary-icon">🏦</div>
              <div className="home-summary-label">Laba Bersih</div>
              <div className="home-summary-value">Rp {labaHariIni.toLocaleString('id-ID')}</div>
            </div>
            <div className="home-summary-card home-summary-stock">
              <div className="home-summary-icon">⚠️</div>
              <div className="home-summary-label">Stok Menipis</div>
              <div className="home-summary-value">{stokMenipis} Item</div>
            </div>
          </div>

          <h2 style={{ textAlign: 'center', fontSize: '19px', fontWeight: '800', color: '#0A2540', margin: '22px 0 14px' }}>Menu Utama</h2>

          {/* GRID MENU UTAMA */}
          <div className="home-menu-grid">
            {menus.map((m, i) => (
              <div key={i} className={`home-menu-tile home-menu-tile-${i + 1}`} onClick={() => navigate(m.path)} role="button" tabIndex={0} onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') navigate(m.path);
              }}>
                <div className="home-menu-icon">{m.icon}</div>
                <div className="home-menu-label">{m.label}</div>
                <div className="home-menu-arrow">›</div>
              </div>
            ))}
          </div>

          {/* TOMBOL KASIR GEDE DI BAWAH */}
          <IonButton expand="block" type="button" onClick={() => navigate('/kasir')} style={{ '--background': '#0A2540', '--border-radius': '14px', height: '52px', fontSize: '18px', fontWeight: '800', marginTop: '18px', textTransform: 'none' }}>
            🧑‍🍳 &nbsp;Kasir
          </IonButton>

        </div>
      </IonContent>
    </IonPage>
  );
}
export default Home;