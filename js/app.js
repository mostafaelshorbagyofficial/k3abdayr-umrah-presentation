/**
 * K3AB DAYR — UMRAH SPECIAL (SEASON 3) | PRESENTED BY PROMEDIA
 * Interactive Presentation Engine with Bilingual Support (AR / EN)
 */

document.addEventListener('DOMContentLoaded', () => {
  const promediaIntro = document.getElementById('promedia-intro');
  const enterBtn = document.getElementById('enterPresentationBtn');
  const sections = Array.from(document.querySelectorAll('.slide-section'));
  const navTrack = document.querySelector('.nav-timeline-fill');
  const navSteps = Array.from(document.querySelectorAll('.nav-timeline-step'));
  const navCounterCurrent = document.querySelector('.nav-counter-current');
  const navCounterTotal = document.querySelector('.nav-counter-total');
  const navbar = document.querySelector('.top-navbar');
  const prevBtn = document.getElementById('prevSlideBtn');
  const nextBtn = document.getElementById('nextSlideBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const galleryModal = document.getElementById('galleryModal');
  const videoModal = document.getElementById('videoModal');
  const modalCloseBtns = document.querySelectorAll('.modal-close-btn');
  const langBtns = document.querySelectorAll('.lang-btn');

  let currentSectionIndex = -1; // -1 means ProMedia Intro Screen (00)
  let currentLang = 'ar';
  const totalSections = sections.length;

  if (navCounterTotal) {
    navCounterTotal.textContent = String(totalSections).padStart(2, '0');
  }

  const timelineTitles = {
    ar: [
      '01 الغلاف', '02 البرنامج والأوترو', '03 رحلة البرنامج', '04 الزوزات',
      '05 الهجان', '06 لماذا هم؟', '07 موسم جديد', '08 التجربة',
      '09 الجمهور (+13M)', '10 الأدوار اتبدلت', '11 القصة', '12 المفاجأة',
      '13 لماذا العمرة؟', '14 لماذا السعودية؟', '15 الرحلة', '16 5 حلقات',
      '17 حزمة المحتوى', '18 النشر', '19 العرض المالي', '20 الصورة الكاملة', '21 الختام'
    ],
    en: [
      '01 Cover', '02 The Show & Outro', '03 Journey So Far', '04 The Zozat',
      '05 Elhagan', '06 Why Them', '07 Why Return', '08 The Experience',
      '09 Audience (+13M)', '10 The Twist', '11 The Story', '12 The Surprise',
      '13 Why Umrah', '14 Why Saudi Arabia', '15 The Trip', '16 5 Episodes',
      '17 Content Package', '18 Distribution', '19 Financial Terms', '20 Big Picture', '21 Closing'
    ]
  };

  const pageTitles = {
    ar: 'بروميديا تقدم: كعب داير | الموسم الثالث — عمرة',
    en: 'ProMedia Presents: K3AB DAYR | Season 3 — Umrah Special'
  };

  function setLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'ar';

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.title = pageTitles[currentLang];

    langBtns.forEach(btn => {
      if (btn.getAttribute('data-lang') === currentLang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    navSteps.forEach((step, idx) => {
      const tooltip = step.querySelector('.nav-timeline-tooltip');
      const dot = step.querySelector('.nav-timeline-dot');
      const label = timelineTitles[currentLang][idx] || `Slide ${idx + 1}`;
      if (tooltip) tooltip.textContent = label;
      if (dot) dot.setAttribute('aria-label', label);
    });

    try {
      localStorage.setItem('k3abdayr_umrah_lang', currentLang);
    } catch (e) {}

    if (currentSectionIndex < 0) {
      showIntroState();
    } else {
      updateNav(currentSectionIndex);
    }
  }

  langBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      setLanguage(btn.getAttribute('data-lang'));
    });
  });

  function showIntroState() {
    currentSectionIndex = -1;
    if (navbar) navbar.classList.add('is-dark-section');
    if (navCounterCurrent) navCounterCurrent.textContent = '00';
    if (navTrack) navTrack.style.width = '0%';
    navSteps.forEach(s => s.classList.remove('active', 'passed'));
  }

  // Update Navigation UI
  function updateNav(index) {
    currentSectionIndex = index;

    if (navCounterCurrent) {
      navCounterCurrent.textContent = String(index + 1).padStart(2, '0');
    }

    if (navTrack) {
      const progressPercent = (index / Math.max(1, totalSections - 1)) * 100;
      navTrack.style.width = `${Math.max(4, progressPercent)}%`;
    }

    navSteps.forEach((step, i) => {
      if (i === index) {
        step.classList.add('active');
        step.classList.remove('passed');
      } else if (i < index) {
        step.classList.remove('active');
        step.classList.add('passed');
      } else {
        step.classList.remove('active', 'passed');
      }
    });

    const activeSection = sections[index];
    if (activeSection && navbar) {
      const isDark =
        activeSection.classList.contains('theme-cinematic') ||
        activeSection.classList.contains('theme-blue') ||
        activeSection.classList.contains('cover-section') ||
        activeSection.classList.contains('closing-section');

      if (isDark) {
        navbar.classList.add('is-dark-section');
      } else {
        navbar.classList.remove('is-dark-section');
      }
    }
  }

  // Intersection Observer for Smooth Scrolling
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -20% 0px',
    threshold: 0.2
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const index = sections.indexOf(entry.target);
        if (index !== -1) {
          updateNav(index);
        }
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  if (promediaIntro) {
    const introObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          showIntroState();
        }
      });
    }, { threshold: 0.4 });
    introObserver.observe(promediaIntro);
  }

  function goToIntro() {
    if (promediaIntro) {
      promediaIntro.scrollIntoView({ behavior: 'smooth' });
      showIntroState();
    } else {
      goToSlide(0);
    }
  }

  function goToSlide(index) {
    if (index < 0) {
      goToIntro();
      return;
    }
    if (index >= totalSections) return;
    const targetSection = sections[index];
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  if (enterBtn) {
    enterBtn.addEventListener('click', (e) => {
      e.preventDefault();
      goToSlide(0);
    });
  }

  // Timeline dot clicks
  navSteps.forEach((step, i) => {
    step.addEventListener('click', () => {
      goToSlide(i);
    });
  });

  // Next / Prev button listeners
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentSectionIndex <= 0) {
        goToIntro();
      } else {
        goToSlide(currentSectionIndex - 1);
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentSectionIndex < 0) {
        goToSlide(0);
      } else {
        goToSlide(Math.min(totalSections - 1, currentSectionIndex + 1));
      }
    });
  }

  // Keyboard Navigation (RTL & LTR aware)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      return;
    }

    const isRtl = document.documentElement.dir === 'rtl';

    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      if (currentSectionIndex < 0) {
        goToSlide(0);
      } else {
        goToSlide(Math.min(totalSections - 1, currentSectionIndex + 1));
      }
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      if (currentSectionIndex <= 0) {
        goToIntro();
      } else {
        goToSlide(currentSectionIndex - 1);
      }
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (isRtl) {
        if (currentSectionIndex <= 0) goToIntro();
        else goToSlide(currentSectionIndex - 1);
      } else {
        if (currentSectionIndex < 0) goToSlide(0);
        else goToSlide(Math.min(totalSections - 1, currentSectionIndex + 1));
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (isRtl) {
        if (currentSectionIndex < 0) goToSlide(0);
        else goToSlide(Math.min(totalSections - 1, currentSectionIndex + 1));
      } else {
        if (currentSectionIndex <= 0) goToIntro();
        else goToSlide(currentSectionIndex - 1);
      }
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToIntro();
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(totalSections - 1);
    } else if (e.key === 'f' || e.key === 'F') {
      toggleFullscreen();
    }
  });

  // Fullscreen Handler with cross-browser Android & iOS guard
  function toggleFullscreen() {
    const isFullscreen = document.fullscreenElement || document.webkitFullscreenElement;
    if (!isFullscreen) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(err => {
          console.warn(`Fullscreen error: ${err.message}`);
        });
      } else if (document.documentElement.webkitRequestFullscreen) {
        document.documentElement.webkitRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    }
  }

  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', toggleFullscreen);
  }

  // Modal Handlers with scroll lock & restore
  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
  }

  function closeAllModals() {
    if (galleryModal) galleryModal.classList.remove('active');
    if (videoModal) videoModal.classList.remove('active');
    document.body.style.overflow = '';
    document.body.style.overflowX = 'hidden';
    document.documentElement.style.overflow = '';
    document.documentElement.style.overflowX = 'hidden';
  }

  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', closeAllModals);
  });

  [galleryModal, videoModal].forEach(modal => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeAllModals();
      });
    }
  });

  // Gallery Trigger Hooks (bilingual title support)
  document.querySelectorAll('[data-gallery-src]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const imgSrc = el.getAttribute('data-gallery-src');
      const imgTitle =
        currentLang === 'en'
          ? (el.getAttribute('data-gallery-title-en') || el.getAttribute('data-gallery-title') || '')
          : (el.getAttribute('data-gallery-title') || '');

      const modalImg = document.getElementById('galleryModalImg');
      const modalTitle = document.getElementById('galleryModalTitle');

      if (modalImg) modalImg.src = imgSrc;
      if (modalTitle) modalTitle.textContent = imgTitle;
      openModal(galleryModal);
    });
  });

  // Video Reference Trigger Hooks
  document.querySelectorAll('[data-video-url]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const videoUrl = el.getAttribute('data-video-url');
      const videoTitle = el.getAttribute('data-video-title') || 'Instagram Reel Reference';
      const videoDesc = el.getAttribute('data-video-desc') || '';

      const modalTitle = document.getElementById('videoModalTitle');
      const modalDesc = document.getElementById('videoModalDesc');
      const modalLink = document.getElementById('videoModalLink');

      if (modalTitle) modalTitle.textContent = videoTitle;
      if (modalDesc) modalDesc.textContent = videoDesc;
      if (modalLink) modalLink.href = videoUrl;

      openModal(videoModal);
    });
  });

  // Video Player Fullscreen & Viewport Restorer (Android & iOS)
  const outroVideo = document.querySelector('.outro-main-video-el');
  if (outroVideo) {
    outroVideo.setAttribute('playsinline', '');
    outroVideo.setAttribute('webkit-playsinline', 'true');
    outroVideo.setAttribute('x5-playsinline', 'true');

    const restorePlayerLayout = () => {
      document.body.style.overflow = '';
      document.body.style.overflowX = 'hidden';
      document.documentElement.style.overflow = '';
      document.documentElement.style.overflowX = 'hidden';
      outroVideo.style.width = '100%';
      outroVideo.style.height = '100%';
      outroVideo.style.objectFit = 'contain';
    };

    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        restorePlayerLayout();
      }
    });
    document.addEventListener('webkitfullscreenchange', () => {
      if (!document.webkitFullscreenElement) {
        restorePlayerLayout();
      }
    });
    outroVideo.addEventListener('webkitendfullscreen', restorePlayerLayout);
  }

  // Default to Arabic on load (or restore saved preference)
  let initialLang = 'ar';
  try {
    const saved = localStorage.getItem('k3abdayr_umrah_lang');
    if (saved === 'en' || saved === 'ar') {
      initialLang = saved;
    }
  } catch (e) {}

  setLanguage(initialLang);
  showIntroState();
});
