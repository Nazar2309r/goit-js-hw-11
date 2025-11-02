import { getImagesByQuery } from './pixabay-api.js';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import SimpleLightbox from 'simplelightbox';
import 'simplelightbox/dist/simple-lightbox.min.css';

// ======= DOM ЕЛЕМЕНТИ =======
const searchForm = document.querySelector('.form');
const textInput = searchForm.querySelector('input[name="search-text"]');
const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader'); // <div class="loader"></div> у HTML

if (!searchForm || !textInput || !gallery) {
  console.error('Форма, інпут або галерея не знайдені в DOM!');
} else {
  searchForm.addEventListener('submit', handleSearch);
}

// ======= LIGHTBOX =======
const lightbox = new SimpleLightbox('.gallery a', {
  captionsData: 'alt',
  captionPosition: 'bottom',
  captionDelay: 250,
});

// ======= ГОЛОВНА ФУНКЦІЯ =======
function handleSearch(event) {
  event.preventDefault();

  const queryValue = textInput.value.trim();

  if (!queryValue) {
    iziToast.warning({
      title: 'Warning',
      message: 'Введіть, будь ласка, пошуковий запит.',
      position: 'topRight',
    });
    return;
  }

  clearGallery();
  showLoader();

  const startTime = Date.now(); // час початку завантаження

  getImagesByQuery(queryValue)
    .then(data => {
      const images = data.hits || [];

      if (images.length === 0) {
        iziToast.info({
          title: 'No results',
          message:
            'На жаль, немає зображень за цим запитом. Спробуйте інший варіант!',
          position: 'topRight',
          backgroundColor: 'red',
          messageColor: '#fff',
          titleColor: '#fff',
          timeout: 4000,
          maxWidth: 400,
        });
        return;
      }

      createGallery(images);
    })
    .catch(error => {
      console.error('Помилка при запиті:', error);
      iziToast.error({
        title: 'Error',
        message: 'Помилка запиту. Спробуйте пізніше.',
        position: 'topRight',
      });
    })
    .finally(() => {
      // гарантуємо, що лоадер видно мінімум 1 секунду
      const elapsed = Date.now() - startTime;
      const minDisplayTime = 1000; // 1 секунда
      const remaining = Math.max(minDisplayTime - elapsed, 0);
      setTimeout(() => {
        hideLoader();
        searchForm.reset();
      }, remaining);
    });
}

// ======= 1. Очистка галереї =======
function clearGallery() {
  gallery.innerHTML = '';
}

// ======= 2. Створення галереї =======
function createGallery(images) {
  const markup = images
    .map(img => {
      const {
        webformatURL,
        largeImageURL,
        tags,
        likes = 0,
        views = 0,
        comments = 0,
        downloads = 0,
      } = img;

      return `
        <li class="gallery__item">
          <div class="photo-card">
            <a class="gallery__link" href="${largeImageURL}">
              <img class="gallery__image" src="${webformatURL}" alt="${tags}" loading="lazy" />
            </a>
          </div>
          <div class="info">
            <p class="info-item"><b>Likes:</b> <span>${likes}</span></p>
            <p class="info-item"><b>Views:</b> <span>${views}</span></p>
            <p class="info-item"><b>Comments:</b> <span>${comments}</span></p>
            <p class="info-item"><b>Downloads:</b> <span>${downloads}</span></p>
          </div>
        </li>`;
    })
    .join('');

  gallery.insertAdjacentHTML('beforeend', markup);
  lightbox.refresh(); // оновлюємо після рендеру
}



// ======= 3. Показати лоадер =======

function showLoader() {
  loader.textContent = 'Loading images, please await...'; // додаємо текст
  loader.classList.add('visible');
}
// ======= 4. Приховати лоадер =======
function hideLoader() {
  loader.textContent = ''; // очищаємо текст
  loader.classList.remove('visible');
}
