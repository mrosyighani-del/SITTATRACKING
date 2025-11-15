new Vue({
  el: '#app',
  data: {
    // Data ekspedisi
    pengirimanList: [
      { kode: "REG", nama: "Reguler (3-5 hari)" },
      { kode: "EXP", nama: "Ekspres (1-2 hari)" }
    ],

    // Data paket bahan ajar
    paket: [
      { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116", "EKMA4115"], harga: 120000 },
      { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201", "FISIP4001"], harga: 140000 }
    ],

    // Form input DO
    form: {
      nim: '',
      nama: '',
      ekspedisi: '',
      paket: '',
      tanggalKirim: ''
    },

    // Data tracking DO
    tracking: {
      "DO2025-0001": {
        nim: "123456789",
        nama: "Rina Wulandari",
        status: "Dalam Perjalanan",
        ekspedisi: "REG",
        tanggalKirim: "2025-08-25",
        paket: "PAKET-UT-001",
        total: 120000,
        perjalanan: [
          { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
          { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
          { waktu: "2025-08-26 08:44:01", keterangan: "Diteruskan ke Kantor Tujuan" }
        ]
      }
    }
  },
  methods: {
    // Ambil isi paket berdasarkan kode
    getIsiPaket(kodePaket) {
      const found = this.paket.find(p => p.kode === kodePaket);
      return found ? found.isi : [];
    },

    // Tambah DO baru
    tambahDO() {
      const tahun = new Date().getFullYear();
      const urutan = Object.keys(this.tracking).length + 1;
      const nomorDO = `DO${tahun}-${String(urutan).padStart(4, '0')}`;

      const paketDipilih = this.paket.find(p => p.kode === this.form.paket);
      const totalHarga = paketDipilih ? paketDipilih.harga : 0;

      this.tracking[nomorDO] = {
        nim: this.form.nim,
        nama: this.form.nama,
        ekspedisi: this.form.ekspedisi,
        tanggalKirim: this.form.tanggalKirim,
        paket: this.form.paket,
        total: totalHarga,
        status: "Dalam Perjalanan",
        perjalanan: [
          {
            waktu: new Date().toISOString().slice(0, 19).replace("T", " "),
            keterangan: "DO dibuat dan siap dikirim"
          }
        ]
      };

      this.resetForm();
    },

    // Reset form input
    resetForm() {
      this.form = {
        nim: '',
        nama: '',
        ekspedisi: '',
        paket: '',
        tanggalKirim: ''
      };
    }
  }
});