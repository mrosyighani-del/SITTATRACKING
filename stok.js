new Vue({
  el: '#app',
  data: {
    upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
    kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
    selectedUpbjj: '',
    selectedKategori: '',
    filterMenipis: false,
    filterKosong: false,
    form: {
      kode: '',
      judul: '',
      kategori: '',
      upbjj: '',
      lokasiRak: '',
      qty: 0,
      safety: 0,
      catatanHTML: ''
    },
    stok: [
      {
        kode: "EKMA4116",
        judul: "Pengantar Manajemen",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R1-A3",
        harga: 65000,
        qty: 28,
        safety: 20,
        catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
      },
      {
        kode: "EKMA4115",
        judul: "Pengantar Akuntansi",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R1-A4",
        harga: 60000,
        qty: 7,
        safety: 15,
        catatanHTML: "<strong>Cover baru</strong>"
      },
      {
        kode: "BIOL4201",
        judul: "Biologi Umum (Praktikum)",
        kategori: "Praktikum",
        upbjj: "Surabaya",
        lokasiRak: "R3-B2",
        harga: 80000,
        qty: 12,
        safety: 10,
        catatanHTML: "Butuh <u>pendingin</u> untuk kit basah"
      },
      {
        kode: "FISIP4001",
        judul: "Dasar-Dasar Sosiologi",
        kategori: "MK Pilihan",
        upbjj: "Makassar",
        lokasiRak: "R2-C1",
        harga: 55000,
        qty: 2,
        safety: 8,
        catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder"
      }
    ]
  },
  computed: {
    filteredStok() {
      return this.stok.filter(item => {
        const cocokUpbjj = !this.selectedUpbjj || item.upbjj === this.selectedUpbjj;
        const cocokKategori = !this.selectedKategori || item.kategori === this.selectedKategori;
        const cocokMenipis = !this.filterMenipis || item.qty < item.safety;
        const cocokKosong = !this.filterKosong || item.qty === 0;
        return cocokUpbjj && cocokKategori && cocokMenipis && cocokKosong;
      });
    }
  },
  methods: {
    sortBy(field) {
      this.stok.sort((a, b) => {
        if (typeof a[field] === 'number') return b[field] - a[field];
        return a[field].localeCompare(b[field]);
      });
    },
    statusClass(item) {
      if (item.qty === 0) return 'status-kosong';
      if (item.qty < item.safety) return 'status-menipis';
      return 'status-aman';
    },
    statusText(item) {
      if (item.qty === 0) return 'Kosong';
      if (item.qty < item.safety) return 'Menipis';
      return 'Aman';
    },
    resetFilter() {
      this.selectedUpbjj = '';
      this.selectedKategori = '';
      this.filterMenipis = false;
      this.filterKosong = false;
    },
    updateKategoriOptions() {
      // Bisa dikembangkan jika kategori tergantung UT-Daerah
    },
    tambahStok() {
      const duplikat = this.stok.find(item => item.kode === this.form.kode);
      if (duplikat) {
        alert('❌ Kode sudah ada. Gunakan kode unik.');
        return;
      }
      this.stok.push({ ...this.form });
      this.resetForm();
    },
    editItem(item) {
      this.form = { ...item };
    },
    resetForm() {
      this.form = {
        kode: '',
        judul: '',
        kategori: '',
        upbjj: '',
        lokasiRak: '',
        qty: 0,
        safety: 0,
        catatanHTML: ''
      };
    }
  }
});