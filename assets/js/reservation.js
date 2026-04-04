/* ============================================================
   THE KAFFEE NATION — RESERVATION JS
   Table Reservation System
   ============================================================ */

'use strict';

class ReservationSystem {
  constructor() {
    this.form = document.getElementById('reservationForm');
    if (!this.form) return;
    this.guestCount = 2;
    this.branch = this.form.dataset.branch || 'Kalyan – Sai Chowk';
    this.phone = this.form.dataset.phone || '+918689847120';
    this.init();
  }

  init() {
    // Guest stepper
    const decBtn = document.getElementById('guestDec');
    const incBtn = document.getElementById('guestInc');
    const countEl = document.getElementById('guestCount');

    decBtn?.addEventListener('click', () => {
      if (this.guestCount > 1) {
        this.guestCount--;
        if (countEl) countEl.textContent = this.guestCount;
      }
    });

    incBtn?.addEventListener('click', () => {
      if (this.guestCount < 10) {
        this.guestCount++;
        if (countEl) countEl.textContent = this.guestCount;
      }
    });

    // Set minimum date to today
    const dateInput = this.form.querySelector('input[type="date"]');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.min = today;
      dateInput.value = today;
    }

    // Set default time
    const timeInput = this.form.querySelector('input[type="time"]');
    if (timeInput) timeInput.value = '18:00';

    // Form submission
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));

    // WhatsApp fallback
    const waBtn = document.getElementById('reserveWhatsApp');
    waBtn?.addEventListener('click', () => this.openWhatsApp());

    // Input validation styling
    this.form.querySelectorAll('input, textarea, select').forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
    });
  }

  validateField(input) {
    const isValid = input.checkValidity();
    input.style.borderColor = isValid ? 'rgba(200,169,126,0.25)' : '#e74c3c';
    if (!isValid) {
      input.style.boxShadow = '0 0 0 3px rgba(231,76,60,0.12)';
    } else {
      input.style.boxShadow = '';
    }
  }

  handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(this.form);
    const name = data.get('name') || '';
    const phone = data.get('phone') || '';
    const date = data.get('date') || '';
    const time = data.get('time') || '';
    const requests = data.get('requests') || '';

    // Show loading state
    const submitBtn = this.form.querySelector('.reservation-submit');
    const originalText = submitBtn?.textContent;
    if (submitBtn) {
      submitBtn.textContent = 'Confirming...';
      submitBtn.disabled = true;
    }

    // Simulate API call
    setTimeout(() => {
      this.showSuccess(name, date, time, this.guestCount);
      this.form.reset();
      if (submitBtn) {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }

      // Pre-fill WhatsApp button with details
      const waBtn = document.getElementById('reserveWhatsApp');
      if (waBtn) {
        waBtn.dataset.name = name;
        waBtn.dataset.date = date;
        waBtn.dataset.time = time;
        waBtn.dataset.guests = this.guestCount;
      }
    }, 1500);
  }

  showSuccess(name, date, time, guests) {
    const success = document.getElementById('reservationSuccess');
    const formContent = document.getElementById('reservationFormContent');
    const dateFormatted = date ? new Date(date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : date;

    if (success) {
      const details = success.querySelector('.reservation-details');
      if (details) {
        details.innerHTML = `
          <div style="background:rgba(200,169,126,0.08);border-radius:12px;padding:1rem 1.5rem;text-align:left;width:100%">
            <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--color-text-light);margin-bottom:0.5rem">BOOKING DETAILS</p>
            <p><strong>${name}</strong> · ${guests} guest${guests > 1 ? 's' : ''}</p>
            <p style="font-family:var(--font-mono);font-size:0.8rem;color:var(--color-accent)">${dateFormatted} at ${time}</p>
            <p style="font-size:0.8rem;color:var(--color-text-light)">${this.branch}</p>
          </div>
        `;
      }
      success.style.display = 'flex';
    }
    if (formContent) formContent.style.display = 'none';
  }

  openWhatsApp() {
    const name = this.form.querySelector('[name="name"]')?.value || '';
    const date = this.form.querySelector('[name="date"]')?.value || '';
    const time = this.form.querySelector('[name="time"]')?.value || '';
    const dateFormatted = date ? new Date(date).toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' }) : 'N/A';

    const msg = encodeURIComponent(
      `Hi! I'd like to reserve a table at The Kaffee Nation (${this.branch}).\n\n` +
      `Name: ${name || 'Not specified'}\n` +
      `Date: ${dateFormatted}\n` +
      `Time: ${time || 'N/A'}\n` +
      `Guests: ${this.guestCount}\n\n` +
      `Please confirm my reservation. Thank you!`
    );

    const phone = this.phone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
  }
}

document.addEventListener('DOMContentLoaded', () => new ReservationSystem());
