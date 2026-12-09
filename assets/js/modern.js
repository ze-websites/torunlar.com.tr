/* ==========================================================================
   TORUNLAR İNŞAAT & MİMARLIK — Modern Interactive Script
   Pure ES6 Vanilla JS (zero jQuery / zero external dependencies)
   ========================================================================== */

(function () {
  'use strict';

  const basePath = document.body.getAttribute('data-base') || '';

  // Real project data extracted from existing site & project galleries
  const PROJECTS = {
    '5': {
      id: '5',
      title: 'Kartal Konut Projesi',
      category: 'devam-eden',
      statusLabel: 'Devam Eden',
      statusClass: 'status-ongoing',
      location: 'Kartal, İstanbul',
      type: 'Modern Konut & Dış Cephe Uygulaması',
      highlights: 'Antrasit-beyaz modern cephe, yüksek ısı yalıtımı, deprem yönetmeliğine tam uyum',
      description:
        'Kartal bölgesinde çağdaş mimari çizgilerle hayata geçirilen konut projemiz; koyu antrasit dekoratif cephe detayları, fonksiyonel daire planları ve yüksek mühendislik standartlarıyla güvenli ve estetik bir yaşam sunmaktadır.',
      images: [
        'files/projeler/5/d%C4%B1%C5%9F%20cephe%2022.jpg',
        'files/projeler/5/d%C4%B1%C5%9F%20cephe.jpg',
        'files/projeler/5/Ba%C5%9Fl%C4%B1ks%C4%B1z-4.jpg',
        'files/projeler/5/kartal-1-min.jpg',
        'files/projeler/5/kartal-2-min.jpg',
        'files/projeler/5/kartal-3-min.jpg',
        'files/projeler/5/kartal-4-min.jpg'
      ]
    },
    '9': {
      id: '9',
      title: 'Ofis İç Dizayn & Mimari Tasarım',
      category: 'ic-mimari',
      statusLabel: 'İç Mimari',
      statusClass: 'status-interior',
      location: 'İstanbul',
      type: 'Kurumsal Ofis & İç Mimari Uygulama',
      highlights: 'Başkan odası, avukat odaları, resepsiyon, seminer salonu ve mutfak tasarımı',
      description:
        'Kurumsal kimliği yansıtan prestijli çalışma alanları: mermer ve doğal ahşap dokuların modern aydınlatma çözümleriyle buluştuğu başkan odası, yönetici ve avukat ofisleri, karşılama resepsiyonu ve seminer salonu iç mimari projesi.',
      images: [
        'files/projeler/9/6.jpg',
        'files/projeler/9/r1.jpg',
        'files/projeler/9/r2.jpg',
        'files/projeler/9/r3.jpg',
        'files/projeler/9/1.jpg',
        'files/projeler/9/2.jpg',
        'files/projeler/9/3.jpg',
        'files/projeler/9/4.jpg',
        'files/projeler/9/5.jpg',
        'files/projeler/9/avukat%20o.%201.jpg',
        'files/projeler/9/avukat%20o.%202.jpg',
        'files/projeler/9/seminer%201.jpg',
        'files/projeler/9/mutfak%201.jpg',
        'files/projeler/9/m1.jpg',
        'files/projeler/9/lavabo.jpg',
        'files/projeler/9/z1.jpg'
      ]
    },
    '13': {
      id: '13',
      title: 'Eyüp (Haliç) Yaşam Merkezi',
      category: 'devam-eden',
      statusLabel: 'Devam Eden',
      statusClass: 'status-ongoing',
      location: 'Eyüpsultan / Haliç, İstanbul',
      type: 'Konut & Sosyal Yaşam Merkezi',
      highlights: 'Geniş peyzaj alanı, çift asansörlü kat planları, 2 ve 3 daireli kat seçenekleri',
      description:
        'Haliç aksında konumlanan Eyüp Yaşam Merkezi proje çalışması; yeşil peyzaj bahçesi, taş duvar çevre düzenlemesi, ferah daire yerleşimleri ve sosyal yaşam alanlarıyla şehir içinde huzurlu bir konut konsepti sunar.',
      images: [
        'files/projeler/13/d3.jpg',
        'files/projeler/13/ccc.jpg',
        'files/projeler/13/bbb.jpg',
        'files/projeler/13/Ba%C5%9Fl%C4%B1ks%C4%B1z-5.jpg',
        'files/projeler/13/d1.jpg',
        'files/projeler/13/d6.jpg',
        'files/projeler/13/d7.jpg',
        'files/projeler/13/d10.jpg',
        'files/projeler/13/plan.jpg',
        'files/projeler/13/plan%202.jpg'
      ]
    },
    '12': {
      id: '12',
      title: 'Bademlik Konut Projesi',
      category: 'devam-eden',
      statusLabel: 'Devam Eden',
      statusClass: 'status-ongoing',
      location: 'Bademlik / İstanbul',
      type: 'Çok Katlı Konut & Kapalı Otopark',
      highlights: '16 Daire, 4 Dubleks, 319 m² Kapalı Otopark, Asansörlü Modern Mimari',
      description:
        '16 normal daire ve 4 geniş dubleks konuttan oluşan Bademlik Konut Proje Çalışması; 319 m² kapalı otopark alanı, verimli gün ışığı kurgusu ve modern yaşam standartlarına uygun kat planlarıyla tasarlanmıştır.',
      images: [
        'files/projeler/12/bb.jpg',
        'files/projeler/12/cc.jpg',
        'files/projeler/12/aa.jpg',
        'files/projeler/12/4.jpg',
        'files/projeler/12/5.jpg'
      ]
    },
    '11': {
      id: '11',
      title: 'Erenköy Konut Projesi',
      category: 'devam-eden',
      statusLabel: 'Devam Eden',
      statusClass: 'status-ongoing',
      location: 'Erenköy / Kadıköy, İstanbul',
      type: 'Butik Konut & Peyzaj Projesi',
      highlights: '3+1 Daireler (95–100 m²), yangın merdiveni & güvenlik holü, özel bahçe peyzajı',
      description:
        'Kadıköy Erenköy’de modern tuğla-beyaz cephe estetiğini geniş yeşil bahçe peyzajıyla birleştiren konut projemiz; 95–100 m² aralığında ferah 3+1 daire seçenekleri, güvenlik holü ve yüksek yaşam kalitesi sunmaktadır.',
      images: [
        'files/projeler/11/KAPAK.jpg',
        'files/projeler/11/tasar%C4%B133.jpg',
        'files/projeler/11/tasar%C4%B144.jpg',
        'files/projeler/11/a11.jpg',
        'files/projeler/11/ALAN.jpg',
        'files/projeler/11/%C3%B6l%C3%A7%C3%BCl%C3%BC.jpg'
      ]
    },
    '8': {
      id: '8',
      title: 'Sütlüce Konut Projesi',
      category: 'tamamlanan',
      statusLabel: 'Tamamlandı',
      statusClass: 'status-completed',
      location: 'Sütlüce / Beyoğlu, İstanbul',
      type: 'Tamamlanan Konut Projesi',
      highlights: 'Kapalı otopark, asansör, merkezi Beyoğlu konumu, anahtar teslim tamamlandı',
      description:
        'Beyoğlu Sütlüce’de Torunlar İnşaat güvencesiyle tamamlanarak teslim edilen konut projemiz; kullanışlı 2+1 kat planları, kapalı otoparkı, asansörlü yapısı ve Haliç sahiline yakın merkezi konumuyla öne çıkmaktadır.',
      images: [
        'files/projeler/8/sutluce-1-min.jpg',
        'files/projeler/8/sutluce-2-min.jpg'
      ]
    }
  };

  window.TORUNLAR_PROJECTS = PROJECTS;

  /* ------------------------------------------------------------------------
     1. Sticky Header & Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const mobileToggle = document.querySelector('[data-mobile-open]');
  const mobileDrawer = document.querySelector('[data-mobile-drawer]');
  const mobileCloseButtons = document.querySelectorAll('[data-mobile-close]');

  function closeDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    mobileCloseButtons.forEach((btn) => btn.addEventListener('click', closeDrawer));

    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) closeDrawer();
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  /* ------------------------------------------------------------------------
     2. Hero Background Slideshow
     ------------------------------------------------------------------------ */
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots = document.querySelectorAll('.hero-dot');
  const heroSlideLabel = document.querySelector('[data-hero-label]');
  if (heroSlides.length > 1) {
    let currentSlide = 0;
    let heroTimer = null;

    const showHeroSlide = (idx) => {
      currentSlide = (idx + heroSlides.length) % heroSlides.length;
      heroSlides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
      heroDots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
      if (heroSlideLabel) {
        heroSlideLabel.textContent = heroSlides[currentSlide].getAttribute('data-label') || '';
      }
    };

    heroDots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        showHeroSlide(i);
        resetHeroTimer();
      });
    });

    const resetHeroTimer = () => {
      if (heroTimer) clearInterval(heroTimer);
      heroTimer = setInterval(() => showHeroSlide(currentSlide + 1), 6500);
    };

    resetHeroTimer();
  }

  /* ------------------------------------------------------------------------
     3. Announcements Ticker
     ------------------------------------------------------------------------ */
  const tickerItems = document.querySelectorAll('.ticker-item');
  const tickerPrev = document.querySelector('[data-ticker-prev]');
  const tickerNext = document.querySelector('[data-ticker-next]');
  if (tickerItems.length > 1) {
    let tickerIdx = 0;
    let tickerTimer = null;

    const showTicker = (idx) => {
      tickerIdx = (idx + tickerItems.length) % tickerItems.length;
      tickerItems.forEach((el, i) => el.classList.toggle('active', i === tickerIdx));
    };

    const startTicker = () => {
      if (tickerTimer) clearInterval(tickerTimer);
      tickerTimer = setInterval(() => showTicker(tickerIdx + 1), 5000);
    };

    if (tickerPrev) {
      tickerPrev.addEventListener('click', () => {
        showTicker(tickerIdx - 1);
        startTicker();
      });
    }
    if (tickerNext) {
      tickerNext.addEventListener('click', () => {
        showTicker(tickerIdx + 1);
        startTicker();
      });
    }

    startTicker();
  }

  /* ------------------------------------------------------------------------
     4. Corporate Tabs (Hakkımızda / Vizyon / Kalite)
     ------------------------------------------------------------------------ */
  const corpTabBtns = document.querySelectorAll('[data-corp-tab]');
  const corpPanels = document.querySelectorAll('[data-corp-panel]');
  if (corpTabBtns.length) {
    corpTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-corp-tab');
        corpTabBtns.forEach((b) => b.classList.toggle('active', b === btn));
        corpPanels.forEach((p) =>
          p.classList.toggle('active', p.getAttribute('data-corp-panel') === target)
        );
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Project Category Filtering
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('[data-project-card]');

  function applyProjectFilter(cat) {
    filterBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-filter') === cat);
    });
    let visibleIdx = 0;
    projectCards.forEach((card) => {
      const cardCat = card.getAttribute('data-category');
      const cardTags = (card.getAttribute('data-tags') || '').split(' ');
      const show = cat === 'all' || cardCat === cat || cardTags.includes(cat);
      card.classList.toggle('hidden-card', !show);
      if (show) {
        card.classList.remove('filter-enter');
        void card.offsetWidth;
        card.style.animationDelay = `${visibleIdx * 65}ms`;
        card.classList.add('filter-enter');
        visibleIdx++;
      }
    });
  }

  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyProjectFilter(btn.getAttribute('data-filter'));
      });
    });

    // Support URL hash / initial filter on dedicated pages
    const initialFilter = document.querySelector('[data-initial-filter]');
    if (initialFilter) {
      applyProjectFilter(initialFilter.getAttribute('data-initial-filter'));
    }
  }

  /* ------------------------------------------------------------------------
     6. Project Gallery Lightbox Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('projectModal');
  let activeProject = null;
  let activeImgIndex = 0;

  function updateModalImage(index) {
    if (!activeProject || !modal) return;
    const total = activeProject.images.length;
    activeImgIndex = (index + total) % total;

    const mainImg = modal.querySelector('[data-modal-main-img]');
    const counter = modal.querySelector('[data-modal-counter]');
    const thumbs = modal.querySelectorAll('.modal-thumb');

    if (mainImg) {
      mainImg.src = basePath + activeProject.images[activeImgIndex];
      mainImg.alt = `${activeProject.title} - Görsel ${activeImgIndex + 1}`;
    }
    if (counter) {
      counter.textContent = `${activeImgIndex + 1} / ${total}`;
    }
    thumbs.forEach((t, i) => t.classList.toggle('active', i === activeImgIndex));
  }

  function openProjectModal(projectId) {
    const project = PROJECTS[String(projectId)];
    if (!project || !modal) return;
    activeProject = project;
    activeImgIndex = 0;

    modal.querySelector('[data-modal-title]').textContent = project.title;
    const badge = modal.querySelector('[data-modal-badge]');
    badge.textContent = project.statusLabel;
    badge.className = `status-badge ${project.statusClass}`;

    modal.querySelector('[data-modal-desc]').textContent = project.description;
    modal.querySelector('[data-modal-location]').textContent = project.location;
    modal.querySelector('[data-modal-type]').textContent = project.type;
    modal.querySelector('[data-modal-highlights]').textContent = project.highlights;
    modal.querySelector('[data-modal-count]').textContent = `${project.images.length} Adet Görsel`;

    const quoteBtn = modal.querySelector('[data-modal-quote]');
    if (quoteBtn) {
      quoteBtn.onclick = () => {
        closeProjectModal();
        const contactSection = document.getElementById('iletisim');
        const msgField = document.getElementById('mesaj');
        if (msgField) {
          msgField.value = `${project.title} (${project.location}) hakkında detaylı bilgi ve fiyat teklifi almak istiyorum.`;
        }
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.location.href = `${basePath}iletisim/?teklif=${encodeURIComponent(project.id)}`;
        }
      };
    }

    const thumbsWrap = modal.querySelector('[data-modal-thumbs]');
    thumbsWrap.innerHTML = '';
    project.images.forEach((imgPath, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'modal-thumb' + (i === 0 ? ' active' : '');
      btn.setAttribute('aria-label', `Görsel ${i + 1}`);
      const img = document.createElement('img');
      img.src = basePath + imgPath;
      img.alt = `${project.title} küçük görsel ${i + 1}`;
      img.loading = 'lazy';
      btn.appendChild(img);
      btn.addEventListener('click', () => updateModalImage(i));
      thumbsWrap.appendChild(btn);
    });

    updateModalImage(0);
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-project]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openProjectModal(trigger.getAttribute('data-open-project'));
    });
  });

  if (modal) {
    modal.querySelectorAll('[data-modal-close]').forEach((btn) =>
      btn.addEventListener('click', closeProjectModal)
    );
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });

    const prevBtn = modal.querySelector('[data-stage-prev]');
    const nextBtn = modal.querySelector('[data-stage-next]');
    if (prevBtn) prevBtn.addEventListener('click', () => updateModalImage(activeImgIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => updateModalImage(activeImgIndex + 1));

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeProjectModal();
      if (e.key === 'ArrowLeft') updateModalImage(activeImgIndex - 1);
      if (e.key === 'ArrowRight') updateModalImage(activeImgIndex + 1);
    });

    // Auto-open project modal if redirected from legacy projeler/proje_detay/*.html
    const urlParams = new URLSearchParams(window.location.search);
    const requestedProject = urlParams.get('proje');
    if (requestedProject && PROJECTS[requestedProject]) {
      setTimeout(() => openProjectModal(requestedProject), 250);
    }
  }

  /* ------------------------------------------------------------------------
     7. Interactive Map Location Switcher
     ------------------------------------------------------------------------ */
  const mapButtons = document.querySelectorAll('[data-map-query]');
  const mapIframe = document.getElementById('interactiveMapFrame');
  if (mapButtons.length && mapIframe) {
    mapButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = btn.getAttribute('data-map-query');
        mapButtons.forEach((b) => b.classList.toggle('active', b === btn));
        mapIframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Contact Form Handling
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('torunlarContactForm');
  if (contactForm) {
    const teklifId = new URLSearchParams(window.location.search).get('teklif');
    if (teklifId && PROJECTS[teklifId]) {
      const msgField = contactForm.querySelector('#mesaj');
      const p = PROJECTS[teklifId];
      if (msgField && !msgField.value) {
        msgField.value = `${p.title} (${p.location}) hakkında detaylı bilgi ve fiyat teklifi almak istiyorum.`;
      }
    }
    const feedback = document.getElementById('formFeedback');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const ad = (contactForm.querySelector('#adSoyad')?.value || '').trim();
      const tel = (contactForm.querySelector('#telefon')?.value || '').trim();
      const email = (contactForm.querySelector('#eposta')?.value || '').trim();
      const hizmet = (contactForm.querySelector('#hizmet')?.value || 'Genel Bilgi').trim();
      const mesaj = (contactForm.querySelector('#mesaj')?.value || '').trim();

      if (!ad || !tel || !mesaj) {
        if (feedback) {
          feedback.className = 'form-feedback show error';
          feedback.textContent = 'Lütfen adınız, telefon numaranız ve mesaj alanlarını eksiksiz doldurunuz.';
        }
        return;
      }

      if (feedback) {
        feedback.className = 'form-feedback show success';
        feedback.innerHTML =
          `<strong>Talebiniz alındı, teşekkür ederiz ${ad}!</strong> ` +
          `Uzman ekibimiz en kısa sürede <strong>${tel}</strong> numaranız üzerinden sizinle iletişime geçecektir. ` +
          `<a href="mailto:info@torunlar.com.tr?subject=${encodeURIComponent(
            'Web Sitesi Teklif Talebi - ' + hizmet
          )}&body=${encodeURIComponent(
            `Ad Soyad: ${ad}\nTelefon: ${tel}\nE-posta: ${email}\nHizmet: ${hizmet}\n\nMesaj:\n${mesaj}`
          )}" style="color:var(--cyan-700);text-decoration:underline;font-weight:700;">E-posta uygulaması ile hemen gönder</a>`;
      }

      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     9. Scroll Reveal Choreography (with automatic grid stagger)
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');

  // Auto-assign tasteful stagger delays to sibling grid items
  document.querySelectorAll('.services-grid, .projects-grid, .process-grid, .news-grid, .stats-grid').forEach((grid) => {
    grid.querySelectorAll('.reveal').forEach((child, idx) => {
      child.style.setProperty('--delay', `${(idx % 4) * 90}ms`);
    });
  });

  if (reveals.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    document.documentElement.classList.add('js-anim');
    const checkInitialVisible = () => {
      const vh = window.innerHeight || 900;
      reveals.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 90) {
          el.classList.add('is-visible');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px 80px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));
    checkInitialVisible();
    window.addEventListener('hashchange', () => setTimeout(checkInitialVisible, 120));
  }

  /* ------------------------------------------------------------------------
     10. Preloader Curtain, Scroll Progress Bar & Back-to-Top Ring
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('sitePreloader');
  if (preloader) {
    const dismissPreloader = () => {
      preloader.classList.add('done');
      setTimeout(() => preloader.remove(), 850);
    };
    if (prefersReducedMotion) {
      preloader.remove();
    } else {
      window.addEventListener('load', () => setTimeout(dismissPreloader, 520));
      setTimeout(dismissPreloader, 1200);
    }
  }

  // Inject top scroll progress bar cleanly if not already present
  let progressBar = document.querySelector('.scroll-progress-bar');
  if (!progressBar) {
    const wrap = document.createElement('div');
    wrap.className = 'scroll-progress';
    progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-bar';
    wrap.appendChild(progressBar);
    document.body.prepend(wrap);
  }

  const backToTopBtn = document.getElementById('backToTopBtn');
  const ringFg = backToTopBtn ? backToTopBtn.querySelector('.ring-fg') : null;
  const ringCircumference = 2 * Math.PI * 21;
  if (ringFg) {
    ringFg.style.strokeDasharray = `${ringCircumference}`;
    ringFg.style.strokeDashoffset = `${ringCircumference}`;
  }

  const heroSlidesWrap = document.querySelector('.hero-slides');
  const onMotionScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, scrollTop / docHeight));

    if (progressBar) {
      progressBar.style.width = `${(pct * 100).toFixed(2)}%`;
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollTop > 420);
      if (ringFg) {
        ringFg.style.strokeDashoffset = `${(ringCircumference * (1 - pct)).toFixed(2)}`;
      }
    }
    if (heroSlidesWrap && !prefersReducedMotion && scrollTop < 900) {
      heroSlidesWrap.style.transform = `translate3d(0, ${(scrollTop * 0.22).toFixed(1)}px, 0)`;
    }
  };
  window.addEventListener('scroll', onMotionScroll, { passive: true });
  onMotionScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     11. Animated Rolling Counters (Stats Band)
     ------------------------------------------------------------------------ */
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length && !prefersReducedMotion) {
    const animateCounter = (el) => {
      if (el.dataset.counted === '1') return;
      el.dataset.counted = '1';
      const target = parseInt(el.getAttribute('data-counter'), 10);
      const prefix = el.getAttribute('data-prefix') || '';
      const suffix = el.getAttribute('data-suffix') || '';
      if (isNaN(target)) return;

      const duration = 1250;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        // easeOutExpo
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const value = Math.round(eased * target);
        el.textContent = `${prefix}${value}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const counterObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              counterObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      counters.forEach((c) => counterObs.observe(c));
    } else {
      counters.forEach(animateCounter);
    }
  }

  /* ------------------------------------------------------------------------
     12. Interactive Pointer Effects (Spotlight, Service Glow & 3D Tilt)
     ------------------------------------------------------------------------ */
  const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  if (finePointer && !prefersReducedMotion) {
    // Hero ambient cursor spotlight
    const heroSection = document.querySelector('.hero');
    const heroSpotlight = document.querySelector('.hero-spotlight');
    if (heroSection && heroSpotlight) {
      heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        heroSpotlight.style.setProperty('--mx', `${x.toFixed(1)}%`);
        heroSpotlight.style.setProperty('--my', `${y.toFixed(1)}%`);
      });
    }

    // Service card cyan spotlight tracking
    document.querySelectorAll('.service-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--cx', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--cy', `${(e.clientY - rect.top).toFixed(1)}px`);
      });
    });

    // Subtle 3D architectural tilt on featured Hero Card
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1000px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    // Subtle magnetic lift on primary CTA buttons
    document.querySelectorAll('.btn-primary').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.14;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }
})();
