/* ==========================================================================
   APP.JS — PEI II PLANO DE INTEGRAÇÃO INTERDISCIPLINAR (2026.2)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initThemeToggle();
  initMatrixFilter();
  initDossierChecklist();
  initCopyText();
  initPresentationMode();
});

/* --------------------------------------------------------------------------
   1. TAB NAVIGATION CONTROLLER
   -------------------------------------------------------------------------- */
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const activeContent = document.getElementById(targetTab);
      if (activeContent) {
        activeContent.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   2. THEME TOGGLE (DARK/LIGHT GLASS)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById('toggleThemeBtn');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-glass');
    const isLight = document.body.classList.contains('light-glass');
    toggleBtn.innerHTML = isLight ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
  });
}

/* --------------------------------------------------------------------------
   3. MATRIX SEARCH & CATEGORY FILTER
   -------------------------------------------------------------------------- */
function initMatrixFilter() {
  const searchInput = document.getElementById('matrizSearch');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const matrixCards = document.querySelectorAll('.matrix-card');

  let currentCategory = 'all';
  let currentSearchQuery = '';

  function filterCards() {
    matrixCards.forEach(card => {
      const categories = card.getAttribute('data-category') || '';
      const text = card.textContent.toLowerCase();

      const matchesCategory = currentCategory === 'all' || categories.includes(currentCategory);
      const matchesSearch = text.includes(currentSearchQuery);

      if (matchesCategory && matchesSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      currentCategory = btn.getAttribute('data-filter');
      filterCards();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value.toLowerCase().trim();
      filterCards();
    });
  }
}

/* --------------------------------------------------------------------------
   4. DOSSIÊ INTERDISCIPLINAR CHECKLIST STATE
   -------------------------------------------------------------------------- */
const DOSSIER_ITEMS = [
  { id: 1, title: 'Ficha de Continuidade do PEI I', desc: 'Diagnóstico da situação atual, feedbacks e pendências do 5º período.' },
  { id: 2, title: 'Backlog e Cronograma Atualizado', desc: 'Gestão de tarefas, prazos e responsabilidades da equipe.' },
  { id: 3, title: 'Diagnóstico de Aplicabilidade de IA', desc: 'Estudo de viabilidade, protótipo inteligente ou parecer técnico.' },
  { id: 4, title: 'Descrição da Arquitetura e Tecnologias', desc: 'Diagramas de arquitetura, frameworks e fluxos do sistema.' },
  { id: 5, title: 'Evidências de Desenvolvimento Web ou Móvel', desc: 'Repositório de código, consumo de APIs e versão demonstrável (PDM II).' },
  { id: 6, title: 'Modelo de Dados (BD I e II)', desc: 'Diagrama ER, scripts SQL e integridade relacional/persistência.' },
  { id: 7, title: 'Plano e Casos de Teste (Qualidade)', desc: 'Roteiro de testes funcionais, integrados e critérios de aceitação.' },
  { id: 8, title: 'Relatório de Defeitos e Correções', desc: 'Registro de bugs encontrados e fluxo de homologação.' },
  { id: 9, title: 'Checklist de Segurança e Privacidade', desc: 'Mecanismos de autenticação, permissões e conformidade LGPD.' },
  { id: 10, title: 'Análise de Acessibilidade e Direitos Humanos', desc: 'Avaliação WCAG, inclusão e respeito ao usuário final.' },
  { id: 11, title: 'Matriz de Impactos Socioambientais', desc: 'Análise de benefício público, sustentabilidade digital e valor social.' },
  { id: 12, title: 'Instrumento e Evidências de Validação Externa', desc: 'Formulários, atas e declaração formal da instituição atendida.' },
  { id: 13, title: 'Relatório Final do PEI II', desc: 'Documento acadêmico completo consolidando todo o projeto.' },
  { id: 14, title: 'Abstract e Keywords em Inglês', desc: 'Resumo executivo técnico revisado para a disciplina de Inglês.' },
  { id: 15, title: 'Manual ou Guia de Utilização', desc: 'Instruções de instalação, configuração e uso para o cliente externo.' }
];

function initDossierChecklist() {
  const dossierGrid = document.getElementById('dossierGrid');
  const dossierPercent = document.getElementById('dossierPercent');
  const dossierProgressBar = document.getElementById('dossierProgressBar');

  if (!dossierGrid) return;

  // Load state from localStorage if available
  let checkedState = JSON.parse(localStorage.getItem('pei_dossier_checked')) || {};

  function renderGrid() {
    dossierGrid.innerHTML = '';
    let checkedCount = 0;

    DOSSIER_ITEMS.forEach(item => {
      const isChecked = !!checkedState[item.id];
      if (isChecked) checkedCount++;

      const itemCard = document.createElement('div');
      itemCard.className = `dossier-item ${isChecked ? 'checked' : ''}`;
      itemCard.innerHTML = `
        <div class="dossier-checkbox">
          ${isChecked ? '<i class="fa-solid fa-check"></i>' : ''}
        </div>
        <div class="dossier-text">
          <h4>${item.id}. ${item.title}</h4>
          <p>${item.desc}</p>
        </div>
      `;

      itemCard.addEventListener('click', () => {
        checkedState[item.id] = !checkedState[item.id];
        localStorage.setItem('pei_dossier_checked', JSON.stringify(checkedState));
        renderGrid();
      });

      dossierGrid.appendChild(itemCard);
    });

    const percent = Math.round((checkedCount / DOSSIER_ITEMS.length) * 100);
    if (dossierPercent) dossierPercent.textContent = `${percent}% (${checkedCount} / ${DOSSIER_ITEMS.length} Artefatos)`;
    if (dossierProgressBar) dossierProgressBar.style.width = `${percent}%`;
  }

  renderGrid();
}

/* --------------------------------------------------------------------------
   5. COPY TEXT UTILITY
   -------------------------------------------------------------------------- */
function initCopyText() {
  const copyBtn = document.getElementById('copyTextBtn');
  const textContentBox = document.getElementById('officialText');

  if (!copyBtn || !textContentBox) return;

  copyBtn.addEventListener('click', () => {
    const rawText = textContentBox.innerText;

    navigator.clipboard.writeText(rawText).then(() => {
      const originalText = copyBtn.innerHTML;
      copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copiado com Sucesso!';
      copyBtn.style.background = 'linear-gradient(135deg, #00f5a0, #00d2ff)';
      copyBtn.style.color = '#090b15';

      setTimeout(() => {
        copyBtn.innerHTML = originalText;
        copyBtn.style.background = '';
        copyBtn.style.color = '';
      }, 2500);
    }).catch(err => {
      console.error('Erro ao copiar texto: ', err);
    });
  });
}

/* --------------------------------------------------------------------------
   6. INTERACTIVE SLIDE PRESENTATION MODE
   -------------------------------------------------------------------------- */
function initPresentationMode() {
  const startBtn = document.getElementById('startPresentationBtn');
  const closeBtn = document.getElementById('closePresentationBtn');
  const modal = document.getElementById('presentationModal');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('prevSlideBtn');
  const nextBtn = document.getElementById('nextSlideBtn');
  const dotsContainer = document.getElementById('slideDots');

  if (!modal || slides.length === 0) return;

  let currentSlide = 0;
  const totalSlides = slides.length;

  // Create Slide Dots
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('div');
      dot.className = `dot ${i === 0 ? 'active' : ''}`;
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateSlides() {
    slides.forEach((slide, index) => {
      slide.classList.toggle('active', index === currentSlide);
    });

    const dots = dotsContainer ? dotsContainer.querySelectorAll('.dot') : [];
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentSlide);
    });

    if (prevBtn) prevBtn.disabled = currentSlide === 0;
    if (nextBtn) {
      if (currentSlide === totalSlides - 1) {
        nextBtn.innerHTML = 'Concluir <i class="fa-solid fa-check"></i>';
      } else {
        nextBtn.innerHTML = 'Próximo <i class="fa-solid fa-chevron-right"></i>';
      }
    }
  }

  function goToSlide(index) {
    currentSlide = index;
    updateSlides();
  }

  function nextSlide() {
    if (currentSlide < totalSlides - 1) {
      currentSlide++;
      updateSlides();
    } else {
      closePresentation();
    }
  }

  function prevSlide() {
    if (currentSlide > 0) {
      currentSlide--;
      updateSlides();
    }
  }

  function openPresentation() {
    modal.classList.add('active');
    currentSlide = 0;
    updateSlides();
  }

  function closePresentation() {
    modal.classList.remove('active');
  }

  if (startBtn) startBtn.addEventListener('click', openPresentation);
  if (closeBtn) closeBtn.addEventListener('click', closePresentation);
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);

  // Keyboard Shortcuts for Presentation
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;

    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    } else if (e.key === 'Escape') {
      closePresentation();
    }
  });
}
