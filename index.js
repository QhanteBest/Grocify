const navToggle = document.getElementById("navToggle");
const navClose = document.getElementById("navClose");
const navLinks = document.getElementById("navLinks");
const searchBar = document.getElementById("searchBar");
const logo = document.getElementById("logo");

navToggle.addEventListener("click", () => {
    navLinks.classList.add("show");
    searchBar.classList.add("hide");
    logo.classList.add("hide-logo");

    navToggle.style.display = "none";
    navClose.style.display = "block";
    });

    navClose.addEventListener("click", () => {
        navLinks.classList.remove("show");
        searchBar.classList.remove("hide");
        logo.classList.remove("hide-logo");

        navClose.style.display = "none";
        navToggle.style.display = "block";
    });


// About modal functionality
const aboutLink = document.querySelector(`.about-nav`);
const aboutModal = document.getElementById('aboutModal');
const aboutClose = document.getElementById('aboutClose');
const getStarted = document.getElementById('getStarted');

  // Open modal when clicking "About"
  aboutLink.addEventListener('click', (e) => {
    e.preventDefault();
    aboutModal.style.display = 'flex';
  });

  // Close modal when clicking "×"
  aboutClose.addEventListener('click', () => {
    aboutModal.style.display = 'none';
  });

  // Go back to Home when clicking "Get Started"
  getStarted.addEventListener('click', () => {
    aboutModal.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' }); // scroll to top (Home section)
  });

  // Close modal if clicking outside the content
  window.addEventListener('click', (e) => {
    if (e.target === aboutModal) {
      aboutModal.style.display = 'none';
    }
  });

// CONTACT MODAL FUNCTIONALITY
const contactLink = document.querySelector('.contact-nav');
const contactModal = document.getElementById('contactModal');
const contactClose = document.getElementById('contactClose');
const contactForm = document.getElementById('contactForm');

// Open modal on click
contactLink.addEventListener('click', e => {
  e.preventDefault();
  contactModal.style.display = 'flex';
});

// Close modal
contactClose.addEventListener('click', () => {
  contactModal.style.display = 'none';
});

// Click outside to close
window.addEventListener('click', e => {
  if (e.target === contactModal) {
    contactModal.style.display = 'none';
  }
});

// Form submission
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  alert('Thank you! Your message has been sent.');
  contactForm.reset();
  contactModal.style.display = 'none';
});

// LOGIN MODAL FUNCTIONALITY
const loginLink = document.querySelector('.login');
const loginModal = document.getElementById('loginModal');
const loginClose = document.getElementById('loginClose');
const loginForm = document.getElementById('loginForm');

// Open modal
loginLink.addEventListener('click', e => {
  e.preventDefault();
  loginModal.style.display = 'flex';
});

// Close modal
loginClose.addEventListener('click', () => {
  loginModal.style.display = 'none';
});

// Click outside to close
window.addEventListener('click', e => {
  if (e.target === loginModal) {
    loginModal.style.display = 'none';
  }
});

// Form submission (simulate login success)
loginForm.addEventListener('submit', e => {
  e.preventDefault();
  alert('Login successful! Redirecting...');
  window.location.href = 'index.html'; // Change this to your homepage
});


document.addEventListener('DOMContentLoaded', () => {
  // --- existing navbar/other modal code should be here or above ---
  // (keep your nav toggle, about, contact code here)

  // ---------- Register modal elements ----------
  const registerLink = document.querySelector('.register'); // navbar link .register
  const registerModal = document.getElementById('registerModal');
  const registerClose = document.getElementById('registerClose');
  const registerForm = document.getElementById('registerForm');

  // helper: read users from localStorage
  function readUsers() {
    try {
      const raw = localStorage.getItem('grocify_users');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }
  // helper: write users to localStorage
  function writeUsers(users) {
    localStorage.setItem('grocify_users', JSON.stringify(users));
  }

  // show / hide helpers
  function openRegisterModal() {
    registerModal.style.display = 'flex';
    registerModal.setAttribute('aria-hidden', 'false');
  }
  function closeRegisterModal() {
    registerModal.style.display = 'none';
    registerModal.setAttribute('aria-hidden', 'true');
  }

  // Open register modal from navbar
  if (registerLink) {
    registerLink.addEventListener('click', e => {
      e.preventDefault();
      openRegisterModal();
    });
  }

  // Close button
  if (registerClose) {
    registerClose.addEventListener('click', () => closeRegisterModal());
  }

  // Click outside to close
  window.addEventListener('click', (e) => {
    if (e.target === registerModal) closeRegisterModal();
  });

  // Helper: simple email validation
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // When user submits registration
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = (document.getElementById('reg-name') || {}).value?.trim() || '';
      const email = (document.getElementById('reg-email') || {}).value?.trim().toLowerCase() || '';
      const password = (document.getElementById('reg-password') || {}).value || '';
      const confirm = (document.getElementById('reg-confirm') || {}).value || '';
      const terms = document.getElementById('reg-terms') ? document.getElementById('reg-terms').checked : true;

      // Basic validation
      if (!name || !email || !password || !confirm) {
        alert('Please fill in all required fields.');
        return;
      }
      if (!isValidEmail(email)) {
        alert('Please enter a valid email address.');
        return;
      }
      if (!terms) {
        alert('Please agree to the Terms of Service.');
        return;
      }
      if (password !== confirm) {
        alert('Passwords do not match.');
        return;
      }
      if (password.length < 6) {
        alert('Password should be at least 6 characters.');
        return;
      }

      const users = readUsers();
      const exists = users.find(u => u.email === email);
      if (exists) {
        alert('That email is already registered. Please log in or use another email.');
        return;
      }

      // Save new user (store name, email, hashed? plain for demo)
      // NOTE: storing plain password is only for demo. For production, hash on server.
      const newUser = {
        id: Date.now(),
        name,
        email,
        password // demo only
      };
      users.push(newUser);
      writeUsers(users);

      // Reset form
      registerForm.reset();

      // Close register modal
      closeRegisterModal();

      // Open login modal if exists, and prefill email
      const loginModal = document.getElementById('loginModal');
      const loginEmailInput = loginModal ? loginModal.querySelector('input[type="text"], input[type="email"]') : null;
      if (loginModal) {
        // small delay for UX
        setTimeout(() => {
          loginModal.style.display = 'flex';
          if (loginEmailInput) loginEmailInput.value = email;
        }, 250);
      }

      // Show success message and prompt to login
      alert('Registration successful! Please log in.');
    });
  }

  // If "Already have an account? Log In" link inside register should open login modal
  const openLoginFromRegister = document.getElementById('openLoginFromRegister');
  if (openLoginFromRegister) {
    openLoginFromRegister.addEventListener('click', (e) => {
      e.preventDefault();
      closeRegisterModal();
      const loginModal = document.getElementById('loginModal');
      if (loginModal) {
        setTimeout(() => { loginModal.style.display = 'flex'; }, 120);
      }
    });
  }

  // ---------- end registration logic ----------
});

let cartItems = []; // { name, price, image, quantity }
const cartCountEl = document.getElementById('cart-count');
const cartIcon = document.querySelector('.cart');
const cartModal = document.getElementById('cart-modal');
const closeCartBtn = document.querySelector('.close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');

/* Helpers */
function parsePrice(value) {
  // Accept formats like "GHS1000.00/kg" or "GHS1000.00" or "1000"
  if (typeof value === 'number') return value;
  return parseFloat(String(value).replace(/[^\d.]/g, '')) || 0;
}

function updateCartBadge() {
  const totalQty = cartItems.reduce((s, i) => s + i.quantity, 0);
  if (totalQty > 0) {
    cartCountEl.textContent = totalQty;
    cartCountEl.style.display = 'flex';
  } else {
    cartCountEl.textContent = 0;
    cartCountEl.style.display = 'none';
  }
}

/* Add item to cart (merges by name) */
function addItemToCart(item) {
  const existing = cartItems.find(i => i.name === item.name);
  if (existing) {
    existing.quantity += item.quantity;
  } else {
    cartItems.push({ ...item });
  }
  updateCartBadge();
}

/* Remove item by index */
function removeItemFromCart(index) {
  if (index >= 0 && index < cartItems.length) {
    cartItems.splice(index, 1);
    updateCartBadge();
  }
}

/* Build / refresh popup contents */
function updateCartPopup() {
  cartItemsContainer.innerHTML = '';
  let total = 0;

  if (cartItems.length === 0) {
    cartItemsContainer.innerHTML = '<p style="padding:1rem 0; text-align:center;">Your cart is empty.</p>';
    cartTotal.textContent = `GHS0.00`;
    return;
  }

  cartItems.forEach((item, index) => {
    const priceValue = parsePrice(item.price);
    total += priceValue * item.quantity;

    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.style.display = 'flex';
    itemEl.style.alignItems = 'center';
    itemEl.style.gap = '1rem';
    itemEl.style.padding = '0.8rem 0';
    itemEl.style.borderBottom = '0.05rem solid #eee';

    itemEl.innerHTML = `
      <img src="${item.image}" alt="${item.name}" style="width:5rem;height:5rem;object-fit:cover;border-radius:.5rem;">
      <div style="flex:1;">
        <div style="font-weight:600;">${item.name}</div>
        <div style="color:#666;font-size:0.9rem;">GHS${parsePrice(item.price).toFixed(2)}</div>
      </div>
      <div style="display:flex;align-items:center;gap:.5rem;">
        <button class="cart-decrease" data-index="${index}" style="padding:.4rem .6rem;border-radius:.4rem;border:none;cursor:pointer;font-size:1.1rem;">−</button>
        <div style="min-width:2rem;text-align:center;">${item.quantity}</div>
        <button class="cart-increase" data-index="${index}" style="padding:.4rem .6rem;border-radius:.4rem;border:none;cursor:pointer;font-size:1.1rem;">+</button>
        <button class="cart-delete" data-index="${index}" style="padding:.35rem .6rem;border-radius:.4rem;border:none;cursor:pointer;font-size:1.1rem;margin-left:.5rem;">&times;</button>
      </div>
    `;
    cartItemsContainer.appendChild(itemEl);
  });

  cartTotal.textContent = `GHS${total.toFixed(2)}`;

  /* Hook up buttons (because we re-created DOM) */
  cartItemsContainer.querySelectorAll('.cart-increase').forEach(btn => {
    btn.addEventListener('click', e => {
      const idx = Number(e.currentTarget.dataset.index);
      cartItems[idx].quantity++;
      updateCartBadge();
      updateCartPopup();
    });
  });

  cartItemsContainer.querySelectorAll('.cart-decrease').forEach(btn => {
    btn.addEventListener('click', e => {
      const idx = Number(e.currentTarget.dataset.index);
      if (cartItems[idx].quantity > 1) {
        cartItems[idx].quantity--;
        updateCartBadge();
        updateCartPopup();
      } else {
        const ok = confirm('Are you sure you want to delete this item?');
        if (ok) {
          removeItemFromCart(idx);
          updateCartPopup();
        }
      }
    });
  });

  cartItemsContainer.querySelectorAll('.cart-delete').forEach(btn => {
    btn.addEventListener('click', e => {
      const idx = Number(e.currentTarget.dataset.index);
      const ok = confirm('Are you sure you want to delete this item?');
      if (ok) {
        removeItemFromCart(idx);
        updateCartPopup();
      }
    });
  });
}

/* Open / close handlers */
cartIcon.addEventListener('click', e => {
  e.preventDefault();
  updateCartPopup();
  cartModal.style.display = 'flex';
});

if (closeCartBtn) {
  closeCartBtn.addEventListener('click', () => {
    cartModal.style.display = 'none';
  });
}
window.addEventListener('click', e => {
  if (e.target === cartModal) cartModal.style.display = 'none';
});

/* ---------- Hook flash-sales "add-cart" buttons ---------- */
document.querySelectorAll('.card .add-cart').forEach(btn => {
  btn.addEventListener('click', e => {
    // get containing card
    const card = btn.closest('.card');
    if (!card) return;

    const name = card.querySelector('.card-header h4') ? card.querySelector('.card-header h4').textContent.trim() : (btn.dataset.name || 'Item');
    // price may be in data-price attribute or in .new text
    const price = btn.dataset.price ? btn.dataset.price : (card.querySelector('.new') ? card.querySelector('.new').textContent : '0');
    const imageEl = card.querySelector('img');
    const imgSrc = imageEl ? imageEl.src : '';

    const item = {
      name: name,
      price: String(price),
      image: imgSrc,
      quantity: 1
    };

    addItemToCart(item);
    alert(`${name} added to cart!`);
  });
});

/* ---------- Hook shop-section quantity and add-to-cart ---------- */
document.querySelectorAll('.shop-card').forEach(card => {
  const plus = card.querySelector('.btn-plus');
  const minus = card.querySelector('.btn-minus');
  const qtySpan = card.querySelector('.qty-count');
  const addBtn = card.querySelector('.btn-cart');

  // ensure starting qty is a number
  if (qtySpan) qtySpan.textContent = qtySpan.textContent || '0';

  if (plus) {
    plus.addEventListener('click', () => {
      const current = parseInt(qtySpan.textContent) || 0;
      qtySpan.textContent = current + 1;
    });
  }
  if (minus) {
    minus.addEventListener('click', () => {
      const current = parseInt(qtySpan.textContent) || 0;
      if (current > 0) qtySpan.textContent = current - 1;
    });
  }

  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const qty = parseInt(qtySpan.textContent) || 0;
      if (qty <= 0) {
        alert('Please select quantity before adding to cart.');
        return;
      }
      const name = card.dataset.name || (card.querySelector('h4') ? card.querySelector('h4').textContent.trim() : 'Item');
      const price = card.dataset.price || 0;
      const imgEl = card.querySelector('img');
      const imgSrc = imgEl ? imgEl.src : '';

      const item = {
        name: name,
        price: String(price),
        image: imgSrc,
        quantity: qty
      };

      addItemToCart(item);
      // reset qty display
      qtySpan.textContent = 0;
      alert(`${name} x${item.quantity} added to cart!`);
    });
  }
});

/* ---------- Countdown (reads initial DOM days/hours/mins and adds seconds live) ---------- */
(function startCountdownFromDom() {
  const countdownEl = document.querySelector('.countdown');
  if (!countdownEl) return;

  // try to read the existing numbers from the DOM (assumes structure: 3 divs -> spans with numbers)
  const spans = countdownEl.querySelectorAll('div span');
  let days = 0, hours = 0, mins = 0;
  if (spans.length >= 3) {
    days = parseInt(spans[0].textContent) || 0;
    hours = parseInt(spans[1].textContent) || 0;
    mins = parseInt(spans[2].textContent) || 0;
  }

  // set target time as now + (days,hours,mins)
  const now = new Date();
  const target = new Date(now.getTime() + ((days*24 + hours) * 60 + mins) * 60 * 1000);

  // replace countdown HTML to include seconds element
  countdownEl.innerHTML = `
    <div><span id="cd-days">0</span>DAYS</div>
    <div><span id="cd-hours">0</span>HOURS</div>
    <div><span id="cd-mins">0</span>MINS</div>
    <div><span id="cd-secs">0</span>SECS</div>
  `;

  const dEl = document.getElementById('cd-days');
  const hEl = document.getElementById('cd-hours');
  const mEl = document.getElementById('cd-mins');
  const sEl = document.getElementById('cd-secs');

  function tick() {
    const now2 = new Date();
    let diff = Math.max(0, target - now2);

    const d = Math.floor(diff / (1000*60*60*24));
    diff -= d * (1000*60*60*24);
    const h = Math.floor(diff / (1000*60*60));
    diff -= h * (1000*60*60);
    const m = Math.floor(diff / (1000*60));
    diff -= m * (1000*60);
    const s = Math.floor(diff / 1000);

    dEl.textContent = String(d).padStart(2,'0');
    hEl.textContent = String(h).padStart(2,'0');
    mEl.textContent = String(m).padStart(2,'0');
    sEl.textContent = String(s).padStart(2,'0');

    if (d===0 && h===0 && m===0 && s===0) {
      clearInterval(timerInterval);
    }
  }

  tick();
  const timerInterval = setInterval(tick, 1000);
})();

/* init badge (in case there were pre-existing items) */
updateCartBadge();

const viewAllBtn = document.getElementById("view-all");
const flashCards = document.getElementById("flash-cards");
viewAllBtn.addEventListener("click", () => {
    flashCards.scrollIntoView({
        behavior: "smooth"
    });
});

const leftArrow = document.getElementById("left-arrow");
const rightArrow = document.getElementById("right-arrow");

function isMobileView() {
    return window.innerWidth <= 768;
}

leftArrow.addEventListener("click", () => {
    if (isMobileView()) {
        flashCards.scrollBy({
            top: -250,
            behavior: "smooth"
        });
    }
    else {
        flashCards.scrollBy({
            left: -200,
            behavior: "smooth"
        });
    }
});

rightArrow.addEventListener("click", () => {
    if (isMobileView()) {
        flashCards.scrollBy({
            top: 250,
            behavior: "smooth"
        });
    }
});

document.querySelector(`.view-alls`).addEventListener(
    `click`, () => {
        document.querySelector(`.category-slider`).scrollIntoView({
            behavior: "smooth"
        });
    });

const categories = 
document.querySelector(`.categories`);
document.querySelector(`.arrows.left`).addEventListener(`click`, () => {
    categories.scrollBy({left: -200, behavior: `smooth` });
});

document.querySelector(`.arrows.right`).addEventListener(`click`, () => {
    categories.scrollBy({left: 200, behavior: `smooth` });
});

document.addEventListener('DOMContentLoaded', () => {
  const flashContainer = document.querySelector('.card-container');
  const shopContainer = document.querySelector('.shop-grid');
  const viewAllBtn = document.getElementById('view-all');
  const seeMoreBtn = document.getElementById('see-more');

  // Flash sales view all
  viewAllBtn.addEventListener('click', () => {
    flashContainer.classList.toggle('expanded');
    viewAllBtn.textContent = flashContainer.classList.contains('expanded') 
      ? 'SHOW LESS' 
      : 'VIEW ALL';
  });

  // Shop section see more
  seeMoreBtn.addEventListener('click', () => {
    shopContainer.classList.toggle('expanded');
    seeMoreBtn.textContent = shopContainer.classList.contains('expanded') 
      ? 'SHOW LESS' 
      : 'See more';
  });
});














































