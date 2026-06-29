// === Configuration globale WindTech ===
const WHATSAPP_NUMBER = "237671027866";

function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// === Initialisation des icônes Lucide ===
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  // Menu mobile
  const menuBtn = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const icon = menuBtn.querySelector('i');
      if (mobileMenu.classList.contains('open')) {
        icon.setAttribute('data-lucide', 'x');
      } else {
        icon.setAttribute('data-lucide', 'menu');
      }
      if (window.lucide) lucide.createIcons();
    });
  }

  // Lien actif selon la page courante
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // Mise à jour de tous les liens WhatsApp génériques (data-wa)
  document.querySelectorAll('[data-wa-message]').forEach(el => {
    const msg = el.getAttribute('data-wa-message');
    el.setAttribute('href', waLink(msg));
  });

  // Bouton retour en haut
  const scrollBtn = document.getElementById('scroll-top');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollBtn.classList.remove('opacity-0', 'pointer-events-none');
      } else {
        scrollBtn.classList.add('opacity-0', 'pointer-events-none');
      }
    });
    scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Année dynamique dans le footer
  document.querySelectorAll('.current-year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Animation au scroll (fade-in)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});

// === Données du catalogue (utilisées par catalogue.html et index.html) ===
const PRODUCTS = [
  {
    id: 'windstock',
    name: 'WindStock',
    tag: 'PME',
    icon: 'package-search',
    title: 'Gestion de Stock Intelligente',
    desc: "Gestion de stock simplifiée sur mobile avec alertes de rupture automatiques par SMS ou WhatsApp pour les boutiques et quincailleries.",
    color: 'blue'
  },
  {
    id: 'windpay',
    name: 'WindPay',
    tag: 'PME',
    icon: 'wallet',
    title: 'Caisse & Crédits Clients',
    desc: "Suivi des ventes journalières, gestion de la caisse et historique numérique des crédits clients pour remplacer les carnets en papier.",
    color: 'blue'
  },
  {
    id: 'windresto',
    name: 'WindResto',
    tag: 'PME',
    icon: 'utensils',
    title: 'Commande par QR Code',
    desc: "Système moderne de prise de commande par QR Code directement sur table et gestion centralisée des fiches de cuisine pour restaurants.",
    color: 'blue'
  },
  {
    id: 'windimmo',
    name: 'WindImmo',
    tag: 'PME',
    icon: 'building-2',
    title: 'Gestion Locative Simplifiée',
    desc: "Plateforme de suivi des encaissements de loyers, relances automatiques des locataires par SMS et gestion technique des pannes pour bailleurs.",
    color: 'blue'
  },
  {
    id: 'windappoint',
    name: 'WindAppoint',
    tag: 'PME',
    icon: 'calendar-check',
    title: 'Réservation de Créneaux',
    desc: "Système de réservation de créneaux en ligne et rappels automatiques pour instituts de beauté, salons de coiffure et cabinets médicaux.",
    color: 'blue'
  },
  {
    id: 'windlog',
    name: 'WindLog',
    tag: 'PME',
    icon: 'truck',
    title: 'Suivi de Flotte & Livraisons',
    desc: "Mini-logiciel de gestion de flotte, attribution des courses et suivi en temps réel des colis pour les agences de livraison locales.",
    color: 'blue'
  },
  {
    id: 'windmarket',
    name: 'WindMarket',
    tag: 'Grand Public',
    icon: 'store',
    title: 'Mini-Boutique WhatsApp',
    desc: "Déploiement instantané de mini-boutiques en ligne connectées à WhatsApp pour permettre aux e-commerçants de lister leurs produits.",
    color: 'purple'
  },
  {
    id: 'windcourse',
    name: 'WindCourse',
    tag: 'Grand Public',
    icon: 'shopping-basket',
    title: 'Achats Groupés de Vivres',
    desc: "Application de groupement d'achats permettant aux ménages de s'associer pour commander leurs vivres directement au marché à prix de gros.",
    color: 'purple'
  },
  {
    id: 'windedu',
    name: 'WindEdu',
    tag: 'Grand Public',
    icon: 'graduation-cap',
    title: 'Liaison Parents-Enseignants',
    desc: "Espace numérique de liaison parents-enseignants pour le suivi en temps réel des notes, des absences et des devoirs des élèves.",
    color: 'purple'
  },
  {
    id: 'windfreelance',
    name: 'WindFreelance',
    tag: 'Grand Public',
    icon: 'file-text',
    title: 'Devis & Factures Pro',
    desc: "Générateur de devis et de factures professionnels conformes aux normes fiscales locales pour prestataires indépendants.",
    color: 'purple'
  }
];

// Génère le HTML d'une carte produit
function productCard(p) {
  const badgeClass = p.tag === 'PME' ? 'badge-pme' : 'badge-public';
  const accent = p.color === 'blue' ? 'text-blue-400 bg-blue-500/10' : 'text-purple-400 bg-purple-500/10';
  const message = `Bonjour WindTech, je souhaite discuter du concept ${p.name} pour mon activité.`;
  return `
  <div class="reveal card-hover bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl p-6 flex flex-col h-full">
    <div class="flex items-start justify-between mb-4">
      <div class="w-12 h-12 rounded-xl ${accent} flex items-center justify-center">
        <i data-lucide="${p.icon}" class="w-6 h-6"></i>
      </div>
      <span class="text-xs font-semibold px-3 py-1 rounded-full ${badgeClass}">${p.tag}</span>
    </div>
    <h3 class="text-xl font-bold text-white mb-1">${p.name}</h3>
    <p class="text-sm text-blue-400/80 font-medium mb-3">${p.title}</p>
    <p class="text-zinc-400 text-sm leading-relaxed flex-grow mb-6">${p.desc}</p>
    <a href="${waLink(message)}" target="_blank" rel="noopener"
       class="btn-whatsapp text-white text-sm font-semibold rounded-xl px-4 py-3 flex items-center justify-center gap-2">
      <i data-lucide="message-circle" class="w-4 h-4"></i>
      Discuter de ce concept
    </a>
  </div>`;
}
