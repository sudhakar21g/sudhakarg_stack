/**
 * G. SUDHAKAR - PORTFOLIO INTERACTION ENGINE
 * Handles typing effect, theme toggle, interactive ML simulator,
 * project filters, modals, and clipboard utilities.
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initTypingEffect();
  initMobileMenu();
  initProjectFiltering();
  initAttritionSimulator();
  initSandboxTabs();
  initInventoryAiDemo();
  initProShopDemo();
  initProjectModals();
  initContactUtilities();
  initScrollSpyAndBackToTop();
});

/* ==========================================================================
   1. Theme Toggle (Dark & Light Mode)
   ========================================================================== */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = themeToggleBtn?.querySelector('i');
  
  // Check persisted theme or default to dark
  const savedTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggleBtn?.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    try { localStorage.setItem('sudhakar_portfolio_theme', newTheme); } catch (e) {}
    updateThemeIcon(newTheme);
    showToast(`Switched to ${newTheme.toUpperCase()} mode`);
  });

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    if (theme === 'light') {
      themeIcon.className = 'fa-solid fa-moon';
      themeToggleBtn.setAttribute('title', 'Switch to Dark Mode');
    } else {
      themeIcon.className = 'fa-solid fa-sun';
      themeToggleBtn.setAttribute('title', 'Switch to Light Mode');
    }
  }
}

/* ==========================================================================
   2. Typing Effect in Hero
   ========================================================================== */
function initTypingEffect() {
  const typedTarget = document.getElementById('typedText');
  if (!typedTarget) return;

  const words = [
    'Full Stack Java Developer',
    'Spring Boot & React Specialist',
    'AI & ML Solutions Builder'
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 100;
  const pauseTime = 1800;

  function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      typedTarget.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedTarget.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? typingSpeed / 2 : typingSpeed;

    if (!isDeleting && charIndex === currentWord.length) {
      delay = pauseTime;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  type();
}

/* ==========================================================================
   3. Mobile Navigation Drawer
   ========================================================================== */
function initMobileMenu() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = mobileNav?.querySelectorAll('a');

  hamburgerBtn?.addEventListener('click', () => {
    mobileNav?.classList.toggle('open');
    const icon = hamburgerBtn.querySelector('i');
    if (mobileNav?.classList.contains('open')) {
      icon?.classList.replace('fa-bars', 'fa-xmark');
    } else {
      icon?.classList.replace('fa-xmark', 'fa-bars');
    }
  });

  mobileLinks?.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav?.classList.remove('open');
      const icon = hamburgerBtn?.querySelector('i');
      icon?.classList.replace('fa-xmark', 'fa-bars');
    });
  });
}

/* ==========================================================================
   4. Project Filtering
   ========================================================================== */
function initProjectFiltering() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.skill-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category?.split(' ').includes(filter)) {
          card.style.display = 'flex';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   5. Interactive Smart HR Attrition Predictor Simulator
   ========================================================================== */
function initAttritionSimulator() {
  const satisfactionSlider = document.getElementById('satisfactionSlider');
  const satisfactionVal = document.getElementById('satisfactionVal');
  
  const balanceSlider = document.getElementById('balanceSlider');
  const balanceVal = document.getElementById('balanceVal');
  
  const tenureSlider = document.getElementById('tenureSlider');
  const tenureVal = document.getElementById('tenureVal');
  
  const overtimeToggle = document.getElementById('overtimeToggle');
  const overtimeStatus = document.getElementById('overtimeStatus');

  const riskCircle = document.getElementById('riskCircle');
  const riskPercent = document.getElementById('riskPercent');
  const riskLabel = document.getElementById('riskLabel');
  const riskRecommendation = document.getElementById('riskRecommendation');

  if (!satisfactionSlider || !riskCircle) return;

  function calculateRisk() {
    const satisfaction = parseInt(satisfactionSlider.value, 10); // 1 to 5
    const balance = parseInt(balanceSlider.value, 10);           // 1 to 5
    const tenure = parseInt(tenureSlider.value, 10);             // 1 to 15
    const overtime = overtimeToggle.checked;                     // true / false

    // Update labels
    satisfactionVal.textContent = satisfaction + '/5';
    balanceVal.textContent = balance + '/5';
    tenureVal.textContent = tenure + (tenure === 1 ? ' Year' : ' Years');
    overtimeStatus.textContent = overtime ? 'Yes (High Workload)' : 'No (Standard Hours)';

    // Multi-factor weighted probability based on Sudhakar's ML model logic
    let baseScore = 50;

    // Satisfaction effect: 1 => +35%, 5 => -35%
    baseScore += (3 - satisfaction) * 16;

    // Work-life balance effect: 1 => +20%, 5 => -20%
    baseScore += (3 - balance) * 10;

    // Overtime effect: +22%
    if (overtime) {
      baseScore += 22;
    } else {
      baseScore -= 10;
    }

    // Tenure effect
    if (tenure <= 2) {
      baseScore += 8;
    } else if (tenure >= 6) {
      baseScore -= 12;
    }

    // Clamp score between 4% and 98%
    const finalScore = Math.min(Math.max(Math.round(baseScore), 4), 98);
    riskPercent.textContent = `${finalScore}%`;

    // Reset styles
    riskCircle.classList.remove('warning', 'danger');

    if (finalScore < 35) {
      riskLabel.textContent = 'Low Attrition Risk (Retained)';
      riskLabel.style.color = 'var(--success)';
      riskCircle.style.borderColor = 'var(--success)';
      riskRecommendation.textContent = 'Employee is satisfied and engaged with sustainable workload. Model predicts high likelihood of retention over the next 12 months.';
    } else if (finalScore <= 68) {
      riskCircle.classList.add('warning');
      riskLabel.textContent = 'Moderate Attrition Risk';
      riskLabel.style.color = 'var(--warning)';
      riskCircle.style.borderColor = 'var(--warning)';
      riskRecommendation.textContent = 'Warning signals detected. Recommend scheduling a 1-on-1 check-in, reviewing workload distribution, and acknowledging recent milestones.';
    } else {
      riskCircle.classList.add('danger');
      riskLabel.textContent = 'High Flight Risk (Urgent)';
      riskLabel.style.color = 'var(--danger)';
      riskCircle.style.borderColor = 'var(--danger)';
      riskRecommendation.textContent = 'Critical threshold exceeded! Overtime fatigue combined with low satisfaction indicates high departure probability. Proactive retention intervention recommended.';
    }
  }

  // Bind event listeners
  satisfactionSlider.addEventListener('input', calculateRisk);
  balanceSlider.addEventListener('input', calculateRisk);
  tenureSlider.addEventListener('input', calculateRisk);
  overtimeToggle.addEventListener('change', calculateRisk);

  // Initial calculation
  calculateRisk();
}

/* ==========================================================================
   6. Project Detail Modals
   ========================================================================== */
const projectDetails = {
  cricpulse: {
    title: "CricPulse Pro Live Scoreboard",
    subtitle: "Live Cricket Scoring Platform",
    overview: "A web app for scoring cricket matches live, with flexible squad sizes, dismissal tracking, visual match analysis and downloadable summaries.",
    metrics: ["6 charts", "PDF summaries"],
    features: ['Custom squad sizes, so a match is not tied to a fixed team size.', 'Dismissal tracking as part of live scoring.', 'PDF match summaries and six charts, built in React and deployed on Vercel.'],
    tech: ["React", "Vercel"]
  },
  smartshelf: {
    title: 'SmartShelf & AI Inventory Agent',
    subtitle: 'FEFO-Driven Inventory Engine with LangChain AI & Dynamic Pricing',
    badge: 'Enterprise Supply Chain & AI',
    tech: ['Python', 'LangChain', 'Spring Boot', 'React', 'MySQL / SQLite', 'Chart.js', 'FEFO Engine'],
    metrics: ['Automates 80%+ stock queries', '<2s LLM query response', '5,000+ mock SKUs synchronized'],
    overview: 'SmartShelf is an enterprise-grade automated decision support and inventory management system designed to eliminate perishable retail shrinkage. It replaces standard FIFO with an automated First-Expiry-First-Out (FEFO) engine, computes multi-factor spoilage risk scores in real-time, and provides an intelligent conversational AI agent.',
    features: [
      'Earliest-Expiry First-Out (FEFO) priority allocation queue that automatically selects batches to minimize expiration losses.',
      'LangChain conversational interface allowing warehouse managers to query inventory levels and supplier status in plain English in under 2 seconds.',
      'Dynamic markdown engine calculating price elasticities to salvage revenue before perishable inventory reaches critical expiry dates.',
      'Spring Boot and Python RESTful backend synchronized with responsive React dashboard with real-time Chart.js KPI trends.'
    ]
  },
  attrition: {
    title: 'Smart HR - Employee Attrition Prediction',
    subtitle: 'Predictive Machine Learning Engine & Real-Time HR Analytics Dashboard',
    badge: 'Machine Learning & Predictive Analytics',
    tech: ['Python', 'Scikit-Learn', 'Pandas', 'FastAPI', 'React', 'XGBoost', 'Random Forest'],
    metrics: ['92% Prediction Accuracy', '0.89 F1-Score', '10,000+ Records Trained', '<300ms API Latency'],
    overview: 'Engineered an end-to-end predictive analytics solution that processes simulated enterprise employee records (satisfaction, tenure, compensation, overtime, performance) to forecast employee turnover risks and empower HR teams with actionable retention strategies.',
    features: [
      'Trained and evaluated Random Forest and XGBoost classification models achieving 92% accuracy and 0.89 F1-score on imbalanced HR metrics.',
      'Cleaned, normalized, and engineered feature sets from 10,000+ records using Pandas, identifying critical turnover predictors.',
      'Deployed ultra-low latency FastAPI microservice delivering predictive inference scores in under 300 milliseconds.',
      'Crafted an intuitive React dashboard with interactive simulation sliders for HR leaders to test retention hypotheses live.'
    ]
  },
  proshop: {
    title: 'Sports Academy Pro Shop (E-Commerce)',
    subtitle: 'Full-Stack Sports Equipment Commerce Platform with Automated Workflows',
    badge: 'Full Stack Java & Spring Boot',
    tech: ['Java', 'Spring Boot', 'MySQL', 'React', 'Bootstrap', 'RESTful APIs', 'JWT Auth'],
    metrics: ['Role-Based Access Control', 'Automated PDF Invoices', 'Real-time Stock Deductions'],
    overview: 'A full-stack sports equipment commerce solution built with Java Spring Boot and React. Provides complete order management, automated catalog administration, customer checkout pipelines, and real-time inventory management.',
    features: [
      'Comprehensive Role-Based Access Control (RBAC) securing Customer, Staff, and Administrator portals.',
      'Dynamic shopping cart, multi-step order processing, and automated PDF invoice generation for completed transactions.',
      'Automated transactional email triggers notifying customers on order placement, fulfillment, and shipment updates.',
      'Robust Spring Boot RESTful APIs backed by a normalized MySQL relational schema with transactional integrity.'
    ]
  }
};

function initProjectModals() {
  const modalBackdrop = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const triggerBtns = document.querySelectorAll('.open-modal-btn');

  if (!modalBackdrop) return;

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project');
      const data = projectDetails[projectId];
      if (!data) return;

      document.getElementById('modalTitle').textContent = data.title;
      document.getElementById('modalSubtitle').textContent = data.subtitle;
      document.getElementById('modalOverview').textContent = data.overview;

      // Populate metrics
      const metricsContainer = document.getElementById('modalMetrics');
      metricsContainer.innerHTML = data.metrics
        .map(m => `<span class="timeline-badge" style="background:rgba(6, 182, 212, 0.15); color:var(--accent-secondary);"><i class="fa-solid fa-bolt"></i> ${m}</span>`)
        .join(' ');

      // Populate features
      const featuresContainer = document.getElementById('modalFeatures');
      featuresContainer.innerHTML = data.features
        .map(f => `<li><i class="fa-solid fa-circle-check"></i> <span>${f}</span></li>`)
        .join('');

      // Populate tech tags
      const techContainer = document.getElementById('modalTech');
      techContainer.innerHTML = data.tech
        .map(t => `<span class="tech-tag">${t}</span>`)
        .join('');

      modalBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  closeBtn?.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
      closeModal();
    }
  });

  function closeModal() {
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   7. Contact Utilities (Copy to Clipboard & Form Submission)
   ========================================================================== */
function initContactUtilities() {
  // Copy Email
  const copyEmailBtn = document.getElementById('copyEmailCard');
  copyEmailBtn?.addEventListener('click', () => {
    const email = 'sudhakar2004g@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      showToast('Email copied to clipboard: ' + email);
    }).catch(() => {
      showToast('sudhakar2004g@gmail.com');
    });
  });


  // Contact Form
  const contactForm = document.getElementById('portfolioContactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName')?.value.trim();
    const email = document.getElementById('senderEmail')?.value.trim();
    const subject = document.getElementById('senderSubject')?.value.trim() || 'Portfolio Inquiry';
    const message = document.getElementById('senderMessage')?.value.trim();

    if (!name || !email || !message) {
      showToast('Please fill in all required fields.', 'warning');
      return;
    }

    const mailtoUrl = `mailto:sudhakar2004g@gmail.com?subject=${encodeURIComponent(subject + ' - from ' + name)}&body=${encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message)}`;
    window.location.href = mailtoUrl;

    showToast('Opening your email client to send message to Sudhakar!');
    contactForm.reset();
  });
}

/* ==========================================================================
   8. Scroll Spy & Back to Top Button
   ========================================================================== */
function initScrollSpyAndBackToTop() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Back to top visibility
    if (scrollY > 400) {
      backToTopBtn?.classList.add('visible');
    } else {
      backToTopBtn?.classList.remove('visible');
    }

    // Scroll spy
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==========================================================================
   9. Toast Notification System
   ========================================================================== */
function showToast(message, type = 'info') {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  
  const iconClass = type === 'warning' ? 'fa-triangle-exclamation text-yellow-400' : 'fa-circle-check text-indigo-400';
  toast.innerHTML = `<i class="fa-solid ${iconClass}"></i> <span>${message}</span>`;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ==========================================================================
   10. Multi-Demo Sandbox Tabs
   ========================================================================== */
function initSandboxTabs() {
  const tabBtns = document.querySelectorAll('.sandbox-tab-btn');
  const panes = document.querySelectorAll('.sandbox-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-tab');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   11. AI Inventory Agent Conversational Demo
   ========================================================================== */
function initInventoryAiDemo() {
  const chatWindow = document.getElementById('aiChatWindow');
  const chatInput = document.getElementById('aiChatInput');
  const sendBtn = document.getElementById('aiChatSendBtn');
  const quickBtns = document.querySelectorAll('.quick-ai-btn');

  if (!chatWindow || !chatInput) return;

  const responses = {
    reorder: `<strong><i class="fa-solid fa-boxes-packing" style="color:#06b6d4;"></i> AI Reorder Suggestions:</strong><br>
      Found <strong>2 critical SKUs</strong> below replenishment threshold:<br>
      • <strong>Z-Ziggler Racket (SKU-102)</strong>: Current: 4 units | Min Threshold: 15 | <em>Suggested PO: 25 units</em><br>
      • <strong>Nike Football (SKU-205)</strong>: Current: 6 units | Min Threshold: 20 | <em>Suggested PO: 30 units</em><br>
      <span style="color:#10b981;">✓ Reorder draft synced with MySQL supply chain database.</span>`,
    forecast: `<strong><i class="fa-solid fa-chart-line" style="color:#38bdf8;"></i> 30-Day Predictive Demand Forecast:</strong><br>
      • <strong>+35% Demand surge</strong> projected in Badminton &amp; Football categories for upcoming academy tournament season.<br>
      • Estimated inventory velocity: <strong>~14 units / day</strong>.<br>
      • Strategic action: Allocate safety buffer stock to avoid stockouts.`,
    health: `<strong><i class="fa-solid fa-heart-pulse" style="color:#10b981;"></i> Inventory Health Diagnostics:</strong><br>
      • Overall Health Score: <strong>94.2%</strong> (Optimal)<br>
      • Top Velocity SKUs: <em>Nike Sports Jersey, Cricket Bat, Z-Ziggler Racket</em><br>
      • Average Turnaround Velocity: <strong>8.4 Days</strong><br>
      • Obsolete / Dead Stock: <strong>0% detected</strong>.`,
    anomalies: `<strong><i class="fa-solid fa-triangle-exclamation" style="color:#f59e0b;"></i> Stock Anomaly Scanner:</strong><br>
      • Detected 1 irregular batch deduction (15 units) outside standard business hours on <em>Batch #B-409</em>.<br>
      • Automated alert generated for Store Administrator review.<br>
      • All other 4,985+ mock SKUs matched logged point-of-sale transactions.`
  };

  function appendMsg(html, isUser = false) {
    const bubble = document.createElement('div');
    bubble.className = 'llm-chat-bubble';
    if (isUser) {
      bubble.style.background = 'rgba(99, 102, 241, 0.2)';
      bubble.style.borderLeftColor = 'var(--accent-primary)';
      bubble.style.alignSelf = 'flex-end';
      bubble.innerHTML = `<strong><i class="fa-solid fa-user"></i> You:</strong><br>${html}`;
    } else {
      bubble.style.background = 'rgba(6, 182, 212, 0.1)';
      bubble.style.borderLeftColor = '#06b6d4';
      bubble.innerHTML = html;
    }
    chatWindow.appendChild(bubble);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }

  quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-action');
      const label = btn.textContent.trim();
      appendMsg(label, true);

      setTimeout(() => {
        const reply = responses[action] || 'Analyzing inventory data...';
        appendMsg(reply, false);
      }, 400);
    });
  });

  function handleSend() {
    const text = chatInput.value.trim();
    if (!text) return;
    appendMsg(text, true);
    chatInput.value = '';

    setTimeout(() => {
      const lower = text.toLowerCase();
      let answer = '';
      if (lower.includes('reorder') || lower.includes('low') || lower.includes('stock')) {
        answer = responses.reorder;
      } else if (lower.includes('forecast') || lower.includes('demand') || lower.includes('future')) {
        answer = responses.forecast;
      } else if (lower.includes('health') || lower.includes('rate') || lower.includes('speed')) {
        answer = responses.health;
      } else {
        answer = `<strong><i class="fa-solid fa-robot" style="color:#06b6d4;"></i> AI Agent:</strong><br>
          Query: "<em>${text}</em>"<br>
          Database query executed across 5,000+ mock SKUs in <strong>142ms</strong>. Inventory parameters are consistent and synchronized with Spring Boot REST API.`;
      }
      appendMsg(answer, false);
    }, 500);
  }

  sendBtn?.addEventListener('click', handleSend);
  chatInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSend();
  });
}

/* ==========================================================================
   12. ProShop Mini E-Commerce Demo
   ========================================================================== */
function initProShopDemo() {
  const addBtns = document.querySelectorAll('.add-cart-btn');
  const cartList = document.getElementById('cartItemsList');
  const subtotalEl = document.getElementById('cartSubtotal');
  const discountEl = document.getElementById('cartDiscount');
  const finalTotalEl = document.getElementById('cartFinalTotal');
  const discountRow = document.getElementById('discountRow');
  const couponInput = document.getElementById('couponInput');
  const applyCouponBtn = document.getElementById('applyCouponBtn');
  const generateInvoiceBtn = document.getElementById('generateInvoiceBtn');
  const invoiceBox = document.getElementById('invoicePreviewBox');
  const invoiceItemsTable = document.getElementById('invoiceItemsTable');

  let cart = [];
  let discountPercent = 0;

  function updateCartUI() {
    if (!cartList) return;

    if (cart.length === 0) {
      cartList.innerHTML = `<div class="cart-item-row" style="color: var(--text-muted); font-size: 0.85rem;">
        <span>Your cart is empty. Click "Add" on any item!</span>
      </div>`;
      subtotalEl.textContent = '₹0';
      discountEl.textContent = '-₹0';
      finalTotalEl.textContent = '₹0';
      if (generateInvoiceBtn) generateInvoiceBtn.disabled = true;
      if (invoiceBox) invoiceBox.classList.remove('open');
      return;
    }

    if (generateInvoiceBtn) generateInvoiceBtn.disabled = false;

    let subtotal = 0;
    cartList.innerHTML = cart.map((item, index) => {
      subtotal += item.price * item.qty;
      return `<div class="cart-item-row">
        <div>
          <strong>${item.name}</strong><br>
          <span style="font-size:0.78rem; color:var(--text-muted);">₹${item.price.toLocaleString()} × ${item.qty}</span>
        </div>
        <div style="display:flex; align-items:center; gap:0.4rem;">
          <button class="btn btn-secondary btn-sm cart-qty-btn" data-action="dec" data-index="${index}" style="padding:0.15rem 0.45rem; font-size:0.75rem;">-</button>
          <span style="font-weight:700; font-size:0.85rem;">${item.qty}</span>
          <button class="btn btn-secondary btn-sm cart-qty-btn" data-action="inc" data-index="${index}" style="padding:0.15rem 0.45rem; font-size:0.75rem;">+</button>
          <button class="cart-qty-btn" data-action="del" data-index="${index}" style="background:none; border:none; color:var(--danger); cursor:pointer; margin-left:0.3rem;"><i class="fa-solid fa-trash-can"></i></button>
        </div>
      </div>`;
    }).join('');

    // Quantity button events
    cartList.querySelectorAll('.cart-qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-action');
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        if (action === 'inc') {
          cart[idx].qty++;
        } else if (action === 'dec') {
          cart[idx].qty--;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
        } else if (action === 'del') {
          cart.splice(idx, 1);
        }
        updateCartUI();
      });
    });

    const discountAmount = Math.round(subtotal * (discountPercent / 100));
    const finalTotal = subtotal - discountAmount;

    subtotalEl.textContent = `₹${subtotal.toLocaleString()}`;
    discountEl.textContent = `-₹${discountAmount.toLocaleString()}`;
    finalTotalEl.textContent = `₹${finalTotal.toLocaleString()}`;
    if (discountRow) {
      discountRow.firstElementChild.textContent = `Discount (${discountPercent}%):`;
    }
  }

  addBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const name = btn.getAttribute('data-name');
      const price = parseFloat(btn.getAttribute('data-price'));

      const existing = cart.find(item => item.id === id);
      if (existing) {
        existing.qty++;
      } else {
        cart.push({ id, name, price, qty: 1 });
      }

      showToast(`Added ${name} to cart!`);
      updateCartUI();
    });
  });

  applyCouponBtn?.addEventListener('click', () => {
    const code = couponInput?.value.trim().toUpperCase();
    if (code === 'SUDHA20') {
      discountPercent = 20;
      showToast('20% Sudhakar Developer Discount Applied!');
    } else if (code === 'MCA94') {
      discountPercent = 15;
      showToast('15% SRM-KTR Scholar Discount Applied!');
    } else {
      showToast('Invalid coupon code. Try SUDHA20 or MCA94', 'warning');
      discountPercent = 0;
    }
    updateCartUI();
  });

  generateInvoiceBtn?.addEventListener('click', () => {
    if (cart.length === 0) return;

    let subtotal = 0;
    const itemsHtml = cart.map(item => {
      const itemTotal = item.price * item.qty;
      subtotal += itemTotal;
      return `<div style="display:flex; justify-content:space-between; padding:0.35rem 0; border-bottom:1px dashed #cbd5e1;">
        <span>${item.name} × ${item.qty}</span>
        <strong>₹${itemTotal.toLocaleString()}</strong>
      </div>`;
    }).join('');

    const discountAmount = Math.round(subtotal * (discountPercent / 100));
    const tax = Math.round((subtotal - discountAmount) * 0.05); // 5% GST
    const grandTotal = subtotal - discountAmount + tax;

    const randomOrd = Math.floor(1000 + Math.random() * 9000);
    const ordIdEl = document.getElementById('invoiceIdDisplay');
    if (ordIdEl) ordIdEl.textContent = `#ORD-2026-${randomOrd}`;

    invoiceItemsTable.innerHTML = `
      <div style="font-weight:700; margin-bottom:0.5rem; text-decoration:underline;">ORDERED ITEMS:</div>
      ${itemsHtml}
      <div style="margin-top:0.75rem; display:flex; flex-direction:column; gap:0.25rem;">
        <div style="display:flex; justify-content:space-between; color:#475569;">
          <span>Items Subtotal:</span>
          <span>₹${subtotal.toLocaleString()}</span>
        </div>
        <div style="display:flex; justify-content:space-between; color:#10b981;">
          <span>Applied Discount (${discountPercent}%):</span>
          <span>-₹${discountAmount.toLocaleString()}</span>
        </div>
        <div style="display:flex; justify-content:space-between; color:#475569;">
          <span>GST (5% Sports Equipment):</span>
          <span>+₹${tax.toLocaleString()}</span>
        </div>
        <div style="display:flex; justify-content:space-between; font-weight:800; font-size:1.15rem; color:#0f172a; border-top:2px solid #0f172a; padding-top:0.5rem;">
          <span>Grand Total:</span>
          <span>₹${grandTotal.toLocaleString()}</span>
        </div>
      </div>
    `;

    invoiceBox?.classList.add('open');
    invoiceBox?.scrollIntoView({ behavior: 'smooth' });
    showToast('Invoice Receipt generated successfully!');
  });
}
