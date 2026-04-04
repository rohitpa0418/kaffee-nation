/* ============================================================
   THE KAFFEE NATION — LIGHTBOX JS
   Image Gallery Lightbox
   ============================================================ */

'use strict';

class Lightbox {
  constructor() {
    this.lightbox = document.getElementById('lightbox');
    if (!this.lightbox) return;
    this.img = this.lightbox.querySelector('.lightbox-image');
    this.caption = this.lightbox.querySelector('.lightbox-caption');
    this.close = this.lightbox.querySelector('.lightbox-close');
    this.prev = this.lightbox.querySelector('.lightbox-nav.prev');
    this.next = this.lightbox.querySelector('.lightbox-nav.next');
    this.images = [];
    this.current = 0;
    this.startX = 0;
    this.init();
  }

  init() {
    // Gather all lightbox-able images
    this.buildImageSet();

    // Close handlers
    this.close?.addEventListener('click', () => this.closeLightbox());
    this.lightbox.addEventListener('click', (e) => {
      if (e.target === this.lightbox) this.closeLightbox();
    });

    // Navigation
    this.prev?.addEventListener('click', () => this.prevImg());
    this.next?.addEventListener('click', () => this.nextImg());

    // Keyboard
    document.addEventListener('keydown', (e) => {
      if (!this.lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') this.closeLightbox();
      if (e.key === 'ArrowLeft') this.prevImg();
      if (e.key === 'ArrowRight') this.nextImg();
    });

    // Touch/swipe
    this.lightbox.addEventListener('touchstart', (e) => {
      this.startX = e.touches[0].clientX;
    }, { passive: true });

    this.lightbox.addEventListener('touchend', (e) => {
      const diff = this.startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? this.nextImg() : this.prevImg();
      }
    });
  }

  buildImageSet() {
    document.querySelectorAll('[data-lightbox]').forEach((el, i) => {
      const src = el.dataset.src || el.querySelector('img')?.src || el.src || '';
      const name = el.dataset.name || el.dataset.caption || '';
      const price = el.dataset.price || '';
      const desc = el.dataset.desc || '';

      this.images.push({ src, name, price, desc, el });

      el.addEventListener('click', () => {
        this.current = i;
        this.openLightbox(src, name, price, desc);
      });
    });
  }

  openLightbox(src, name, price, desc) {
    if (!this.lightbox || !this.img) return;
    this.img.src = src;
    this.img.alt = name;
    if (this.caption) {
      this.caption.innerHTML = `
        <strong style="font-family:var(--font-display);font-size:1.1rem;color:#F0E6D3">${name}</strong>
        ${price ? `<span style="font-family:var(--font-mono);color:var(--color-accent);margin:0 0.5rem">${price}</span>` : ''}
        ${desc ? `<br><span style="color:rgba(240,230,211,0.6);font-size:0.85rem">${desc}</span>` : ''}
      `;
    }
    this.lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    this.updateNav();
  }

  closeLightbox() {
    this.lightbox.classList.remove('open');
    document.body.style.overflow = '';
    if (this.img) setTimeout(() => { this.img.src = ''; }, 300);
  }

  prevImg() {
    this.current = (this.current - 1 + this.images.length) % this.images.length;
    const { src, name, price, desc } = this.images[this.current];
    this.updateImage(src, name, price, desc);
  }

  nextImg() {
    this.current = (this.current + 1) % this.images.length;
    const { src, name, price, desc } = this.images[this.current];
    this.updateImage(src, name, price, desc);
  }

  updateImage(src, name, price, desc) {
    if (!this.img) return;
    this.img.style.opacity = '0';
    setTimeout(() => {
      this.img.src = src;
      this.img.alt = name;
      if (this.caption) {
        this.caption.innerHTML = `
          <strong style="font-family:var(--font-display);font-size:1.1rem;color:#F0E6D3">${name}</strong>
          ${price ? `<span style="font-family:var(--font-mono);color:var(--color-accent);margin:0 0.5rem">${price}</span>` : ''}
          ${desc ? `<br><span style="color:rgba(240,230,211,0.6);font-size:0.85rem">${desc}</span>` : ''}
        `;
      }
      this.img.style.opacity = '1';
    }, 200);
    this.updateNav();
  }

  updateNav() {
    if (this.prev) this.prev.style.display = this.images.length > 1 ? 'flex' : 'none';
    if (this.next) this.next.style.display = this.images.length > 1 ? 'flex' : 'none';
  }
}

document.addEventListener('DOMContentLoaded', () => new Lightbox());
