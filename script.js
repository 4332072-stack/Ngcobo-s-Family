// TYPING EFFECT
const text = "WELCOME TO THE NGCOBO'S FAMILY";

let index = 0;

function typeText() {

    if(index < text.length) {

        document.querySelector('.typing-text').innerHTML += text.charAt(index);

        index++;

        setTimeout(typeText, 100);
    }
}

window.onload = typeText;

// POPUP
function openPopup(image, title, message) {

    document.getElementById('popup').classList.add('active');

    document.getElementById('popup-img').src = image;

    document.getElementById('popup-title').innerText = title;

    document.getElementById('popup-message').innerText = message;
}

function closePopup() {

    document.getElementById('popup').classList.remove('active');
}

// AUTO SLIDE
const slider = document.querySelector('.slider-container');

let scrollAmount = 0;

setInterval(() => {

    if(scrollAmount >= slider.scrollWidth - slider.clientWidth) {
        scrollAmount = 0;
    }
    else {
        scrollAmount += 320;
    }

    slider.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
    });

}, 3000);
