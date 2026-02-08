let laki = 0;
let perempuan = 0;

const chart = new Chart(
    document.getElementById("grafikPendaftar"), {
        type: 'bar',
        data: {
            labels: ['Laki-laki', 'Perempuan'],
            datasets: [{
                label: 'Jumlah Pendaftar',
                data: [0, 0]
            }]
        }
    }
);

function validasiForm() {
    let nama = document.getElementById("nama").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let jk = document.getElementById("jk").value;

    let data = [nama, email, password, jk];

    // LOOPING – cek data kosong
    for (let i = 0; i < data.length; i++) {
        if (data[i] === "") {
            alert("Semua data wajib diisi!");
            return false;
        }
    }

    // IF ELSE – validasi password
    if (password.length < 6) {
        alert("Password minimal 6 karakter");
        return false;
    }

    // IF ELSE – hitung grafik
    if (jk === "Laki-laki") {
        laki++;
    } else {
        perempuan++;
    }

    chart.data.datasets[0].data = [laki, perempuan];
    chart.update();

    document.getElementById("successMsg").style.display = "block";
    document.getElementById("grafikContainer").style.display = "block";

    // PLAY AUDIO SAAT DAFTAR
    const audio = document.getElementById("soundDaftar");
    audio.currentTime = 0;
    audio.play();

    return false;
}