// get by id

const judul1 = document.getElementById("judul1");
judul1.innerText = ("judul 1 diubah");
judul1.innerHTML = ("<span>ini anak nya</span>"); // menggunakan innerHTML untuk memungkinkan tag html
judul1.style.color = "red"; // mengubah warna teks menjadi merah
// ----- get by class -----

const judul2 = document.getElementsByClassName("judul2");
judul2[0].innerText = ("judul 2 pppppp");
judul2[0].style.fontSize = "30px"; // mengubah ukuran font menjadi 30px
judul2[0].style.color = "blue"; // mengubah warna teks menjadi biru




// ----- get by tag name -----

const paragraf = document.getElementsByTagName("p");
paragraf[0].innerText = ("judul 3 diubah");
paragraf[0].style.fontStyle = "italic"; // mengubah gaya font menjadi italic
paragraf[0].style.color = "green"; // mengubah warna teks menjadi hijau 
