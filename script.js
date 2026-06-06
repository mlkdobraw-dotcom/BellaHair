/* =============================================
   BELLA HAIR – script.js
   ============================================= */

// ─── DADOS DOS PRODUTOS ───────────────────────

const produtos = [
  {
    id: 1,
    nome: "Shampoo Hidratação Intensa",
    marca: "Bella Hair",
    emoji: "🧴",
    preco: 49.90,
    precoOld: 59.90,
    badge: "-15%",
    stars: 5,
    reviews: 348,
    categoria: "mais-vendidos"
  },
  {
    id: 2,
    nome: "Máscara Nutrição Profunda",
    marca: "Bella Hair",
    emoji: "🪣",
    preco: 69.90,
    precoOld: 79.90,
    badge: "-10%",
    stars: 5,
    reviews: 214,
    categoria: "mais-vendidos"
  },
  {
    id: 3,
    nome: "Shampoo Reconstrução Capilar",
    marca: "Bella Hair",
    emoji: "💆",
    preco: 54.90,
    precoOld: 64.90,
    badge: "-12%",
    stars: 4,
    reviews: 187,
    categoria: "mais-vendidos"
  },
  {
    id: 4,
    nome: "Óleo Finalizador Brilho & Maciez",
    marca: "Bella Hair",
    emoji: "✨",
    preco: 79.90,
    precoOld: null,
    badge: null,
    stars: 5,
    reviews: 421,
    categoria: "mais-vendidos"
  },
  {
    id: 5,
    nome: "Condicionador Nutrição Profunda",
    marca: "Bella Hair",
    emoji: "🌿",
    preco: 44.90,
    precoOld: 52.90,
    badge: "-15%",
    stars: 4,
    reviews: 156,
    categoria: "mais-vendidos"
  },
  {
    id: 6,
    nome: "Sérum Anti-Frizz Intensivo",
    marca: "Bella Hair",
    emoji: "💧",
    preco: 89.90,
    precoOld: 99.90,
    badge: "-10%",
    stars: 5,
    reviews: 302,
    categoria: "mais-vendidos"
  },
  {
    id: 7,
    nome: "Leave-in Proteção Térmica",
    marca: "Bella Hair",
    emoji: "🔥",
    preco: 64.90,
    precoOld: null,
    badge: null,
    stars: 4,
    reviews: 198,
    categoria: "mais-vendidos"
  },
  {
    id: 8,
    nome: "Máscara Cachos Perfeitos",
    marca: "Bella Hair",
    emoji: "💫",
    preco: 72.90,
    precoOld: 85.90,
    badge: "-15%",
    stars: 5,
    reviews: 267,
    categoria: "mais-vendidos"
  },
  // Novidades
  {
    id: 9,
    nome: "Shampoo Couro Cabeludo Puro",
    marca: "Bella Hair",
    emoji: "🌸",
    preco: 57.90,
    precoOld: null,
    badge: "NOVO",
    badgeClass: "novo",
    stars: 5,
    reviews: 43,
    categoria: "novidades"
  },
  {
    id: 10,
    nome: "Máscara Reconstrução Extrema",
    marca: "Bella Hair",
    emoji: "⚗️",
    preco: 94.90,
    precoOld: null,
    badge: "NOVO",
    badgeClass: "novo",
    stars: 4,
    reviews: 29,
    categoria: "novidades"
  },
  {
    id: 11,
    nome: "Condicionador Cabelos Coloridos",
    marca: "Bella Hair",
    emoji: "🎨",
    preco: 49.90,
    precoOld: null,
    badge: "NOVO",
    badgeClass: "novo",
    stars: 5,
    reviews: 61,
    categoria: "novidades"
  },
  {
    id: 12,
    nome: "Spray Proteção UV Capilar",
    marca: "Bella Hair",
    emoji: "☀️",
    preco: 67.90,
    precoOld: null,
    badge: "NOVO",
    badgeClass: "novo",
    stars: 4,
    reviews: 18,
    categoria: "novidades"
  }
];

// ─── ESTADO DO CARRINHO ───────────────────────

let cart = [];

// ─── RENDERIZAR ESTRELAS ──────────────────────

function renderStars(n) {
  let s = "";
  for (let i = 0; i < 5; i++) {
    s += `<i class="${i < n ? "fas" : "far"} fa-star"></i>`;
  }
  return s;
}

// ─── RENDERIZAR PRODUTO CARD ──────────────────

function criarCardProduto(p) {
  const card = document.createElement("div");
  card.className = "produto-card";
  card.setAttribute("data-id", p.id);

  const precoFormatado = p.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const precoOldHTML = p.precoOld
    ? `<span class="price-old">${p.precoOld.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</span>`
    : "";
  const badgeHTML = p.badge
    ? `<div class="card-badge ${p.badgeClass || ""}">${p.badge}</div>`
    : "";

  card.innerHTML = `
    <div class="card-img-wrap">
      ${badgeHTML}
      <button class="card-wish" aria-label="Favoritar"><i class="far fa-heart"></i></button>
      <span class="product-emoji">${p.emoji}</span>
      <button class="card-quick-add" data-id="${p.id}">
        <i class="fas fa-shopping-bag"></i> Adicionar ao Carrinho
      </button>
    </div>
    <div class="card-body">
      <p class="card-brand">${p.marca}</p>
      <h3 class="card-name">${p.nome}</h3>
      <div class="card-stars">
        ${renderStars(p.stars)}
        <span>(${p.reviews})</span>
      </div>
      <div class="card-price">
        <span class="price-current">${precoFormatado}</span>
        ${precoOldHTML}
      </div>
    </div>
  `;

  // Botão quick add
  card.querySelector(".card-quick-add").addEventListener("click", (e) => {
    e.stopPropagation();
    adicionarAoCarrinho(p.id);
  });

  // Botão favoritar
  card.querySelector(".card-wish").addEventListener("click", (e) => {
    e.stopPropagation();
    e.currentTarget.classList.toggle("active");
    const icon = e.currentTarget.querySelector("i");
    icon.classList.toggle("far");
    icon.classList.toggle("fas");
    showToast(icon.classList.contains("fas") ? "💛 Adicionado aos favoritos!" : "Removido dos favoritos");
  });

  return card;
}

// ─── RENDERIZAR GRIDS ─────────────────────────

function renderProdutos() {
  const gridMaisVendidos = document.getElementById("produtosGrid");
  const gridNovidades = document.getElementById("novidadesGrid");

  gridMaisVendidos.innerHTML = "";
  gridNovidades.innerHTML = "";

  produtos.forEach((p) => {
    const card = criarCardProduto(p);
    if (p.categoria === "mais-vendidos") {
      gridMaisVendidos.appendChild(card);
    } else {
      gridNovidades.appendChild(card);
    }
  });
}

// ─── CARRINHO ─────────────────────────────────

function adicionarAoCarrinho(id) {
  const produto = produtos.find((p) => p.id === id);
  if (!produto) return;

  const existente = cart.find((item) => item.id === id);
  if (existente) {
    existente.qty += 1;
  } else {
    cart.push({ ...produto, qty: 1 });
  }

  atualizarCartUI();
  showToast(`🛒 ${produto.nome} adicionado!`);

  // Animação no botão do carrinho
  const cartBtn = document.getElementById("cartBtn");
  cartBtn.classList.add("bump");
  setTimeout(() => cartBtn.classList.remove("bump"), 300);
}

function removerDoCarrinho(id) {
  cart = cart.filter((item) => item.id !== id);
  atualizarCartUI();
}

function alterarQtd(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removerDoCarrinho(id);
    return;
  }
  atualizarCartUI();
}

function calcularTotal() {
  return cart.reduce((acc, item) => acc + item.preco * item.qty, 0);
}

function calcularItens() {
  return cart.reduce((acc, item) => acc + item.qty, 0);
}

function atualizarCartUI() {
  const total = calcularTotal();
  const totalItens = calcularItens();

  // Contador no ícone
  const count = document.getElementById("cartCount");
  count.textContent = totalItens;
  count.classList.toggle("visible", totalItens > 0);

  // Lista de itens
  const cartItemsEl = document.getElementById("cartItems");
  const cartEmpty = document.getElementById("cartEmpty");
  const cartFooter = document.getElementById("cartFooter");
  const cartTotalEl = document.getElementById("cartTotal");
  const freteMsg = document.getElementById("cartFreteMsg");

  cartItemsEl.innerHTML = "";

  if (cart.length === 0) {
    cartItemsEl.appendChild(criarCartEmpty());
    cartFooter.style.display = "none";
    return;
  }

  cartFooter.style.display = "block";

  cart.forEach((item) => {
    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML = `
      <div class="cart-item-img">
        <span class="product-emoji">${item.emoji}</span>
      </div>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.nome}</p>
        <p class="cart-item-price">${(item.preco * item.qty).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>
        <div class="cart-item-controls">
          <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
          <button class="cart-item-remove" data-id="${item.id}"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    `;

    el.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        alterarQtd(parseInt(btn.dataset.id), parseInt(btn.dataset.delta));
      });
    });
    el.querySelector(".cart-item-remove").addEventListener("click", () => {
      removerDoCarrinho(parseInt(el.querySelector(".cart-item-remove").dataset.id));
    });

    cartItemsEl.appendChild(el);
  });

  cartTotalEl.textContent = total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const faltaFrete = 199 - total;
  if (total >= 199) {
    freteMsg.textContent = "🎉 Você ganhou frete grátis!";
  } else {
    freteMsg.textContent = `Falta ${faltaFrete.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} para frete grátis`;
  }
}

function criarCartEmpty() {
  const div = document.createElement("div");
  div.className = "cart-empty";
  div.innerHTML = `<i class="fas fa-shopping-bag"></i><p>Seu carrinho está vazio</p>`;
  return div;
}

// ─── ABRIR / FECHAR CARRINHO ─────────────────

function abrirCarrinho() {
  document.getElementById("cartSidebar").classList.add("open");
  document.getElementById("cartOverlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function fecharCarrinho() {
  document.getElementById("cartSidebar").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("active");
  document.body.style.overflow = "";
}

// ─── TOAST ────────────────────────────────────

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

// ─── ANIMAÇÃO ENTRADA CARDS (Intersection Observer) ──

function setupCardAnimations() {
  const style = document.createElement("style");
  style.textContent = `
    .produto-card {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.5s ease, transform 0.5s ease, box-shadow 0.35s cubic-bezier(0.4,0,0.2,1), border-color 0.35s cubic-bezier(0.4,0,0.2,1);
    }
    .produto-card.visible {
      opacity: 1;
      transform: translateY(0);
    }
    .produto-card:hover {
      transform: translateY(-8px) !important;
    }
    .cart-btn.bump {
      animation: bump 0.3s ease;
    }
    @keyframes bump {
      0% { transform: scale(1); }
      50% { transform: scale(1.3); }
      100% { transform: scale(1); }
    }
  `;
  document.head.appendChild(style);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("visible");
          }, (idx % 4) * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".produto-card").forEach((card) => observer.observe(card));
}

// ─── INIT ─────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  renderProdutos();
  atualizarCartUI();
  setupCardAnimations();

  document.getElementById("cartBtn").addEventListener("click", abrirCarrinho);
  document.getElementById("cartClose").addEventListener("click", fecharCarrinho);
  document.getElementById("cartOverlay").addEventListener("click", fecharCarrinho);
  document.getElementById("continueShopping").addEventListener("click", fecharCarrinho);
});