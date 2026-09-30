const formWrapper = document.querySelector('.form-wrapper');
const form = document.querySelector('#form');
const buttonWrapper = document.querySelector('.button-wrapper');
const submitButton = document.querySelector('#searchButton');
const clearButton = document.querySelector('#clearButton');
const searchInput = document.querySelector('#searchInput');
const imageWrapper = document.querySelector('.image-wrapper');
const lightbox = document.querySelector('#lightbox');
const lightboxImg = document.querySelector('#lightbox-img');
const closeBtn = document.querySelector('#closeBtn');

runEventListeners();
function runEventListeners() {
    form.addEventListener('submit', searchImage);
    clearButton.addEventListener('click', clear);
}

function clear(e) {
    searchInput.value = '';
    Array.from(imageWrapper.children).forEach((child) => child.remove());
}
function searchImage(e) {


    const value = searchInput.value.trim(); // Arama kutusundaki değeri alıyoruz
    imageWrapper.innerHTML = '';    // Arama yapıldığında önceki resimleri temizliyoruz

    fetch(`https://api.unsplash.com/search/photos?query=${value}`, {
        method: "GET",
        headers: {
            Authorization: "Client-ID uq4Inl-5mdY5Jvi077XUZu0CnnY5De-iitNiG3nGe-k"
        }
    })
        .then((res) => res.json())
        .then((data) => {
            Array.from(data.results).forEach((image) => {
                // console.log(image.urls.small);
                addImageToUI(image.urls.regular);
            })
        })

        .catch((err) => console.log(err));

    e.preventDefault(); // Sayfanın yenilenmesini engelliyoruz
}
function addImageToUI(url) {
    const div = document.createElement('div');
    div.className = 'card';
    const img = document.createElement('img');
    img.setAttribute('src', url);
    img.height = 200;
    img.width = 200;
    div.append(img);
    imageWrapper.append(div);
    img.addEventListener('click', function () {
        lightboxImg.setAttribute('src', url); // Tıklanan resmin linkini Büyük resme ver
        lightbox.style.display = 'flex'; // lightbox'ı görünür yap
    });
}
//çarpı butonuna basınca kapat
closeBtn.addEventListener('click', function () {
    lightbox.style.display = 'none';
});
//siyah arka plana (resmin dışında) tıklayınca da kapat
lightbox.addEventListener('click', function (e) {
    if (e.target !== lightboxImg) {
        lightbox.style.display = 'none';
    }
});

