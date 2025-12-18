const API_URL = 'https://fakestoreapi.com/products';

const productsEl = document.getElementById('products');

function formatPrice(n) {
  return `$${Number(n).toFixed(2)}`;
}

function createCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';

  const imgWrap = document.createElement('div');
  imgWrap.className = 'product-img-wrap';

  const img = document.createElement('img');
  img.className = 'product-img';
  img.src = product.image;
  img.alt = product.title;

  imgWrap.appendChild(img);
  card.appendChild(imgWrap);

  const body = document.createElement('div');
  body.className = 'product-body';

  const title = document.createElement('h3');
  title.className = 'product-title';
  title.textContent = product.title;

  const price = document.createElement('div');
  price.className = 'product-price';
  price.textContent = formatPrice(product.price);

  const btn = document.createElement('button');
  btn.className = 'btn';
  btn.textContent = 'Add to cart';

  btn.addEventListener('click', () => {
    window.dispatchEvent(
      new CustomEvent('add-to-cart', { detail: product })
    );
  });

  body.appendChild(title);
  body.appendChild(price);
  body.appendChild(btn);
  card.appendChild(body);

  return card;
}

async function loadProducts() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Failed to load products');
    const data = await res.json();

    productsEl.innerHTML = '';
    data.forEach(p => productsEl.appendChild(createCard(p)));
  } catch (err) {
    productsEl.innerHTML = `
      <div class="badge">Error: ${err.message}</div>
    `;
  }
}

loadProducts();
