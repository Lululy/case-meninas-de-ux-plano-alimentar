(() => {
  const sidebar = document.getElementById('sidebar');
  const collapseButton = document.getElementById('collapseBtn');
  const searchForm = document.getElementById('pageSearchForm');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const pages = [...document.querySelectorAll('.page')];
  const navItems = [...document.querySelectorAll('.nav-item')];

  const pageDetails = {
    desk: {
      title: 'Desk research',
      icon: '▤',
      terms: 'desk research descoberta pesquisa contexto alimentação dieta preço supermercado fontes evidências',
    },
    quanti: {
      title: 'Pesquisa quantitativa',
      icon: '▥',
      terms: 'pesquisa quantitativa formulários formulário google forms questionário pessoas nutricionistas substituições análise resultados',
    },
  };

  function normalize(value) {
    return value
      .trim()
      .toLocaleLowerCase('pt-BR')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function activatePage(key, { updateHash = true } = {}) {
    if (!pageDetails[key]) return;

    pages.forEach((page) => {
      page.classList.toggle('active', page.id === `page-${key}`);
    });

    navItems.forEach((item) => {
      if (item.dataset.page === key) {
        item.setAttribute('aria-current', 'page');
      } else {
        item.removeAttribute('aria-current');
      }
    });

    if (updateHash && location.hash !== `#${key}`) {
      location.hash = key;
    }

    searchResults.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navItems.forEach((item) => {
    item.addEventListener('click', () => activatePage(item.dataset.page));
  });

  window.addEventListener('hashchange', () => {
    const key = location.hash.slice(1);
    if (pageDetails[key]) activatePage(key, { updateHash: false });
  });

  const initialPage = location.hash.slice(1);
  if (pageDetails[initialPage]) {
    activatePage(initialPage, { updateHash: false });
  }

  function setSidebarCollapsed(isCollapsed) {
    sidebar.classList.toggle('collapsed', isCollapsed);
    collapseButton.setAttribute(
      'aria-label',
      isCollapsed ? 'Expandir navegação' : 'Recolher navegação',
    );
    collapseButton.setAttribute('aria-expanded', String(!isCollapsed));
    collapseButton.title = isCollapsed ? 'Expandir navegação' : 'Recolher navegação';
    localStorage.setItem('caseUxSidebarCollapsed', String(isCollapsed));
  }

  collapseButton.addEventListener('click', () => {
    setSidebarCollapsed(!sidebar.classList.contains('collapsed'));
  });

  if (localStorage.getItem('caseUxSidebarCollapsed') === 'true') {
    setSidebarCollapsed(true);
  }

  function renderSearchResults(query, navigateOnSingle = false) {
    const normalizedQuery = normalize(query);

    if (!normalizedQuery) {
      if (navigateOnSingle) {
        searchResults.innerHTML = '<div class="no-results">Digite o nome da página que deseja abrir.</div>';
        searchResults.classList.add('open');
      } else {
        searchResults.classList.remove('open');
      }
      return;
    }

    const matchingPages = pages
      .map((page) => {
        const key = page.id.replace('page-', '');
        const details = pageDetails[key];
        const title = normalize(details.title);
        const terms = normalize(details.terms);
        const body = normalize(page.innerText);
        const score = title.includes(normalizedQuery)
          ? 3
          : terms.includes(normalizedQuery)
            ? 2
            : body.includes(normalizedQuery)
              ? 1
              : 0;

        return { key, score };
      })
      .filter((result) => result.score > 0)
      .sort((first, second) => second.score - first.score);

    if (matchingPages.length) {
      searchResults.innerHTML = matchingPages
        .map(({ key }) => {
          const details = pageDetails[key];
          return `<button class="search-result" type="button" data-result="${key}"><strong>${details.icon} &nbsp;${details.title}</strong><span>Abrir esta etapa do case</span></button>`;
        })
        .join('');
    } else {
      searchResults.innerHTML = '<div class="no-results">Nenhuma página encontrada. Confira o termo ou tente outro nome.</div>';
    }

    searchResults.classList.add('open');
    searchResults.querySelectorAll('[data-result]').forEach((button) => {
      button.addEventListener('click', () => activatePage(button.dataset.result));
    });

    if (navigateOnSingle && matchingPages.length === 1) {
      activatePage(matchingPages[0].key);
    }
  }

  searchInput.addEventListener('input', () => {
    renderSearchResults(searchInput.value);
  });

  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    renderSearchResults(searchInput.value, true);
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.search-area')) {
      searchResults.classList.remove('open');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') searchResults.classList.remove('open');

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
  });
})();

