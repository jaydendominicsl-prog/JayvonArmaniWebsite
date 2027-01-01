(() => {
  const storeGrid = document.querySelector('[data-store-grid]');
  const productGrid = document.querySelector('[data-product-grid]');
  if (!storeGrid && !productGrid) return;

  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  };

  const externalLink = (url) => {
    try {
      const parsed = new URL(url, window.location.href);
      return parsed.protocol === 'https:' && /(^|\.)marketplace\.secondlife\.com$/i.test(parsed.hostname);
    } catch {
      return false;
    }
  };

  const marketplaceLink = (url, label, className) => {
    if (!externalLink(url)) return null;
    const link = make('a', className, label);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  };

  const renderStore = (store) => {
    const card = make('article', `store-card${store.featured ? ' store-card--featured' : ''}`);
    const logoLink = marketplaceLink(store.url, '', 'store-card__logo-link');
    const logo = make('img', 'store-card__logo');
    logo.src = store.logo;
    logo.alt = `${store.name} logo`;
    logo.loading = 'lazy';
    logo.decoding = 'async';
    logoLink.append(logo);
    const body = make('div', 'store-card__body');
    body.append(make('span', 'store-card__eyebrow', store.role));
    body.append(make('h3', '', store.name));
    body.append(make('p', 'store-card__owner', `Second Life · ${store.owner}`));
    body.append(make('p', 'store-card__description', store.description));
    const link = marketplaceLink(store.url, `Visit ${store.name} on Marketplace ↗`, 'text-link');
    if (link) body.append(link);
    card.append(logoLink, body);
    return card;
  };

  const renderProduct = (product) => {
    const card = make('article', 'product-card');
    const imageFrame = make('button', 'product-card__image gallery-card__open');
    imageFrame.type = 'button';
    imageFrame.setAttribute('aria-label', `View ${product.name} image larger`);
    const image = make('img');
    image.src = product.image;
    image.alt = product.alt || product.name;
    image.loading = 'lazy';
    image.decoding = 'async';
    const hint = make('span', 'gallery-card__zoom-hint', 'View larger ↗');
    hint.setAttribute('aria-hidden', 'true');
    imageFrame.append(image, hint);
    imageFrame.addEventListener('click', () => {
      document.dispatchEvent(new CustomEvent('portfolio:image-viewer-open', {
        detail: {
          item: {
            src: product.image,
            fullSrc: product.fullImage || product.image,
            alt: image.alt,
            title: product.name,
            label: product.category || 'ARQORA selection',
            category: product.category || 'product',
            description: product.description || ''
          },
          opener: imageFrame
        }
      }));
    });
    const body = make('div', 'product-card__body');
    body.append(make('span', 'store-card__eyebrow', product.category || 'ARQORA selection'));
    body.append(make('h3', '', product.name));
    body.append(make('p', 'product-card__description', product.description));
    if (Array.isArray(product.features) && product.features.length) {
      const list = make('ul', 'product-card__features');
      product.features.forEach((feature) => list.append(make('li', '', feature)));
      body.append(list);
    }
    const actions = make('div', 'product-card__actions');
    const buyLink = marketplaceLink(product.marketplaceUrl, 'Buy on Marketplace ↗', 'button button-primary');
    if (buyLink) actions.append(buyLink);
    body.append(actions);
    card.append(imageFrame, body);
    return card;
  };

  fetch('assets/data/stores.json')
    .then((response) => {
      if (!response.ok) throw new Error('Store data could not be loaded');
      return response.json();
    })
    .then((data) => {
      if (storeGrid) {
        storeGrid.replaceChildren();
        (data.stores || []).forEach((store) => {
          if (store && store.name && store.owner && store.logo && store.url) storeGrid.append(renderStore(store));
        });
        if (!storeGrid.children.length) storeGrid.append(make('p', 'store-loading', 'Store listings are being prepared. Please check back soon.'));
      }
      if (productGrid) {
        productGrid.replaceChildren();
        (data.products || [])
          .filter((product) => product && product.storeId === 'arqora' && product.name && product.image && product.marketplaceUrl)
          .slice(0, 6)
          .forEach((product) => productGrid.append(renderProduct(product)));
        if (!productGrid.children.length) productGrid.append(make('p', 'store-loading', 'New ARQORA product features are coming soon.'));
      }
    })
    .catch(() => {
      if (storeGrid) storeGrid.replaceChildren(make('p', 'store-loading', 'Store listings could not load. Open this site from a web host to see the directory.'));
      if (productGrid) productGrid.replaceChildren(make('p', 'store-loading', 'Product listings could not load. Open this site from a web host to see the showcase.'));
    });
})();
