"use client";
import axios from 'axios';
import { RSPACK_DEFAULT_LAYERS_REGEX } from 'next/dist/build/utils';
import React, { useState } from 'react'

export default function AddPage() {
  // untuk input harga 
  const [angka, setAngka] = useState("")
  // buat fungsi untuk isi harga dan stok hanya angka
  const handleinputAngka = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    //regex untuk hanya angka
    const regex = /^[0-9]*$/;
    if (regex.test(value)){
      setAngka(value);
    }
  }

  return (
    <>
  <div className="text-xl font-bold">Tambah Data Barang</div>
  {/* area form tambah data barang */}
  <div className="text-xl grid sm:grid-cols-2 grid-cols-1 gap-4">
    <div className="grid grid-rows-2 gap-0">
    <div>Kode Barang</div>
      <div>
        <input type="text" placeholder="Isi Kode Barang" maxLength={10} className="input w-full focus:outline-none 
        focus:border-red-600 focus:ring-1 focus:ring-red-700 transition-all duration-200" />
      </div>
    </div>


    <div className="grid grid-rows-2 gap-0">
    <div>Nama Barang</div>
      <div>
        <input type="text" placeholder="Isi Nama Barang" 
        maxLength={100} 
        className="input w-full focus:outline-none 
        focus:border-red-600 focus:ring-1 focus:ring-red-700 transition-all duration-200" />
      </div>
      </div>


<div className="grid grid-rows-2 gap-0">
    <div>Harga Barang</div>
      <div>
      <input type="text" placeholder="Isi Harga Barang" 
      maxLength={10} 
      value={angka} 
      onChange={handleinputAngka}   
      className="input w-full focus:outline-none 
        focus:border-red-600 focus:ring-1 focus:ring-red-700 transition-all duration-200" />
      </div>      
      </div>


<div className="grid grid-rows-2 gap-0">
    <div>Stok Barang</div>
      <div>
      <input type="text" placeholder="Isi Harga Barang" 
      maxLength={10} 
      value={angka} 
      onChange={handleinputAngka}   
      className="input w-full focus:outline-none 
        focus:border-red-600 focus:ring-1 focus:ring-red-700 transition-all duration-200" />
      </div>      
      </div>


<div className="grid grid-rows-2 gap-0">
    <div>Keterangan Barang</div>
      <div>
        <input type="text" placeholder="Isi Ket Barang" 
        maxLength={100} 
        className="input w-full focus:outline-none 
        focus:border-red-600 focus:ring-1 focus:ring-red-700 transition-all duration-200" />
      </div>
      </div>

  </div>


  {/* area tombol */}
  <div className="my-5 flex flex-row flex-col sm:gap-5 gap-3">
    <button className="btn btn-active btn-success sm:w-40 w-full">Simpan</button>
    <button className="btn btn-outline btn-error sm:w-40 w-ful">Batal</button>
  </div>
</>
  )
}