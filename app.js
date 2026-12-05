/* =========================================================
   CONFIGURAÇÃO DOS LINKS DE CHECKOUT
   Substitua pelas URLs reais da sua plataforma (Kiwify, Cakto, Hotmart, etc.)
   ========================================================= */
const CHECKOUT_URLS = {
  essencial: 'https://pay.wiapy.com/gYKxOGEV0v',
  completo: 'https://pay.wiapy.com/6b136b2c37897eabec5fcae0',
};

document.addEventListener('DOMContentLoaded', () => {
  updateLaunchDate();
  wireCheckoutButtons();
  initScrollReveal();
  initFacebookComments();
  initSalesPopup();
});

/* ---------------------------------------------------------
   1. DATA PROMOCIONAL DINÂMICA (DD/MM)
   --------------------------------------------------------- */
function updateLaunchDate() {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const formatted = `${day}/${month}`;
  document.querySelectorAll('.js-promo-date').forEach((el) => {
    el.textContent = formatted;
  });
}

/* ---------------------------------------------------------
   2. LINKS DE CHECKOUT
   --------------------------------------------------------- */
function wireCheckoutButtons() {
  document.querySelectorAll('[data-checkout]').forEach((btn) => {
    const plan = btn.getAttribute('data-checkout');
    const url = CHECKOUT_URLS[plan];
    if (url && !url.startsWith('#')) {
      btn.setAttribute('href', url);
    }

    btn.addEventListener('click', (e) => {
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'InitiateCheckout', {
          content_name: plan === 'completo' ? 'Mapas Ciganos - Plano Completo' : 'Mapas Ciganos - Plano Essencial',
          value: plan === 'completo' ? 27.90 : 14.90,
          currency: 'BRL',
        });
      }

      if (url && url.startsWith('#')) {
        e.preventDefault();
        const planLabel = plan === 'completo'
          ? 'Plano Completo (36 Mapas + 4 Bônus · R$ 27,90)'
          : 'Plano Essencial (36 Mapas Visuais · R$ 14,90)';
        alert(`Checkout pronto para integrar!\n\nPlano selecionado: ${planLabel}\n\nConfigure sua URL em app.js -> CHECKOUT_URLS.${plan}`);
      }
    });
  });
}

/* ---------------------------------------------------------
   3. SCROLL REVEAL SUAVE
   --------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal-item');
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          entry.target.classList.remove('reveal-pending');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  items.forEach((el) => {
    el.classList.add('reveal-pending');
    observer.observe(el);
  });
}

/* ---------------------------------------------------------
   4. FEEDBACKS ESTILO FACEBOOK INTERATIVO
   --------------------------------------------------------- */
const INITIAL_COMMENTS = [
  {
    id: 'c1',
    name: 'Patrícia Mendonça',
    initials: 'PM',
    color: '#6d419e',
    badge: 'Plano Completo',
    text: 'Gente, eu estudava Baralho Cigano há quase 1 ano com caderno todo rabiscado e na hora de combinar 3 cartas dava branco total. Com os 36 mapas visuais e os 50 desafios com gabarito finalmente destravei! A explicação de cada combinação é direta ao ponto.',
    time: 'há 32 min',
    timestamp: 100,
    likes: 48,
    liked: false,
    extra: false,
    replies: [
      {
        id: 'r1',
        name: 'Camila Ferreira',
        initials: 'CF',
        color: '#2b7a78',
        text: 'Aconteceu a mesma coisa comigo! Só o bônus dos 50 desafios já valeu 10x o valor. Eu fazia antes de olhar o gabarito e fui pegando confiança muito rápido.',
        time: 'há 18 min',
        likes: 11,
        liked: false,
      },
    ],
  },
  {
    id: 'c2',
    name: 'Renata Oliveira',
    initials: 'RO',
    color: '#b4537a',
    badge: 'Plano Completo',
    text: 'Pelo amor de Deus, que capricho absurdo!! Peguei o completo por R$ 27,90 achando que seria básico, mas são 168 páginas no total. Imprimi o baralho de 36 cartas em papel 240g ontem mesmo e ficou lindo demais, já fiz duas tiragens hoje de manhã.',
    time: 'há 2 h',
    timestamp: 90,
    likes: 63,
    liked: false,
    extra: false,
    replies: [],
  },
  {
    id: 'c3',
    name: 'Luciana Vasconcelos',
    initials: 'LV',
    color: '#3f51b5',
    badge: 'Plano Completo',
    text: 'Eu sempre confundia A Torre do Baralho Cigano com a Torre do Tarô e ficava perdida na Mesa Real. O guia da Mesa Real 9x4 passo a passo explica de um jeito tão claro que eu consegui ler minha primeira mesa inteira sem travar. Vale cada centavo!',
    time: 'há 4 h',
    timestamp: 80,
    likes: 39,
    liked: false,
    extra: false,
    replies: [
      {
        id: 'r2',
        name: 'Mapas Ciganos · Equipe',
        initials: 'MC',
        color: '#28183f',
        badge: 'Autor',
        text: 'Que alegria ler isso, Luciana! A Mesa Real 9x4 fica muito mais leve quando você separa vizinhança, linha e coluna antes de olhar as casas. Boas leituras! ✦',
        time: 'há 3 h',
        likes: 14,
        liked: false,
      },
    ],
  },
  {
    id: 'c4',
    name: 'Diego Santoro',
    initials: 'DS',
    color: '#1e6b52',
    badge: 'Plano Completo',
    text: 'Comprei o Completo porque por R$ 13 a mais não faz sentido nenhum pegar só o essencial. Só as 36 lâminas visuais no celular já salvam na hora de tirar dúvida rápida durante uma consulta, e o guia das 12 tiragens por objetivo é ouro puro.',
    time: 'há 7 h',
    timestamp: 70,
    likes: 27,
    liked: false,
    extra: false,
    replies: [],
  },
  {
    id: 'c5',
    name: 'Mariana Albuquerque',
    initials: 'MA',
    color: '#8e3b63',
    badge: 'Plano Completo',
    text: 'Chegou no meu e-mail na mesma hora que paguei no Pix. Adorei que não tem enrolação mística nem promessa falsa — os 10 blocos em cada mapa mostram exatamente amor, trabalho, conselho e pontos de atenção. Super recomendo!',
    time: 'Ontem às 21:14',
    timestamp: 60,
    likes: 52,
    liked: false,
    extra: true,
    replies: [],
  },
  {
    id: 'c6',
    name: 'Fernanda C. Lima',
    initials: 'FL',
    color: '#5a4fcf',
    badge: 'Plano Essencial',
    text: 'Comecei pelo Essencial e gostei tanto da qualidade dos 36 mapas visuais que no mesmo dia quis o restante dos bônus. Quem estiver na dúvida já vai direto no Completo que compensa muito mais!',
    time: 'Ontem às 16:40',
    timestamp: 50,
    likes: 34,
    liked: false,
    extra: true,
    replies: [],
  },
];

function initFacebookComments() {
  const listEl = document.getElementById('fb-comments-list');
  const countEl = document.getElementById('fb-total-count');
  const sortEl = document.getElementById('fb-sort-select');
  const formEl = document.getElementById('fb-new-comment-form');
  const nameInput = document.getElementById('fb-user-name');
  const textInput = document.getElementById('fb-user-text');
  const loadMoreBtn = document.getElementById('fb-load-more');

  if (!listEl) return;

  const STORAGE_KEY = 'mapas_ciganos_fb_comments_v1';
  let comments = loadComments();
  let showingAll = false;
  let totalDisplayCount = 247;

  function loadComments() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (_) {}
    return JSON.parse(JSON.stringify(INITIAL_COMMENTS));
  }

  function saveComments() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    } catch (_) {}
  }

  function getInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'VC';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function render() {
    const mode = sortEl ? sortEl.value : 'relevant';
    const sorted = [...comments].sort((a, b) => {
      if (mode === 'recent') return b.timestamp - a.timestamp;
      return b.likes - a.likes;
    });

    const addedCount = Math.max(0, comments.length - INITIAL_COMMENTS.length);
    if (countEl) {
      countEl.textContent = `${totalDisplayCount + addedCount} comentários`;
    }

    listEl.innerHTML = sorted
      .map((c, idx) => {
        const hideClass = !showingAll && c.extra && idx >= 4 ? 'hidden-extra' : '';
        const repliesHtml = (c.replies || [])
          .map(
            (r) => `
            <div class="fb-item" data-reply-id="${r.id}">
              <div class="fb-avatar sm" style="background:${r.color}">${escapeHtml(r.initials)}</div>
              <div class="fb-body">
                <div class="fb-bubble">
                  <div class="fb-author-row">
                    <span class="fb-author">${escapeHtml(r.name)}</span>
                    ${r.badge ? `<span class="fb-badge">${escapeHtml(r.badge)}</span>` : ''}
                  </div>
                  <p class="fb-text">${escapeHtml(r.text)}</p>
                  ${r.likes > 0 ? `<span class="fb-react-pill">👍❤️ ${r.likes}</span>` : ''}
                </div>
                <div class="fb-meta">
                  <button type="button" class="fb-action-btn ${r.liked ? 'liked' : ''}" data-action="like-reply" data-comment-id="${c.id}" data-reply-id="${r.id}">
                    ${r.liked ? 'Curtiu' : 'Curtir'}
                  </button>
                  <span>${escapeHtml(r.time)}</span>
                </div>
              </div>
            </div>
          `
          )
          .join('');

        return `
          <article class="fb-item ${hideClass}" data-comment-id="${c.id}">
            <div class="fb-avatar" style="background:${c.color}">${escapeHtml(c.initials)}</div>
            <div class="fb-body">
              <div class="fb-bubble">
                <div class="fb-author-row">
                  <span class="fb-author">${escapeHtml(c.name)}</span>
                  ${c.badge ? `<span class="fb-badge">${escapeHtml(c.badge)}</span>` : ''}
                </div>
                <p class="fb-text">${escapeHtml(c.text)}</p>
                ${c.likes > 0 ? `<span class="fb-react-pill">👍❤️ ${c.likes}</span>` : ''}
              </div>
              <div class="fb-meta">
                <button type="button" class="fb-action-btn ${c.liked ? 'liked' : ''}" data-action="like" data-comment-id="${c.id}">
                  ${c.liked ? 'Curtiu' : 'Curtir'}
                </button>
                <button type="button" class="fb-action-btn" data-action="toggle-reply" data-comment-id="${c.id}">
                  Responder
                </button>
                <span>${escapeHtml(c.time)}</span>
              </div>
              <form class="fb-reply-form" data-reply-form="${c.id}">
                <input type="text" placeholder="Escreva uma resposta..." aria-label="Escreva uma resposta" required />
                <button type="submit" class="fb-submit-btn">Enviar</button>
              </form>
              ${repliesHtml ? `<div class="fb-replies">${repliesHtml}</div>` : ''}
            </div>
          </article>
        `;
      })
      .join('');

    if (loadMoreBtn) {
      const hasHidden = listEl.querySelectorAll('.hidden-extra').length > 0;
      loadMoreBtn.style.display = hasHidden ? 'block' : 'none';
    }
  }

  // Event delegation for likes, reply toggle, and reply submission
  listEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const cid = btn.getAttribute('data-comment-id');
    const comment = comments.find((c) => c.id === cid);
    if (!comment) return;

    if (action === 'like') {
      comment.liked = !comment.liked;
      comment.likes += comment.liked ? 1 : -1;
      saveComments();
      render();
    } else if (action === 'like-reply') {
      const rid = btn.getAttribute('data-reply-id');
      const reply = (comment.replies || []).find((r) => r.id === rid);
      if (reply) {
        reply.liked = !reply.liked;
        reply.likes += reply.liked ? 1 : -1;
        saveComments();
        render();
      }
    } else if (action === 'toggle-reply') {
      const replyForm = listEl.querySelector(`[data-reply-form="${cid}"]`);
      if (replyForm) {
        replyForm.classList.toggle('open');
        const input = replyForm.querySelector('input');
        if (replyForm.classList.contains('open') && input) input.focus();
      }
    }
  });

  listEl.addEventListener('submit', (e) => {
    const replyForm = e.target.closest('[data-reply-form]');
    if (!replyForm) return;
    e.preventDefault();
    const cid = replyForm.getAttribute('data-reply-form');
    const input = replyForm.querySelector('input');
    const text = input ? input.value.trim() : '';
    if (!text) return;

    const comment = comments.find((c) => c.id === cid);
    if (!comment) return;

    const userName = (nameInput && nameInput.value.trim()) || 'Você';
    comment.replies = comment.replies || [];
    comment.replies.push({
      id: 'r_' + Date.now(),
      name: userName,
      initials: getInitials(userName),
      color: '#643d91',
      text,
      time: 'Agora mesmo',
      likes: 1,
      liked: true,
    });
    saveComments();
    render();
  });

  if (formEl) {
    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (nameInput.value || '').trim() || 'Visitante';
      const text = (textInput.value || '').trim();
      if (!text) return;

      comments.unshift({
        id: 'c_' + Date.now(),
        name,
        initials: getInitials(name),
        color: '#643d91',
        badge: 'Novo comentário',
        text,
        time: 'Agora mesmo',
        timestamp: Date.now(),
        likes: 1,
        liked: true,
        extra: false,
        replies: [],
      });

      textInput.value = '';
      saveComments();
      render();
    });
  }

  if (sortEl) {
    sortEl.addEventListener('change', render);
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      showingAll = true;
      render();
    });
  }

  render();
}

/* ---------------------------------------------------------
   5. POP-UP DE VENDAS NA LATERAL ESQUERDA (A CADA 40s)
   --------------------------------------------------------- */
const RECENT_BUYERS = [
  { name: 'Juliana M.', plan: 'Plano Completo + 4 Bônus', city: 'Campinas', state: 'SP', ago: 'agora mesmo' },
  { name: 'Beatriz S.', plan: 'Plano Completo + 4 Bônus', city: 'Belo Horizonte', state: 'MG', ago: 'há 1 minuto' },
  { name: 'Carla R.', plan: 'Plano Completo + 4 Bônus', city: 'Curitiba', state: 'PR', ago: 'agora mesmo' },
  { name: 'Rafael T.', plan: 'Plano Essencial · 36 Mapas', city: 'Porto Alegre', state: 'RS', ago: 'há 2 minutos' },
  { name: 'Amanda L.', plan: 'Plano Completo + 4 Bônus', city: 'Recife', state: 'PE', ago: 'agora mesmo' },
  { name: 'Vanessa P.', plan: 'Plano Completo + 4 Bônus', city: 'Salvador', state: 'BA', ago: 'há 1 minuto' },
  { name: 'Tatiane F.', plan: 'Plano Completo + 4 Bônus', city: 'Goiânia', state: 'GO', ago: 'agora mesmo' },
  { name: 'Larissa C.', plan: 'Plano Completo + 4 Bônus', city: 'Florianópolis', state: 'SC', ago: 'há 2 minutos' },
  { name: 'Priscila A.', plan: 'Plano Essencial · 36 Mapas', city: 'Niterói', state: 'RJ', ago: 'há 1 minuto' },
  { name: 'Gabriela N.', plan: 'Plano Completo + 4 Bônus', city: 'Fortaleza', state: 'CE', ago: 'agora mesmo' },
  { name: 'Simone D.', plan: 'Plano Completo + 4 Bônus', city: 'Ribeirão Preto', state: 'SP', ago: 'há 1 minuto' },
  { name: 'Helena V.', plan: 'Plano Completo + 4 Bônus', city: 'Brasília', state: 'DF', ago: 'agora mesmo' },
];

function initSalesPopup() {
  const popup = document.getElementById('sales-popup');
  const nameEl = document.getElementById('sp-name');
  const planEl = document.getElementById('sp-plan');
  const locEl = document.getElementById('sp-location');
  const closeBtn = document.getElementById('sp-close');

  if (!popup || !nameEl || !planEl || !locEl) return;

  let index = Math.floor(Math.random() * RECENT_BUYERS.length);
  let hideTimeout = null;
  let dismissedByUser = false;

  function showNextSale() {
    if (dismissedByUser) return;
    const buyer = RECENT_BUYERS[index % RECENT_BUYERS.length];
    index += 1;

    nameEl.textContent = buyer.name;
    planEl.textContent = buyer.plan;
    locEl.textContent = `${buyer.city} - ${buyer.state} · ${buyer.ago}`;

    popup.classList.add('visible');

    clearTimeout(hideTimeout);
    hideTimeout = setTimeout(() => {
      popup.classList.remove('visible');
    }, 7000);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      popup.classList.remove('visible');
      clearTimeout(hideTimeout);
    });
  }

  // Primeira aparição rápida (6s) para gerar prova social imediata,
  // seguida por disparos fixos de 40s em 40s (40000ms).
  setTimeout(() => {
    showNextSale();
    setInterval(showNextSale, 40000);
  }, 6000);
}
