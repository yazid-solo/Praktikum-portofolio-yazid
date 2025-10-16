function showMessage() {
  alert("Semangat Belajar Web!");
}

var i = 0;
var txt = 'Saya Muchamad Yazid Ardani';
var speed = 150;

function typeWriter() {
  if (i < txt.length) {
    document.getElementById("demo").innerHTML += txt.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}

window.onload = function () {
  showMessage();
  typeWriter();
};

// Tangani pengiriman form
document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault(); // Mencegah reload halaman

  const nama = document.getElementById("nama").value;
  const email = document.getElementById("email").value;
  const pesan = document.getElementById("pesan").value;

  alert(`Terima kasih, ${nama}! Pesan Anda sudah dikirim:\n\n"${pesan}"\n\nKami akan menghubungi Anda di ${email}.`);
  
  // Reset form setelah kirim
  this.reset();
});

// Tambahkan efek fokus pada input
const inputs = document.querySelectorAll("input, textarea");    
inputs.forEach(input => {
  input.addEventListener("focus", function () {
    this.style.borderColor = "#4CAF50";
  });
  input.addEventListener("blur", function () {
    this.style.borderColor = "#ccc";
  });
});

// Tambahkan efek hover pada tombol
const submitButton = document.querySelector(".submit-btn");
submitButton.addEventListener("mouseover", function () {
  this.style.backgroundColor = "#45a049";
});

submitButton.addEventListener("mouseout", function () {
  this.style.backgroundColor = "#4CAF50";
});   


