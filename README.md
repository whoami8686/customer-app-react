## Tech Stack

- React js vite
- run:
    - buka cmd, pergi ke workspace project ini
    - ketik perintah berikut pada cmd: npm run dev
    - buka browser dan ketik: http://localhost:5173/

## Rule
- Secara default, aplikasi ini berjalan di port: 5173
- Aplikasi ini akan terintegrasi dengan aplikasi backend (app-teller-nasabah), databasenya menjadi satu dengan app-teller-nasabah
- NIK bertipe unik, karena tidak boleh sama setiap nasabah
- NIK di buat disabed saat edit, field tersebut sangat penting. Untuk mencegah terjadinya manipulasi data, admin diharuskan untuk menghapus data lama dan membuat data baru jika terjadi kesalahan input pada NIK
- Aktifitas Create, Update, Delete akan tercatat pada table teller_nasabah_audit, untuk mencatat apa saja aktifitas yang dilakukan oleh admin


## Nasabah Form

- Tambah Nasabah:
![NasabahForm](images/NasabahForm.png)

- Sukses Tambah Nasabah:
![NasabahForm](images/SuksesTambahDataNasabahForm.png)

- Gagal Tambah Nasabah:
![NasabahForm](images/GagalTambahDataNasabahForm.png)

- Lihat Data yang ada di list (NIK tidak bisa di edit):
![NasabahForm](images/LihatDataYangAdaDiList-Edit.png)

- Ubah Data Alamat (NIK tidak bisa di edit):
![NasabahForm](images/UbahData1.png)

- Ubah Data Alamat (NIK tidak bisa di edit):
![NasabahForm](images/UbahData2.png)

- Hapus Data Nasabah:
![NasabahForm](images/HapusData1.png)

- Table teller_nasabah:
![NasabahForm](images/Table_teller_nasabah.png)

- Table teller_nasabah_audit:
![NasabahForm](images/Table_teller_nasabah_audit.png)