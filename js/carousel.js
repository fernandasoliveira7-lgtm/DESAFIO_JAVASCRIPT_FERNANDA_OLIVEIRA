class CarouselItem {
  constructor(image, title, url) {
    this.image = image;
    this.title = title;
    this.url = url;
  }
}

class Carousel {
  static items = [];

  constructor(intervalMs = 4000) {
    this.index = 0;
    this.intervalMs = intervalMs;
    this.intervalId = null;

    this.container =
      document.querySelector('#Carousel') ||
      document.querySelector('#carousel');
    this.titleDiv =
      document.querySelector('#carousel-title') ||
      document.querySelector('#Carousel-Title') ||
      document.querySelector('.carousel-title');

    if (!this.container) {
      this.container = document.createElement('div');
      this.container.id = 'Carousel';
      document.body.prepend(this.container);
    }

    if (!this.titleDiv) {
      this.titleDiv = document.createElement('div');
      this.titleDiv.id = 'carousel-title';
      this.container.after(this.titleDiv);
    }

    this.setupItemsFromDOM();
    if (Carousel.items.length === 0) this.setupFallbackItems();

    this.addNavigationButtons();

    this.show(this.index);
  }

  setupItemsFromDOM() {
    const domItems = document.querySelectorAll('.carousel-item');
    domItems.forEach((i) => {
      const img = i.getAttribute('data-image');
      const title = i.getAttribute('data-title') || '';
      const url = i.getAttribute('data-url') || '#';
      if (img) Carousel.items.push(new CarouselItem(img, title, url));
    });
  }

  setupFallbackItems() {
    Carousel.items = [
      new CarouselItem('img/imagem_1.jpg', 'Esta é a nova Ranger Ford.', 'lancamento.html'),
      new CarouselItem('img/imagem_2.jpg', '', 'lancamento.html'),
      new CarouselItem('img/imagem_3.jpg', 'Nova Ford Bronco Sport 2022.', 'lancamento.html')
    ];
  }

  start() {
    if (this.intervalId) clearInterval(this.intervalId);
    this.intervalId = setInterval(() => this.next(), this.intervalMs);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  next() {
    this.index = (this.index + 1) % Carousel.items.length;
    this.show(this.index);
  }

  prev() {
    this.index = (this.index - 1 + Carousel.items.length) % Carousel.items.length;
    this.show(this.index);
  }

  show(idx) {
    const item = Carousel.items[idx];
    this.container.style.backgroundImage = `url('${item.image}')`;
    this.container.style.backgroundSize = 'cover';
    this.container.style.backgroundPosition = 'center';
    this.container.style.minHeight = '300px';
    this.container.style.transition = 'background-image 0.5s ease-in-out';

    this.titleDiv.innerHTML = `<a href="${item.url}" style="color:inherit; text-decoration:none;">${item.title}</a>`;
    this.titleDiv.style.padding = '12px';
    this.titleDiv.style.fontSize = '1.2rem';
  }

  addNavigationButtons() {
    const prevBtn = document.createElement('button');
    const nextBtn = document.createElement('button');

    prevBtn.textContent = '⬅';
    nextBtn.textContent = '➡';

    Object.assign(prevBtn.style, {
      position: 'absolute',
      top: '50%',
      left: '20px',
      transform: 'translateY(-50%)',
      backgroundColor: 'rgba(0,0,0,0.5)',
      color: 'white',
      border: 'none',
      borderRadius: '50%',
      width: '40px',
      height: '40px',
      fontSize: '20px',
      cursor: 'pointer'
    });

    Object.assign(nextBtn.style, {
      position: 'absolute',
      top: '50%',
      right: '20px',
      transform: 'translateY(-50%)',
      backgroundColor: 'rgba(0,0,0,0.5)',
      color: 'white',
      border: 'none',
      borderRadius: '50%',
      width: '40px',
      height: '40px',
      fontSize: '20px',
      cursor: 'pointer'
    });

    prevBtn.addEventListener('click', () => {
      this.stop(); 
      this.prev();
      this.start(); 
    });

    nextBtn.addEventListener('click', () => {
      this.stop();
      this.next();
      this.start();
    });

    this.container.style.position = 'relative';
    this.container.appendChild(prevBtn);
    this.container.appendChild(nextBtn);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const carousel = new Carousel(4000);
  carousel.start();
  window.__carouselInstance = carousel;
});
