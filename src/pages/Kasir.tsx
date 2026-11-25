import { IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonList, IonItemSliding, IonItem, IonLabel, IonButton, IonBadge, IonItemOptions, IonItemOption, IonSearchbar, IonFooter } from '@ionic/react';
import { useContext } from 'react';
import { useHistory } from 'react-router-dom';
import { DataContext } from '../App';

export default function Kasir() {
  const { data, setData } = useContext(DataContext);
  const history = useHistory();
  const total = data.produk.reduce((s: any, p: any) => s + p.harga * p.qty, 0);
  const totalItem = data.produk.reduce((s: any, p: any) => s + p.qty, 0);

  const chg = (id: number, d: number) => {
    const produk = data.produk.map((p: any) => p.id === id ? { ...p, qty: Math.max(0, p.qty + d) } : p);
    setData({ ...data, produk });
  };

  const bayar = () => {
    if (total === 0) { alert('Pilih produk dulu ya!'); return; }
    const untung = data.produk.reduce((s: any, p: any) => s + (p.harga - p.modal) * p.qty, 0);
    const produk = data.produk.map((p: any) => ({ ...p, stok: p.stok - p.qty, qty: 0 }));
    setData({ ...data, omset: data.omset + total, untung: data.untung + untung, produk });
    alert(`Berhasil! 🎉\nTotal: Rp ${total.toLocaleString('id-ID')}\nUntung: Rp ${untung.toLocaleString('id-ID')}`);
    history.push('/home');
  };

  return (
    <>
      <IonHeader><IonToolbar><IonButtons slot="start"><IonBackButton defaultHref="/home" /></IonButtons><IonTitle>Kasir</IonTitle></IonToolbar></IonHeader>
      <IonContent>
        <IonSearchbar placeholder="🔍 Cari Teh Solo, Boba..." />
        <IonList>
          {data.produk.map((p: any) => (
            <IonItemSliding key={p.id}>
              <IonItem>
                <IonLabel><h2>{p.emoji} {p.nama}</h2><p>Rp {p.harga.toLocaleString('id-ID')} • Stok {p.stok}</p></IonLabel>
                <IonButton fill="outline" onClick={() => chg(p.id, -1)}>-</IonButton>
                <IonBadge color="warning" style={{ margin: '0 6px' }}>{p.qty}</IonBadge>
                <IonButton fill="outline" onClick={() => chg(p.id, 1)}>+</IonButton>
              </IonItem>
              <IonItemOptions side="end"><IonItemOption color="danger" onClick={() => chg(p.id, -p.qty)}>Hapus</IonItemOption></IonItemOptions>
            </IonItemSliding>
          ))}
        </IonList>
      </IonContent>
      <IonFooter><IonToolbar><IonTitle>Total {totalItem} item • Rp {total.toLocaleString('id-ID')}</IonTitle><IonButton expand="block" color="warning" onClick={bayar}>Bayar Sekarang →</IonButton></IonToolbar></IonFooter>
    </>
  );
}