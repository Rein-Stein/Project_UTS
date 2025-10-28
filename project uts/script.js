// Array untuk menyimpan data mahasiswa
let dataMahasiswa = [];

// Tangkap elemen form dan tabel
const form = document.getElementById('formMahasiswa');
const tbody = document.querySelector('#tabelMahasiswa tbody');
const jumlahData = document.getElementById('jumlahData');

// Event ketika form dikirim
form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Ambil data dari input
    const nama = document.getElementById('nama').value.trim();
    const nim = document.getElementById('nim').value.trim();
    const semester = document.getElementById('semester').value.trim();
    const prodi = document.getElementById('prodi').value.trim();
    const email = document.getElementById('email').value.trim();

    // Validasi sederhana
    if (!nama || !nim || !semester || !prodi || !email) {
        alert("Semua field harus diisi!");
        return;
    }

    // Buat objek mahasiswa
    const mahasiswa = { nama, nim, semester, prodi, email };

    // Simpan ke array
    dataMahasiswa.push(mahasiswa);

    // Tampilkan di console
    console.log("Data Mahasiswa:", dataMahasiswa);

    // Perbarui tabel
    updateTabel();

    // Reset form agar kosong kembali
    form.reset();
});

// Fungsi untuk memperbarui tabel
function updateTabel() {
    tbody.innerHTML = ""; // Kosongkan isi tabel sebelumnya

    dataMahasiswa.forEach((mhs, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${mhs.nama}</td>
                <td>${mhs.nim}</td>
                <td>${mhs.semester}</td>
                <td>${mhs.prodi}</td>
                <td>${mhs.email}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });

    // Tampilkan jumlah data
    jumlahData.textContent = dataMahasiswa.length;
}
