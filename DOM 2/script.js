// const judul = document.querySelector('#judul');
// judul.innerText = 'Judul pertama telah di ubah';
// judul.style.color = 'pink';
// judul.style.backgroundColor = 'black';
// judul.style.textAlign = 'center';

// const paragraf = document.querySelector('.paragraf');
// paragraf.innerText = 'ini paragraf pertama telah di ubah';

// const paragraf2 = document.querySelector('span');
// paragraf2.innerText = ('ini paragraf kedua telah di ubah');

// const h2 = document.querySelectorAll('h2');
// h2[0].innerText = ('h2 pertama telah di ubah');
// h2[1].innerText = ('h2 kedua telah di ubah');

function login() {
    alert('terima kasih sudah mengklik tombol ini');
}
const buttonclick = document.querySelector('#buttonclick');
buttonclick.onclick = function(){
    alert("terima kasih sudah mengklik tombol ini");
}

const buttonadd = document.querySelector('#eventadd');
buttonadd.addEventListener('click', function(){
    alert("terima kasih sudah mengklik tombol ini");
});

