(() => {
  document.body.classList.add('has-js');

  const initAgeGate = () => {
    const page = document.querySelector('[data-age-gate]');
    const dialog = document.querySelector('.age-gate');
    if (!page || !dialog) return;
    const confirm = dialog.querySelector('[data-age-confirm]');
    const showContent = () => {
      const main = document.querySelector('#main');
      if (main) main.inert = false;
      page.classList.add('age-confirmed');
      confirm?.focus();
    };
    let alreadyConfirmed = false;
    try {
      alreadyConfirmed = sessionStorage.getItem('jayvonAdultsConfirmed') === 'yes';
    } catch (error) {
      // Storage can be unavailable for local files or restricted browser sessions.
    }
    if (alreadyConfirmed) {
      showContent();
      return;
    }
    if (typeof dialog.showModal !== 'function') {
      // Keep the protected section hidden when a browser cannot present a modal gate.
      page.classList.add('age-gate-unavailable');
      return;
    }
    dialog.showModal();
    confirm?.addEventListener('click', () => {
      try {
        sessionStorage.setItem('jayvonAdultsConfirmed', 'yes');
      } catch (error) {
        // The confirmation still applies to this page view if storage is unavailable.
      }
      dialog.close('confirmed');
      showContent();
    });
    dialog.addEventListener('cancel', (event) => event.preventDefault());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) event.preventDefault();
    });
  };

  initAgeGate();

  const initAdultSectionFilters = () => {
    const buttons = [...document.querySelectorAll('.adults-page [data-filter]')];
    const sections = [...document.querySelectorAll('.adults-page [data-adult-section]')];
    if (!buttons.length || !sections.length) return;
    const applyFilter = (filter) => {
      buttons.forEach((button) => {
        const active = button.dataset.filter === filter;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      sections.forEach((section) => {
        section.hidden = filter !== 'all' && section.dataset.adultSection !== filter;
      });
    };
    buttons.forEach((filterButton) => {
      filterButton.addEventListener('click', () => applyFilter(filterButton.dataset.filter));
    });
    applyFilter('all');
  };

  initAdultSectionFilters();
  const initAdultFolderFilters = () => {
    document.querySelectorAll('.adult-category-filter [data-adult-folder-filter]').forEach((button) => {
      button.addEventListener('click', () => {
        const collection = button.closest('[data-adult-section]');
        if (!collection) return;
        const filter = button.dataset.adultFolderFilter;
        collection.querySelectorAll('.adult-category-filter [data-adult-folder-filter]').forEach((peer) => {
          const active = peer.dataset.adultFolderFilter === filter;
          peer.classList.toggle('is-active', active);
          peer.setAttribute('aria-pressed', String(active));
        });
        collection.querySelectorAll('.adult-work-category[data-gallery-folder]').forEach((category) => {
          category.hidden = filter !== 'all' && category.dataset.galleryFolder !== filter;
        });
      });
    });
  };

  initAdultFolderFilters();

  const initAmbientParticles = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'ambient-particles';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
    const context = canvas.getContext('2d', { alpha: true });
    if (!context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let particles = [];
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(46, Math.max(18, Math.round(width / 32)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: .45 + Math.random() * 1.25,
        speed: .08 + Math.random() * .22,
        phase: Math.random() * Math.PI * 2,
        drift: (Math.random() - .5) * .16
      }));
    };
    const draw = (time) => {
      context.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        particle.y -= particle.speed;
        particle.x += particle.drift;
        if (particle.y < -4) { particle.y = height + 4; particle.x = Math.random() * width; }
        if (particle.x < -4) particle.x = width + 4;
        if (particle.x > width + 4) particle.x = -4;
        const shimmer = .24 + ((Math.sin(time * .0008 + particle.phase) + 1) * .19);
        context.beginPath();
        context.fillStyle = `rgba(209, 181, 119, ${shimmer})`;
        context.shadowColor = 'rgba(209, 181, 119, .35)';
        context.shadowBlur = particle.radius > 1.25 ? 8 : 4;
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      });
      context.shadowBlur = 0;
      frame = window.requestAnimationFrame(draw);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) window.cancelAnimationFrame(frame);
      else frame = window.requestAnimationFrame(draw);
    });
    frame = window.requestAnimationFrame(draw);
  };

  const initWelcomeAudio = () => {
    const audio = document.querySelector('[data-welcome-audio]');
    if (!audio) return;

    let started = false;
    let armed = false;
    const play = () => {
      if (started) return;
      const attempt = audio.play();
      if (!attempt || typeof attempt.then !== 'function') {
        started = true;
        audio.volume = 0;
        fadeIn();
        return;
      }
      attempt.then(() => {
        started = true;
        audio.volume = 0;
        fadeIn();
      }).catch(() => {
        if (armed) return;
        armed = true;
        window.addEventListener('pointerdown', play, { once: true, capture: true });
        window.addEventListener('keydown', play, { once: true, capture: true });
      });
    };

    const fadeIn = () => {
      const start = performance.now();
      const targetVolume = .1;
      const duration = 650;
      const ramp = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        audio.volume = targetVolume * progress;
        if (progress < 1 && !audio.paused) window.requestAnimationFrame(ramp);
      };
      window.requestAnimationFrame(ramp);
    };

    audio.addEventListener('timeupdate', () => {
      if (!Number.isFinite(audio.duration)) return;
      const remaining = audio.duration - audio.currentTime;
      if (remaining <= 2) audio.volume = .1 * Math.max(0, remaining / 2);
    });
    audio.addEventListener('ended', () => { audio.volume = 0; });

    // Try at page load, then start this recording on the first click or key
    // press if browser autoplay protection rejects audible playback.
    window.setTimeout(play, 500);
    window.addEventListener('pagehide', () => audio.pause(), { once: true });
  };

  initAmbientParticles();
  initWelcomeAudio();

  // A quiet progress cue gives long editorial pages a sense of movement.
  const progress = document.createElement('div');
  progress.className = 'reading-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.append(progress);

  let progressQueued = false;
  const updateProgress = () => {
    if (progressQueued) return;
    progressQueued = true;
    window.requestAnimationFrame(() => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
      progressQueued = false;
    });
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();

  document.querySelectorAll('[data-current-year]').forEach((year) => {
    year.textContent = new Date().getFullYear();
  });

  document.querySelectorAll('[data-copy-text]').forEach((copyButton) => {
    const originalLabel = copyButton.textContent;
    let restoreTimer;
    copyButton.addEventListener('click', async () => {
      const status = copyButton.closest('.contact-username')?.querySelector('[data-copy-status]');
      window.clearTimeout(restoreTimer);
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard access unavailable');
        await navigator.clipboard.writeText(copyButton.dataset.copyText || '');
        copyButton.textContent = 'Copied';
        if (status) status.textContent = 'Username copied.';
      } catch {
        copyButton.textContent = 'Copy unavailable';
        if (status) status.textContent = `Copy is unavailable. Username: ${copyButton.dataset.copyText || ''}`;
      }
      restoreTimer = window.setTimeout(() => { copyButton.textContent = originalLabel; }, 2200);
    });
  });

  const header = document.querySelector('.site-header');
  const button = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#primary-navigation');

  if (header && button && navigation) {
    const mobileQuery = window.matchMedia('(max-width: 760px)');
    const setMenu = (expanded) => {
      button.setAttribute('aria-expanded', String(expanded));
      navigation.hidden = mobileQuery.matches && !expanded;
    };

    header.classList.add('has-script');
    button.hidden = false;
    setMenu(!mobileQuery.matches);

    button.addEventListener('click', () => {
      setMenu(button.getAttribute('aria-expanded') !== 'true');
    });

    mobileQuery.addEventListener('change', (event) => setMenu(!event.matches));

    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a') && mobileQuery.matches) setMenu(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileQuery.matches && button.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        button.focus();
      }
    });
  }

  const galleryFilters = {
    all: ['photography', 'portrait', 'nightlife', 'studio', 'ai-generated', 'digital-art', 'logos', 'video', 'archive'],
    photography: ['photography', 'portrait', 'nightlife', 'studio'],
    portrait: ['portrait'],
    nightlife: ['nightlife'],
    studio: ['studio'],
    'ai-art': ['ai-generated'],
    'digital-art': ['digital-art'],
    logos: ['logos'],
    video: ['video']
  };

  const addText = (element, text) => {
    element.textContent = text || '';
    return element;
  };

  const getCardAspectRatio = (item) => {
    const type = (item.mediaType || item.category || '').toLowerCase();
    if (type.includes('logos') || item.category === 'logos') return '1 / 1';
    if (type.includes('video') || item.category === 'video') return '16 / 9';
    if (type.includes('digital') || ['digital-art', 'ai-art'].includes(item.category)) return '16 / 10';
    return '4 / 5';
  };

  const getCardFitMode = (item) => {
    const category = (item.category || '').toLowerCase();
    return category === 'logos' || category === 'digital-art' || category === 'ai-art' ? 'contain' : 'cover';
  };

  const normalizeItem = (item) => {
    if (!item || typeof item !== 'object') return null;
    const normalized = { ...item };
    normalized.mediaType = (item.mediaType || item.category || 'photography').toLowerCase();
    normalized.category = (item.category || normalized.mediaType).toLowerCase();
    normalized.format = item.format || (/\.(mp4|webm|mov|m4v|ogv)(?:\?|$)/i.test(item.src || '') ? 'video' : 'image');
    normalized.fullSrc = item.fullSrc || item.src || item.poster || '';
    normalized.filterCategory = item.filterCategory || (normalized.mediaType === 'ai-generated' ? 'ai-art' : normalized.mediaType);
    normalized.label = item.label || 'Portfolio work';
    normalized.description = item.description || 'Portfolio item.';
    return normalized;
  };

  const itemMatchesFilter = (item, filter) => {
    const allowedTypes = galleryFilters[filter] || galleryFilters.all;
    return allowedTypes.includes(item.mediaType) || allowedTypes.includes(item.category) || item.filterCategory === filter;
  };

  const createViewer = () => {
    const dialog = document.createElement('dialog');
    dialog.className = 'gallery-lightbox';
    dialog.setAttribute('aria-labelledby', 'gallery-lightbox-title');

    const layout = document.createElement('div');
    layout.className = 'gallery-lightbox__layout';

    const stage = document.createElement('div');
    stage.className = 'gallery-lightbox__stage';

    let stageMedia = document.createElement('img');
    stageMedia.className = 'gallery-lightbox__image';
    stage.append(stageMedia);

    const details = document.createElement('section');
    details.className = 'gallery-lightbox__details';

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'gallery-lightbox__close';
    close.setAttribute('aria-label', 'Close image view');
    close.textContent = '×';

    const label = document.createElement('p');
    label.className = 'eyebrow';

    const title = document.createElement('h2');
    title.id = 'gallery-lightbox-title';

    const description = document.createElement('p');
    description.className = 'gallery-lightbox__description';

    const category = document.createElement('p');
    category.className = 'gallery-lightbox__category';

    const metadataList = document.createElement('dl');
    metadataList.className = 'gallery-lightbox__meta';

    const navigationControls = document.createElement('div');
    navigationControls.className = 'gallery-lightbox__navigation';

    const previous = document.createElement('button');
    previous.type = 'button';
    previous.className = 'gallery-lightbox__step';
    previous.setAttribute('aria-label', 'View previous item');
    previous.textContent = '← Previous';

    const count = document.createElement('span');
    count.className = 'gallery-lightbox__count';
    count.setAttribute('aria-live', 'polite');

    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'gallery-lightbox__step';
    next.setAttribute('aria-label', 'View next item');
    next.textContent = 'Next →';

    navigationControls.append(previous, count, next);
    details.append(close, label, title, description, category, metadataList, navigationControls);
    layout.append(stage, details);
    dialog.append(layout);
    document.body.append(dialog);

    let items = [];
    let currentIndex = 0;
    let returnFocus = null;

    const updateMetadata = (item) => {
      metadataList.replaceChildren();
      const entries = [
        item.year && ['Year', item.year],
        item.collection && ['Collection', item.collection],
        item.isConcept && ['Project type', 'Concept / demo'],
        ...Object.entries(item.metadata || {})
          .filter(([, value]) => value !== null && value !== undefined && value !== '')
          .map(([key, value]) => [({ prompt: 'Prompt', tools: 'Tools', resolution: 'Resolution', duration: 'Duration' })[key.toLowerCase()] || key.replaceAll('-', ' ').replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()), String(value)])
      ].filter(Boolean);

      if (!entries.length) {
        const empty = document.createElement('div');
        empty.className = 'gallery-lightbox__meta-empty';
        empty.textContent = 'No additional metadata supplied for this item.';
        metadataList.append(empty);
        return;
      }

      entries.forEach(([key, value]) => {
        const term = document.createElement('dt');
        term.textContent = key;
        const detail = document.createElement('dd');
        detail.textContent = value;
        metadataList.append(term, detail);
      });
    };

    const showItem = (index) => {
      if (!items.length) return;
      currentIndex = (index + items.length) % items.length;
      const item = items[currentIndex];
      const displaySrc = item.fullSrc || item.src || item.poster || '';
      const isVideo = item.format === 'video' && Boolean(item.src);

      if (isVideo && item.src) {
        const video = document.createElement('video');
        video.className = 'gallery-lightbox__image gallery-lightbox__video';
        video.controls = true;
        video.preload = 'metadata';
        video.poster = item.poster || item.src;
        video.setAttribute('aria-label', item.alt);

        const source = document.createElement('source');
        source.src = item.src;
        if (item.mimeType) source.type = item.mimeType;
        video.append(source);

        stage.replaceChildren(video);
        stageMedia = video;
      } else {
        const image = document.createElement('img');
        image.className = 'gallery-lightbox__image';
        image.src = displaySrc;
        image.alt = item.alt || item.title;
        stage.replaceChildren(image);
        stageMedia = image;
      }

      addText(label, `${item.label || 'Portfolio'} / ${item.category ? item.category.replaceAll('-', ' ') : 'work'}`);
      addText(title, item.title || 'Portfolio item');
      addText(description, item.description || '');
      const conceptTags = Array.isArray(item.conceptTags) && item.conceptTags.length ? ` · ${item.conceptTags.join(' / ')}` : '';
      addText(category, `${item.category ? item.category.replaceAll('-', ' ') : 'Portfolio'} · ${item.collection || 'archive'}${conceptTags}`);
      addText(count, `${String(currentIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`);
      updateMetadata(item);
    };

    const closeViewer = () => {
      dialog.close();
    };

    close.addEventListener('click', closeViewer);
    previous.addEventListener('click', () => showItem(currentIndex - 1));
    next.addEventListener('click', () => showItem(currentIndex + 1));
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeViewer();
    });
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showItem(currentIndex - 1);
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showItem(currentIndex + 1);
      }
      if (event.key === 'Escape') closeViewer();
    });
    dialog.addEventListener('close', () => returnFocus?.focus());

    return {
      open(nextItems, index, opener) {
        items = nextItems;
        returnFocus = opener;
        showItem(index);
        if (!dialog.open) {
          dialog.showModal();
        }
        close.focus();
      }
    };
  };

  const viewer = createViewer();
  document.addEventListener('portfolio:image-viewer-open', (event) => {
    const detail = event.detail;
    if (!detail?.item || !detail.opener) return;
    viewer.open([normalizeItem(detail.item)], 0, detail.opener);
  });

  const buildMediaButton = (item, collection, index) => {
    const isVideo = item.format === 'video' && Boolean(item.src);
    const cardRatio = getCardAspectRatio(item);
    const fitMode = getCardFitMode(item);
    if (isVideo) {
      const video = document.createElement('video');
      video.className = 'gallery-card__image';
      video.controls = true;
      video.preload = 'metadata';
      video.setAttribute('aria-label', item.alt || item.title || 'Portfolio video');
      if (item.poster) video.poster = item.poster;
      const source = document.createElement('source');
      source.src = item.src;
      if (item.mimeType) source.type = item.mimeType;
      video.append(source);
      video.style.aspectRatio = cardRatio;
      video.style.objectFit = fitMode;
      return video;
    }

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-card__open';
    button.setAttribute('aria-label', `Open ${item.title} in a larger view`);

    const visual = document.createElement('img');
    visual.className = 'gallery-card__image';
    visual.src = item.poster || item.src || item.fullSrc;
    visual.alt = item.alt || item.title;
    visual.loading = 'lazy';
    visual.decoding = 'async';

    visual.style.aspectRatio = cardRatio;
    visual.style.objectFit = fitMode;

    const hint = document.createElement('span');
    hint.className = 'gallery-card__zoom-hint';
    hint.setAttribute('aria-hidden', 'true');
    hint.textContent = 'View larger ↗';

    button.append(visual, hint);
    button.addEventListener('click', () => viewer.open(collection, index, button));
    return button;
  };

  const galleryRoots = [...document.querySelectorAll('[data-gallery-root]')];
  const filterButtons = [...document.querySelectorAll('.work-filter[data-filter]')];

  const applyGalleryFilter = (filter) => {
    filterButtons.forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    const folderFilters = ['ai-shots', 'arts', 'digital-art-work', 'hud-designs', 'logos-created', 'photography-edits'];
    galleryRoots.forEach((root) => {
      if (root.closest('[data-adult-section]')) return;
      const mediaType = (root.dataset.galleryMediaType || '').toLowerCase();
      const allowed = galleryFilters[filter] || galleryFilters.all;
      const folder = root.dataset.galleryFolder;
      if (root.dataset.galleryFormatOnly === 'video') {
        root.hidden = filter !== 'video' && !root.closest('[data-gallery-folder]');
        return;
      }
      if (folder) {
        const cards = [...root.querySelectorAll('.gallery-card')];
        if (filter === 'video') {
          root.hidden = true;
        } else {
          cards.forEach((card) => { card.hidden = false; });
          root.hidden = filter !== 'all' && (!folderFilters.includes(filter) || folder !== filter);
        }
        return;
      }
      root.hidden = filter !== 'all' && (folderFilters.includes(filter) || !allowed.includes(mediaType));
    });
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => applyGalleryFilter(button.dataset.filter));
  });

  const renderGalleryRoot = (root, items) => {
    const target = root.querySelector('.gallery-grid, .video-archive__collection');
    if (!target) return;

    const mediaType = (root.dataset.galleryMediaType || '').toLowerCase();
    const collection = items
      .map(normalizeItem)
      .filter((item) => {
        if (!item) return false;
        const contentFlag = root.dataset.galleryFlag;
        if (contentFlag && item[contentFlag] !== true) return false;
        if (!contentFlag && (item.adultGallery === true || item.adultArchive === true)) return false;
        const contentCategory = root.dataset.galleryCategory;
        if (contentCategory && item.category !== contentCategory) return false;
        const contentFolder = root.dataset.galleryFolder;
        if (contentFolder && item.sourceFolder !== contentFolder) return false;
        if (root.dataset.galleryFormatOnly === 'video' && item.format !== 'video') return false;
        if (contentFlag || contentCategory || contentFolder || root.dataset.galleryFormatOnly === 'video') return true;
        if (item.adultGallery === true || item.adultArchive === true) return false;
        return mediaType === 'all' || item.mediaType === mediaType || item.category === mediaType;
      });

    target.replaceChildren();

    if (!collection.length) {
      const empty = document.createElement('p');
      empty.className = 'gallery-empty';
      empty.textContent = root.dataset.emptyMessage || 'No work is currently available in this category.';
      target.append(empty);
      return;
    }

    collection.forEach((item, index) => {
      const card = document.createElement('article');
      card.className = 'gallery-card';
      card.dataset.workCategory = item.category || '';
      card.dataset.workMediaType = item.mediaType || '';
      card.dataset.workFormat = item.format || 'image';
      if ((item.category || '').toLowerCase() === 'logos') card.classList.add('gallery-card--logo');
      if (['digital-art', 'ai-art'].includes((item.category || '').toLowerCase())) card.classList.add('gallery-card--digital');
      card.setAttribute('role', 'listitem');
      card._galleryItem = item;
      card.style.setProperty('--card-ratio', getCardAspectRatio(item));

      const opener = buildMediaButton(item, collection, index);
      const meta = document.createElement('div');
      meta.className = 'gallery-card__meta';

      const tag = document.createElement('small');
      const conceptLabel = item.isConcept ? ' · Concept / demo' : '';
      addText(tag, `${item.label || 'Portfolio'} · ${item.category ? item.category.replaceAll('-', ' ') : 'work'}${conceptLabel}`);

      const title = document.createElement('h3');
      addText(title, item.title || 'Portfolio item');

      const description = document.createElement('p');
      addText(description, item.description || '');

      meta.append(tag, title, description);
      card.append(opener, meta);
      target.append(card);
    });
  };

  const buildGalleries = async () => {
    if (!galleryRoots.length) return;

    const fallbackItems = [
      {
        src: 'assets/images/AI - Shots/neon-dj-study.jpg',
        sourceFolder: 'ai-shots',
        alt: 'Portrait-style image of a person in a white tank top at a neon-lit DJ setup.',
        title: 'Neon Set',
        category: 'nightlife',
        label: 'Photography',
        featured: true,
        mediaType: 'photography',
        description: 'A neon-lit nightlife composition focused on rhythm, contrast, and an in-the-moment point of view.'
      },
      {
        src: 'assets/images/AI - Shots/sleeveless-portrait-study.jpg',
        sourceFolder: 'ai-shots',
        alt: 'Portrait-style image of a person in a black sleeveless top against a graphic dark backdrop.',
        title: 'Discipline',
        category: 'portrait',
        label: 'Photography',
        featured: true,
        mediaType: 'photography',
        description: 'A high-contrast portrait study using graphic shadows and a pared-back frame.'
      },
      {
        src: 'assets/images/arts/pikaso_texttoimage_art-painting.jpeg',
        sourceFolder: 'arts',
        alt: 'An expressive close-up painting of an eye and lips.',
        title: 'Color in Focus',
        category: 'digital-art',
        label: 'Digital Art',
        featured: false,
        mediaType: 'digital-art',
        description: 'An expressive painted composition from the Arts collection.'
      },
      {
        src: 'assets/images/Logos Created/Logo vid.mp4',
        format: 'video',
        sourceFolder: 'logos-created',
        alt: 'Animated logo video from the Logos Created collection.',
        title: 'Logo Motion',
        category: 'logos',
        label: 'Video',
        featured: false,
        mediaType: 'video',
        mimeType: 'video/mp4',
        poster: '',
        description: 'Animated logo video from the supplied media folder.'
      }
    ];

    let items = [];

    try {
      let payload;
      const adultPage = document.body.classList.contains('adults-page');
      if (adultPage && Array.isArray(window.PORTFOLIO_ADULT_WORK_ITEMS)) {
        payload = { items: window.PORTFOLIO_ADULT_WORK_ITEMS };
      } else if (Array.isArray(window.PORTFOLIO_WORK_ITEMS)) {
        payload = { items: window.PORTFOLIO_WORK_ITEMS };
      } else {
        const galleryJson = document.querySelector('[data-gallery-root]')?.dataset.galleryJson || 'assets/data/work.json';
        const response = await fetch(galleryJson);
        if (!response.ok) throw new Error('Gallery request failed');
        payload = await response.json();
      }
      if (!Array.isArray(payload.items) || !payload.items.length) {
        throw new Error('Gallery data is empty.');
      }
      items = payload.items;
    } catch (error) {
      console.warn('Gallery failed to load:', error);
      const adultPage = document.body.classList.contains('adults-page');
      if (adultPage) {
        try {
          const response = await fetch('assets/data/adult-work.json');
          if (!response.ok) throw new Error('Adult gallery request failed');
          const payload = await response.json();
          if (!Array.isArray(payload.items) || !payload.items.length) throw new Error('Adult gallery data is empty.');
          items = payload.items;
        } catch (adultError) {
          console.error('Adult gallery failed to load:', adultError);
          items = [];
        }
      } else {
        items = fallbackItems;
      }
    }

    if (!items.length) return;
    galleryRoots.forEach((root) => renderGalleryRoot(root, items));
    const hashFilters = {
      '#work-photography-edits': 'photography-edits',
      '#work-ai-shots': 'ai-shots',
      '#work-arts': 'arts',
      '#work-digital-art-work': 'digital-art-work',
      '#work-hud-designs': 'hud-designs',
      '#work-logos-created': 'logos-created',
      '#work-video': 'video'
    };
    const activeFilter = hashFilters[window.location.hash]
      || document.querySelector('.work-filter.is-active')?.dataset.filter
      || 'all';
    applyGalleryFilter(activeFilter);

    const pageArtwork = [...document.querySelectorAll('.work-hero__image, .identity-study, .motion-board__track figure')];
    if (pageArtwork.length) {
      const artworkItems = pageArtwork.map((figure, index) => {
        const visual = figure.querySelector('img, svg');
        const isSvg = visual instanceof SVGElement;
        const caption = figure.querySelector('figcaption');
        const titleText = isSvg
          ? visual.querySelector('title')?.textContent || 'Identity concept'
          : caption?.querySelector('span:last-child')?.textContent || caption?.querySelector('span')?.textContent || visual.alt || 'Featured work';
        const categoryText = figure.classList.contains('identity-study') ? 'logos' : figure.closest('.motion-board__track') ? 'video' : 'photography';
        return {
          title: titleText,
          label: figure.classList.contains('identity-study') ? 'Self-initiated concept' : figure.closest('.motion-board__track') ? 'Motion direction' : 'Portfolio feature',
          category: categoryText,
          description: figure.classList.contains('identity-study')
            ? 'A luxury identity study presented as a concept direction.'
            : figure.closest('.motion-board__track')
              ? 'A storyboard still used to illustrate a possible motion direction.'
              : 'A featured composition from the portfolio archive.',
          src: isSvg ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(visual))}` : (visual.currentSrc || visual.src),
          alt: visual.alt || titleText,
          fullSrc: isSvg ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(visual))}` : (visual.currentSrc || visual.src),
          mediaType: categoryText === 'video' ? 'video' : 'photography',
          labelText: 'Portfolio',
          collection: 'Featured work'
        };
      });

      pageArtwork.forEach((figure, index) => {
        const visual = figure.querySelector('img, svg');
        const button = document.createElement('button');
        button.type = 'button';
        const storyboardFrame = Boolean(figure.closest('.motion-board__track'));
        button.className = storyboardFrame
          ? 'gallery-card__open gallery-card__open--frame'
          : 'gallery-card__open gallery-card__open--inline';
        button.setAttribute('aria-label', `Open ${artworkItems[index].title} in a larger view`);

        const clone = visual.cloneNode(true);
        if (storyboardFrame) clone.classList.add('gallery-card__image');
        button.append(clone);

        const hint = document.createElement('span');
        hint.className = 'gallery-card__zoom-hint';
        hint.textContent = 'View larger ↗';
        button.append(hint);
        button.addEventListener('click', () => viewer.open(artworkItems, index, button));
        if (storyboardFrame) figure.replaceChild(button, visual);
        else figure.prepend(button);
      });
    }
  };

  const initHeroSlideshow = () => {
    const slideshow = document.querySelector('.hero-slideshow');
    if (!slideshow) return;

    const slides = [...slideshow.querySelectorAll('img')];
    if (!slides.length) return;

    let current = 0;
    const title = slideshow.querySelector('.hero-slideshow__title');
    const controls = [...slideshow.querySelectorAll('[data-slide]')];

    const showSlide = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        slide.classList.toggle('is-active', slideIndex === current);
        slide.setAttribute('aria-hidden', String(slideIndex !== current));
      });

      if (title) {
        const active = slides[current];
        title.textContent = active?.dataset.label || 'Featured work';
      }
      controls.forEach((control, controlIndex) => {
        const active = controlIndex === current;
        control.classList.toggle('is-active', active);
        control.setAttribute('aria-pressed', String(active));
      });
    };
    controls.forEach((control, index) => control.addEventListener('click', () => showSlide(index)));
    showSlide(0);
  };

  const initScrollReveals = () => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = document.querySelectorAll('main > section:not([data-adult-section]), main > .page-wrap, main > .work-filter-bar, .home-hero-copy > *, .hero-portrait, .work-section__header > *, .about-principles li, .contact-process li, .service-catalogue .service-card');
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });

    targets.forEach((target, index) => {
      target.style.setProperty('--reveal-delay', `${Math.min(index % 5, 4) * 85}ms`);
      target.classList.add('reveal-pending');
      observer.observe(target);
    });
  };

  const initCardMotion = () => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.querySelectorAll('.service-card, .home-service-grid a, .work-tile, .gallery-card').forEach((card) => {
      card.classList.add('motion-card');
      card.addEventListener('pointermove', (event) => {
        const bounds = card.getBoundingClientRect();
        card.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
        card.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
      });
    });
  };

  initScrollReveals();
  initCardMotion();
  initHeroSlideshow();
  buildGalleries();
})();
