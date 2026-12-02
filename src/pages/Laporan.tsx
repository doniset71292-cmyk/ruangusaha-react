import React, { useContext } from 'react';
import { IonButton, IonContent, IonPage } from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import { DataContext } from '../context/DataContext';

type PenjualanHarian = {
  tanggal: string;
  omset: number;
  labaBersih: number;
};

function tanggalKey(tanggal: Date): string {
  const tahun = tanggal.getFullYear();
  const bulan = String(tanggal.getMonth() + 1).padStart(2, '0');
  const hari = String(tanggal.getDate()).padStart(2, '0');
  return `${tahun}-${bulan}-${hari}`;
}

function formatRupiah(nilai: number): string {
  return `Rp ${nilai.toLocaleString('id-ID')}`;
}

function Laporan(): React.JSX.Element {
  const navigate = useNavigate();
  const { data } = useContext(DataContext);
  const penjualan: PenjualanHarian[] = data.riwayatPenjualan || [];
  const pengeluaran: { tanggal: string; jumlah: number }[] = data.riwayatPengeluaran || [];
  const hariIni = tanggalKey(new Date());

  const penjualanMingguan = Array.from({ length: 7 }, (_, index) => {
    const tanggal = new Date();
    tanggal.setHours(0, 0, 0, 0);
    tanggal.setDate(tanggal.getDate() - (6 - index));
    const key = tanggalKey(tanggal);
    const transaksiHariIni = penjualan.filter((item) => tanggalKey(new Date(item.tanggal)) === key);

    return {
      key,
      label: tanggal.toLocaleDateString('id-ID', { weekday: 'short' }),
      omset: transaksiHariIni.reduce((total, item) => total + item.omset, 0),
    };
  });

  const penjualanHariIni = penjualan.filter((item) => tanggalKey(new Date(item.tanggal)) === hariIni);
  const pengeluaranHariIni = pengeluaran
    .filter((item) => tanggalKey(new Date(item.tanggal)) === hariIni)
    .reduce((total, item) => total + item.jumlah, 0);
  const omsetHariIni = penjualanHariIni.reduce((total, item) => total + item.omset, 0);
  const labaHariIni = penjualanHariIni.reduce((total, item) => total + item.labaBersih, 0) - pengeluaranHariIni;
  const penjualanMaksimum = Math.max(...penjualanMingguan.map((item) => item.omset), 1);

  return (
    <IonPage>
      <IonContent style={{ '--background': '#ffffff' } as React.CSSProperties}>
        <div style={{ padding: '20px 18px', maxWidth: '420px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
            <h1 style={{ fontSize: '24px', fontWeight: '800', color: '#0A2540', margin: 0 }}>📊 Laporan</h1>
            <IonButton fill="clear" type="button" onClick={() => navigate('/home')}>← Home</IonButton>
          </div>

          <div style={{ background: '#FFF7E6', border: '1px solid #FFC76A', borderRadius: '14px', padding: '14px', marginBottom: '14px' }}>
            <div style={{ fontSize: '13px', color: '#666' }}>Pendapatan hari ini</div>
            <div style={{ fontSize: '24px', fontWeight: '800', color: '#FF7A00', marginTop: '4px' }}>{formatRupiah(omsetHariIni)}</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '18px' }}>
            <div style={{ background: '#E8F5E9', borderRadius: '12px', padding: '14px 12px' }}>
              <div style={{ fontSize: '12px', color: '#555' }}>Laba Bersih</div>
              <div style={{ fontWeight: '800', fontSize: '17px', color: '#0A9A4A', marginTop: '5px' }}>{formatRupiah(labaHariIni)}</div>
            </div>
            <div style={{ background: '#F3F4F6', borderRadius: '12px', padding: '14px 12px' }}>
              <div style={{ fontSize: '12px', color: '#555' }}>Pengeluaran</div>
              <div style={{ fontWeight: '800', fontSize: '17px', color: '#0A2540', marginTop: '5px' }}>{formatRupiah(pengeluaranHariIni)}</div>
              {pengeluaranHariIni === 0 && <div style={{ fontSize: '10px', color: '#71869A', marginTop: '3px' }}>Belum ada pengeluaran dicatat</div>}
            </div>
          </div>

          <div style={{ background: '#fff', borderRadius: '14px', padding: '16px 14px', boxShadow: '0 2px 10px rgba(0,0,0,0.07)' }}>
            <h2 style={{ fontSize: '17px', fontWeight: '800', color: '#0A2540', margin: '0 0 4px' }}>Penjualan 7 Hari Terakhir</h2>
            <p style={{ fontSize: '12px', color: '#777', margin: '0 0 18px' }}>Omset per hari</p>

            <div role="img" aria-label="Grafik omset penjualan selama 7 hari terakhir" style={{ height: '180px', display: 'flex', alignItems: 'stretch', gap: '8px', borderBottom: '1px solid #eee' }}>
              {penjualanMingguan.map((item) => (
                <div key={item.key} title={`${item.label}: ${formatRupiah(item.omset)}`} style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', gap: '7px', minWidth: 0 }}>
                  <div style={{ width: '100%', maxWidth: '30px', height: `${Math.max((item.omset / penjualanMaksimum) * 130, item.omset > 0 ? 6 : 2)}px`, background: item.key === hariIni ? '#FF7A00' : '#0A9A4A', borderRadius: '7px 7px 0 0' }} />
                  <span style={{ fontSize: '10px', color: '#666', paddingBottom: '7px' }}>{item.label}</span>
                </div>
              ))}
            </div>
            {penjualanMingguan.every((item) => item.omset === 0) && (
              <p style={{ color: '#888', fontSize: '12px', textAlign: 'center', margin: '12px 0 0' }}>Belum ada transaksi dalam 7 hari terakhir.</p>
            )}
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
}

export default Laporan;
