/**
 * Portfolio Landing Page Micro-Interactions & Bento Grid Effects
 * Features:
 * - Dynamic mouse spotlight tracking on Bento cards
 * - Clipboard copy with toast notification
 * - Palette swatch click-to-copy
 * - Lucide icons initialization
 * - Smooth navigation
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons with resilience
  function initLucide() {
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
      lucide.createIcons();
    } else {
      setTimeout(() => {
        if (typeof lucide !== 'undefined' && lucide.createIcons) {
          lucide.createIcons();
        }
      }, 500);
    }
  }
  initLucide();

  // Spotlight Mouse Tracking for Bento Cards
  const bentoCards = document.querySelectorAll('.bento-card');
  
  bentoCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // Toast Notification Helper
  const toast = document.getElementById('toast-notification');
  const toastMessage = document.getElementById('toast-message');
  let toastTimeout = null;

  function showToast(message) {
    if (!toast) return;
    
    if (toastMessage) {
      toastMessage.textContent = message;
    }
    
    toast.classList.add('active');
    
    if (toastTimeout) {
      clearTimeout(toastTimeout);
    }
    
    toastTimeout = setTimeout(() => {
      toast.classList.remove('active');
    }, 3200);
  }

  // Copy Email Functionality
  const copyButtons = document.querySelectorAll('.js-copy-email');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const email = btn.getAttribute('data-email') || 'ibrahimestefan.munoz@gmail.com';
      
      navigator.clipboard.writeText(email).then(() => {
        showToast(`Correo copiado al portapapeles: ${email}`);
        
        // Visual feedback on button
        const indicator = btn.querySelector('.copy-indicator');
        if (indicator) {
          const originalText = indicator.textContent;
          indicator.textContent = '¡Copiado! ✓';
          setTimeout(() => {
            indicator.textContent = originalText;
          }, 2000);
        }
      }).catch(err => {
        console.error('Error al copiar correo:', err);
        showToast('No se pudo copiar el correo.');
      });
    });
  });

  // Palette Swatches Interactive Copy
  const swatches = document.querySelectorAll('.palette-swatch-box');
  swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      const hex = swatch.getAttribute('data-hex');
      const name = swatch.getAttribute('data-name');
      if (hex) {
        navigator.clipboard.writeText(hex).then(() => {
          showToast(`Color ${name} (${hex}) copiado al portapapeles.`);
        });
      }
    });
  });

  // Interactive Live Status Indicator
  const statusTime = document.getElementById('current-local-time');
  if (statusTime) {
    const updateTime = () => {
      const now = new Date();
      statusTime.textContent = now.toLocaleTimeString('es-CL', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    };
    updateTime();
    setInterval(updateTime, 1000);
  }
});
