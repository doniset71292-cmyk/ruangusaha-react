import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import Login from './pages/Login';
import Home from './pages/Home';
import Kasir from './pages/Kasir';
import Stok from './pages/Stok';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import './theme/variables.css';

setupIonicReact();

export const DataContext = React.createContext<any>(null);

function App() {
  const [data, setData] = React.useState({
    isAktif: true,
    omset: 845000,
    untung: 312000,
    produk: [
      { id: 1, nama: 'Teh Solo', harga: 10000, modal: 4000, stok: 120, emoji: '🧋', qty: 0 },
      { id: 2, nama: 'Es Teh Jumbo', harga: 8000, modal: 3000, stok: 85, emoji: '🧊', qty: 0 },
      { id: 3, nama: 'Boba Brown Sugar', harga: 15000, modal: 7000, stok: 45, emoji: '🧋', qty: 0 },
      { id: 4, nama: 'Es Teh Lemon', harga: 12000, modal: 5000, stok: 60, emoji: '🍋', qty: 0 },
    ],
    bahan: [
      { nama: 'Gula Aren', stok: '2 kg', status: 'HABIS', color: 'danger' },
      { nama: 'Boba Pearl', stok: '1 kg', status: 'MENIPIS', color: 'warning' },
      { nama: 'Daun Teh', stok: '5 kg', status: 'AMAN', color: 'success' },
      { nama: 'Cup 22oz', stok: '20 pcs', status: 'MENIPIS', color: 'warning' },
    ]
  });

  return (
    <DataContext.Provider value={{ data, setData }}>
      <IonApp>
        <IonReactRouter>
          <IonRouterOutlet>
            <Route exact path="/login" component={Login} />
            <Route exact path="/home" component={Home} />
            <Route exact path="/kasir" component={Kasir} />
            <Route exact path="/stok" component={Stok} />
            <Route exact path="/" render={() => <Redirect to="/login" />} />
          </IonRouterOutlet>
        </IonReactRouter>
      </IonApp>
    </DataContext.Provider>
  );
}
export default App;