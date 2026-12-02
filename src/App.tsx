/* eslint-disable import-x/order */
import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';

import Home from './pages/Home';
import Kasir from './pages/Kasir';
import Login from './pages/Login';
import Stok from './pages/Stok';
import Laporan from './pages/Laporan';
import Pengeluaran from './pages/Pengeluaran';

import { DataContext, initialData } from './context/DataContext';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import './theme/variables.css';

setupIonicReact();

function App(): React.JSX.Element {
  const [data, setData] = useState(initialData);

  return (
    <DataContext.Provider value={{ data, setData }}>
      <IonApp>
        <IonReactRouter>
          <IonRouterOutlet>
            {/* 👇 INI YANG BARU, GAK PAKE exact, GAK PAKE component */}
            <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/home" element={<Home />} />
            <Route path="/kasir" element={<Kasir />} />
            <Route path="/stok" element={<Stok />} />
            <Route path="/laporan" element={<Laporan />} />
            <Route path="/pengeluaran" element={<Pengeluaran />} />
            <Route path="/" element={<Navigate to="/login" />} />
          </Routes>
          </IonRouterOutlet>
        </IonReactRouter>
      </IonApp>
    </DataContext.Provider>
  );
}

export default App;