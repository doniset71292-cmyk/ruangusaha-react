import { createContext } from 'react';

export const DataContext = createContext<any>(null);

export const initialData = {
    isAktif: true,
    omset: 0,
    untung: 0,
    pengeluaran: 0,
    riwayatPenjualan: [],
    riwayatPengeluaran: [],
    produk: [
      { id: 1, nama: 'EsTeh Solo Jumbo', harga: 4000, modal: 2000, stok: 120, emoji: '🧋', qty: 0 },
      { id: 2, nama: 'Es Teh Sedang', harga: 3000, modal: 1500, stok: 85, emoji: '🧊', qty: 0 },
      { id: 3, nama: 'Good Day Freeze', harga: 7000, modal: 4000, stok: 45, emoji: '🧋', qty: 0 },
      { id: 4, nama: 'Es Teh Lemon', harga: 5000, modal: 3000, stok: 60, emoji: '🍋', qty: 0 },
    ],
    bahan: [
      { nama: 'Gula Aren', stok: '2 kg', status: 'HABIS', color: 'danger' },
      { nama: 'Boba Pearl', stok: '1 kg', status: 'MENIPIS', color: 'warning' },
      { nama: 'Daun Teh', stok: '5 kg', status: 'AMAN', color: 'success' },
      { nama: 'Cup 22oz', stok: '20 pcs', status: 'MENIPIS', color: 'warning' },
    ]
  };