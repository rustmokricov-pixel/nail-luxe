// Проверка фотографий
const photos = document.querySelectorAll('.gallery img');

photos.forEach((photo) => {

    photo.addEventListener('error', () => {
        console.log('Не удалось загрузить фото:', photo.src);
    });

});

// Анимация появления фотографий
window.addEventListener('load', () => {

    photos.forEach((photo, index) => {
        photo.style.opacity = '0';

        setTimeout(() => {
            photo.style.transition = 'opacity 0.6s ease';
            photo.style.opacity = '1';
        }, index * 120);
    });

});