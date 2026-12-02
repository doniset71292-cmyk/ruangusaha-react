import React, { useEffect, useState } from 'react';
import { IonPage, IonContent, IonButton } from '@ionic/react';
import { supabase } from '../lib/supabase';

function Admin() : React.JSX.Element {
  const [users, setUsers] = useState<any[]>([]);

  const loadUsers = async () => {
    const { data } = await supabase.from('users').select('*').order('created_at', { ascending: false });
    setUsers(data || []);
  };

  useEffect(() => { loadUsers(); }, []);

  const toggleAktif = async (user: any) => {
    await supabase.from('users').update({ is_aktif: !user.is_aktif }).eq('id', user.id);
    loadUsers();
  };

  const tandaiBayar = async (user: any) => {
    // Kalau udah bayar, perpanjang 30 hari lagi dari sekarang
    await supabase.from('users').update({
      is_bayar: true,
      is_aktif: true,
      trial_end_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    }).eq('id', user.id);
    loadUsers();
  };

  return (
    <IonPage>
      <IonContent className="ion-padding">
        <h1>👑 Admin RuangUsaha</h1>
        <p>Total User: {users.length}</p>
        {users.map(u => {
          const sisaHari = Math.ceil((new Date(u.trial_end_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
          return (
            <div key={u.id} style={{ background: 'white', padding: '12px', borderRadius: '12px', marginBottom: '10px', border: '1px solid #eee' }}>
              <b>{u.nama_toko}</b> - {u.phone}<br />
              <span style={{ fontSize: '12px' }}>Pertama Login: {new Date(u.first_login_at).toLocaleDateString('id-ID')}</span><br />
              <span style={{ fontSize: '12px', color: sisaHari < 0 ? 'red' : 'green', fontWeight: 'bold' }}>
                {sisaHari < 0 ? `JATUH TEMPO! Lewat ${Math.abs(sisaHari)} hari` : `Sisa Trial: ${sisaHari} hari`}
              </span><br />
              <span style={{ fontSize: '12px' }}>Status: {u.is_aktif ? '✅ AKTIF' : '🔒 NONAKTIF'}</span>
              <div style={{ display: 'flex', gap: '6px', marginTop: '8px' }}>
                <IonButton size="small" color={u.is_aktif ? 'danger' : 'success'} onClick={() => toggleAktif(u)}>
                  {u.is_aktif ? 'Nonaktifkan' : 'Aktifkan Lagi'}
                </IonButton>
                <IonButton size="small" color="primary" onClick={() => tandaiBayar(u)}>✅ Udah Bayar (Perpanjang 30 Hari)</IonButton>
              </div>
            </div>
          );
        })}
      </IonContent>
    </IonPage>
  );
}
export default Admin;