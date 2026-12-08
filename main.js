const API_BASE = 'https://swapi.dev/api';

const CATEGORIES = {
  people: {
    label: 'Персонажі',
    filterLabel: 'Стать',
    filterKey: 'gender',
    options: [
      { value: 'all', label: 'Усі' },
      { value: 'male', label: 'Чоловіча' },
      { value: 'female', label: 'Жіноча' },
      { value: 'n/a', label: 'Дроїди / Н/Д' },
    ],
  },
  planets: {
    label: 'Планети',
    filterLabel: 'Клімат',
    filterKey: 'climate',
    options: [
      { value: 'all', label: 'Усі типи' },
      { value: 'arid', label: 'Пустельний' },
      { value: 'temperate', label: 'Помірний' },
      { value: 'frozen', label: 'Крижаний' },
    ],
  },
  starships: {
    label: 'Кораблі',
    filterLabel: 'Гіпердвигун',
    filterKey: 'hyperdrive_rating',
    options: [
      { value: 'all', label: 'Усі' },
      { value: 'fast', label: 'Швидкий (≤ 1.0)' },
      { value: 'standard', label: 'Звичайний (> 1.0)' },
    ],
  },
  vehicles: {
    label: 'Транспорт',
    filterLabel: 'Фільтр',
    filterKey: null,
    options: [{ value: 'all', label: 'Усі моделі' }],
  },
  species: {
    label: 'Види',
    filterLabel: 'Класифікація',
    filterKey: 'classification',
    options: [
      { value: 'all', label: 'Усі види' },
      { value: 'mammal', label: 'Ссавці' },
      { value: 'reptilian', label: 'Рептилії' },
      { value: 'artificial', label: 'Штучні' },
    ],
  },
  films: {
    label: 'Фільми',
    filterLabel: 'Фільтр',
    filterKey: null,
    options: [{ value: 'all', label: 'Усі епізоди' }],
  },
};

const FALLBACK_DATA = {
  people: [
    {
      name: 'Luke Skywalker',
      height: '172',
      mass: '77',
      hair_color: 'blond',
      skin_color: 'fair',
      eye_color: 'blue',
      birth_year: '19BBY',
      gender: 'male',
      homeworld: 'Tatooine',
      films: ['A New Hope', 'The Empire Strikes Back', 'Return of the Jedi'],
    },
    {
      name: 'Leia Organa',
      height: '150',
      mass: '49',
      hair_color: 'brown',
      skin_color: 'light',
      eye_color: 'brown',
      birth_year: '19BBY',
      gender: 'female',
      homeworld: 'Alderaan',
      films: ['A New Hope', 'The Empire Strikes Back', 'Return of the Jedi'],
    },
    {
      name: 'Darth Vader',
      height: '202',
      mass: '136',
      hair_color: 'none',
      skin_color: 'white',
      eye_color: 'yellow',
      birth_year: '41.9BBY',
      gender: 'male',
      homeworld: 'Tatooine',
      films: ['A New Hope', 'The Empire Strikes Back', 'Return of the Jedi'],
    },
    {
      name: 'R2-D2',
      height: '96',
      mass: '32',
      hair_color: 'n/a',
      skin_color: 'white, blue',
      eye_color: 'red',
      birth_year: '33BBY',
      gender: 'n/a',
      homeworld: 'Naboo',
      films: ['A New Hope', 'The Empire Strikes Back', 'Return of the Jedi'],
    },
  ],
  planets: [
    {
      name: 'Tatooine',
      rotation_period: '23',
      orbital_period: '304',
      diameter: '10465',
      climate: 'arid',
      gravity: '1 standard',
      terrain: 'desert',
      population: '200000',
      films: ['A New Hope', 'Return of the Jedi'],
    },
    {
      name: 'Naboo',
      rotation_period: '26',
      orbital_period: '312',
      diameter: '12120',
      climate: 'temperate',
      gravity: '1 standard',
      terrain: 'grassy hills, swamps',
      population: '4500000000',
      films: ['The Phantom Menace', 'Revenge of the Sith'],
    },
    {
      name: 'Hoth',
      rotation_period: '23',
      orbital_period: '549',
      diameter: '7200',
      climate: 'frozen',
      gravity: '1.1 standard',
      terrain: 'tundra, ice caves',
      population: 'unknown',
      films: ['The Empire Strikes Back'],
    },
  ],
  starships: [
    {
      name: 'Millennium Falcon',
      model: 'YT-1300 light freighter',
      manufacturer: 'Corellian Engineering Corporation',
      cost_in_credits: '100000',
      starship_class: 'Light freighter',
      hyperdrive_rating: '0.5',
      crew: '4',
      passengers: '6',
      films: ['A New Hope', 'The Empire Strikes Back', 'Return of the Jedi'],
    },
    {
      name: 'X-wing',
      model: 'T-65 X-wing starfighter',
      manufacturer: 'Incom Corporation',
      cost_in_credits: '149999',
      starship_class: 'Starfighter',
      hyperdrive_rating: '1.0',
      crew: '1',
      passengers: '0',
      films: ['A New Hope', 'The Empire Strikes Back', 'Return of the Jedi'],
    },
    {
      name: 'Star Destroyer',
      model: 'Imperial I-class Star Destroyer',
      manufacturer: 'Kuat Drive Yards',
      cost_in_credits: '150000000',
      starship_class: 'Star Destroyer',
      hyperdrive_rating: '2.0',
      crew: '47060',
      passengers: 'n/a',
      films: ['A New Hope', 'The Empire Strikes Back'],
    },
  ],
  vehicles: [
    {
      name: 'Sand Crawler',
      model: 'Digger Crawler',
      manufacturer: 'Corellia Mining Corporation',
      vehicle_class: 'wheeled',
      crew: '46',
      passengers: '30',
      max_atmosphering_speed: '30',
      films: ['A New Hope'],
    },
    {
      name: 'AT-AT',
      model: 'All Terrain Armored Transport',
      manufacturer: 'Kuat Drive Yards',
      vehicle_class: 'assault walker',
      crew: '5',
      passengers: '40',
      max_atmosphering_speed: '60',
      films: ['The Empire Strikes Back'],
    },
  ],
  species: [
    {
      name: 'Human',
      classification: 'mammal',
      designation: 'sentient',
      average_height: '180',
      average_lifespan: '120',
      language: 'Galactic Basic',
      films: ['A New Hope', 'The Empire Strikes Back', 'Return of the Jedi'],
    },
    {
      name: 'Droid',
      classification: 'artificial',
      designation: 'sentient',
      average_height: 'n/a',
      average_lifespan: 'indefinite',
      language: 'none',
      films: ['A New Hope', 'The Empire Strikes Back'],
    },
    {
      name: 'Trandoshan',
      classification: 'reptilian',
      designation: 'sentient',
      average_height: '200',
      average_lifespan: 'unknown',
      language: 'Dosh',
      films: ['Return of the Jedi'],
    },
  ],
  films: [
    {
      title: 'A New Hope',
      episode_id: 4,
      director: 'George Lucas',
      producer: 'Gary Kurtz, Rick McCallum',
      release_date: '1977-05-25',
      opening_crawl: 'It is a period of civil war. Rebel spaceships, striking from a hidden base, have won their first victory against the evil Galactic Empire.',
    },
    {
      title: 'The Empire Strikes Back',
      episode_id: 5,
      director: 'Irvin Kershner',
      producer: 'Gary Kurtz, Rick McCallum',
      release_date: '1980-05-17',
      opening_crawl: 'It is a dark time for the Rebellion. Although the Death Star has been destroyed, Imperial troops have driven the Rebel forces from their hidden base.',
    },
  ],
};

function formatValue(val) {
  if (val === undefined || val === null || val === '') return '--';
  const normalized = String(val).trim().toLowerCase();
  if (normalized === 'unknown') return 'Невідомо';
  if (normalized === 'n/a') return 'Н/Д';
  return String(val);
}

async function httpGetJson(url, params = {}, timeoutMs = 2500) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && String(v).trim() !== '') {
      query.set(k, String(v).trim());
    }
  });
  const fullUrl = query.toString() ? `${url}?${query.toString()}` : url;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(fullUrl, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

class EncyclopediaPage extends HTMLElement {
  constructor() {
    super();
    this.activeCategory = 'people';
    this.items = [...FALLBACK_DATA.people];
    this.filteredItems = [...FALLBACK_DATA.people];
    this.searchQuery = '';
    this.selectedFilter = 'all';
    this.nextUrl = null;
    this.selectedItem = null;
    this.resolvedHomeworld = '';
    this.resolvedFilms = [];
    this.urlCache = new Map();
  }

  connectedCallback() {
    this.applyFilter();
    this.render();
    this.loadCategory();
  }

  getFallbackForCurrent() {
    let list = [...(FALLBACK_DATA[this.activeCategory] || [])];
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter((item) =>
        String(item.name || item.title || '').toLowerCase().includes(q)
      );
    }
    if (this.activeCategory === 'films') {
      list.sort((a, b) => (a.episode_id || 0) - (b.episode_id || 0));
    }
    return list;
  }

  async loadCategory(url = null, append = false) {
    try {
      const targetUrl = url || `${API_BASE}/${this.activeCategory}/`;
      const params = !url && this.searchQuery ? { search: this.searchQuery } : {};
      const data = await httpGetJson(targetUrl, params);

      let results = Array.isArray(data.results) ? data.results : [];
      if (this.activeCategory === 'films') {
        results = [...results].sort((a, b) => (a.episode_id || 0) - (b.episode_id || 0));
      }

      if (results.length > 0 || !this.searchQuery) {
        this.items = append ? [...this.items, ...results] : results;
        this.nextUrl = data.next || null;
      } else {
        this.items = this.getFallbackForCurrent();
        this.nextUrl = null;
      }
      this.applyFilter();
      this.render();
    } catch {
      const fallback = this.getFallbackForCurrent();
      this.items = append ? this.items : fallback;
      this.nextUrl = null;
      this.applyFilter();
      this.render();
    }
  }

  applyFilter() {
    if (!this.selectedFilter || this.selectedFilter === 'all') {
      this.filteredItems = [...this.items];
      return;
    }

    const catCfg = CATEGORIES[this.activeCategory];
    const key = catCfg?.filterKey;
    if (!key) {
      this.filteredItems = [...this.items];
      return;
    }

    this.filteredItems = this.items.filter((item) => {
      if (this.activeCategory === 'starships') {
        const rating = parseFloat(item.hyperdrive_rating);
        if (Number.isNaN(rating)) return false;
        return this.selectedFilter === 'fast' ? rating <= 1.0 : rating > 1.0;
      }
      const val = String(item[key] || '').toLowerCase();
      return val.includes(this.selectedFilter.toLowerCase());
    });
  }

  async resolveUrl(urlOrLabel) {
    if (!urlOrLabel) return '';
    if (!String(urlOrLabel).startsWith('http')) {
      return String(urlOrLabel);
    }
    if (this.urlCache.has(urlOrLabel)) return this.urlCache.get(urlOrLabel);
    try {
      const data = await httpGetJson(urlOrLabel, {}, 2000);
      const label = data.title || data.name || 'Об’єкт';
      this.urlCache.set(urlOrLabel, label);
      return label;
    } catch {
      return 'Невідомо';
    }
  }

  async openDetails(index) {
    const item = this.filteredItems[index];
    if (!item) return;

    this.selectedItem = item;
    this.resolvedHomeworld = item.homeworld && !String(item.homeworld).startsWith('http') ? item.homeworld : '';
    this.resolvedFilms = Array.isArray(item.films) && item.films.length && !String(item.films[0]).startsWith('http')
      ? [...item.films]
      : [];
    this.render();

    const modal = this.querySelector('#detailsModal');
    if (modal && typeof modal.present === 'function') {
      await modal.present();
    }

    if (item.homeworld && String(item.homeworld).startsWith('http')) {
      this.resolvedHomeworld = await this.resolveUrl(item.homeworld);
      this.render();
    }
    if (Array.isArray(item.films) && item.films.length && String(item.films[0]).startsWith('http')) {
      this.resolvedFilms = await Promise.all(item.films.map((u) => this.resolveUrl(u)));
      this.render();
    }
  }

  getTitle(item) {
    if (this.activeCategory === 'films') {
      return `Епізод ${item.episode_id}: ${item.title}`;
    }
    return item.name || 'Без назви';
  }

  getPreviewChips(item) {
    switch (this.activeCategory) {
      case 'people':
        return [
          `Стать: ${formatValue(item.gender)}`,
          `Рік: ${formatValue(item.birth_year)}`,
          `Зріст: ${formatValue(item.height)} см`,
        ];
      case 'planets':
        return [
          `Клімат: ${formatValue(item.climate)}`,
          `Населення: ${formatValue(item.population)}`,
        ];
      case 'starships':
        return [
          `Модель: ${formatValue(item.model)}`,
          `Гіпердвигун: ${formatValue(item.hyperdrive_rating)}`,
        ];
      case 'vehicles':
        return [
          `Клас: ${formatValue(item.vehicle_class)}`,
          `Екіпаж: ${formatValue(item.crew)}`,
        ];
      case 'species':
        return [
          `Клас: ${formatValue(item.classification)}`,
          `Мова: ${formatValue(item.language)}`,
        ];
      case 'films':
        return [
          `Режисер: ${formatValue(item.director)}`,
          `Дата: ${formatValue(item.release_date)}`,
        ];
      default:
        return [];
    }
  }

  getDetailRows(item) {
    const mapByCategory = {
      people: [
        ['Зріст', `${formatValue(item.height)} см`],
        ['Маса', `${formatValue(item.mass)} кг`],
        ['Рік народження', formatValue(item.birth_year)],
        ['Стать', formatValue(item.gender)],
        ['Колір волосся', formatValue(item.hair_color)],
        ['Колір очей', formatValue(item.eye_color)],
        ['Рідна планета', this.resolvedHomeworld || 'Невідомо'],
      ],
      planets: [
        ['Клімат', formatValue(item.climate)],
        ['Рельєф', formatValue(item.terrain)],
        ['Діаметр', `${formatValue(item.diameter)} км`],
        ['Гравітація', formatValue(item.gravity)],
        ['Населення', formatValue(item.population)],
        ['Обертання', `${formatValue(item.rotation_period)} год`],
      ],
      starships: [
        ['Модель', formatValue(item.model)],
        ['Клас', formatValue(item.starship_class)],
        ['Виробник', formatValue(item.manufacturer)],
        ['Гіпердвигун', formatValue(item.hyperdrive_rating)],
        ['Екіпаж', formatValue(item.crew)],
        ['Пасажири', formatValue(item.passengers)],
        ['Вартість', `${formatValue(item.cost_in_credits)} кредитів`],
      ],
      vehicles: [
        ['Модель', formatValue(item.model)],
        ['Клас', formatValue(item.vehicle_class)],
        ['Виробник', formatValue(item.manufacturer)],
        ['Екіпаж', formatValue(item.crew)],
        ['Пасажири', formatValue(item.passengers)],
        ['Швидкість', `${formatValue(item.max_atmosphering_speed)} км/год`],
      ],
      species: [
        ['Класифікація', formatValue(item.classification)],
        ['Призначення', formatValue(item.designation)],
        ['Середній зріст', `${formatValue(item.average_height)} см`],
        ['Тривалість життя', `${formatValue(item.average_lifespan)} р.`],
        ['Мова', formatValue(item.language)],
      ],
      films: [
        ['Епізод', `№ ${formatValue(item.episode_id)}`],
        ['Режисер', formatValue(item.director)],
        ['Продюсер', formatValue(item.producer)],
        ['Дата виходу', formatValue(item.release_date)],
      ],
    };
    return mapByCategory[this.activeCategory] || [];
  }

  render() {
    const catCfg = CATEGORIES[this.activeCategory];
    const detailItem = this.selectedItem;

    this.innerHTML = `
      <ion-header>
        <ion-toolbar color="dark">
          <ion-title>Енциклопедія Star Wars</ion-title>
        </ion-toolbar>
      </ion-header>

      <ion-content>
        <div class="sw-container">
          <ion-segment class="sw-toolbar-segment" value="${this.activeCategory}" scrollable="true">
            ${Object.entries(CATEGORIES)
              .map(
                ([key, cfg]) => `
              <ion-segment-button value="${key}">
                <ion-label>${cfg.label}</ion-label>
              </ion-segment-button>
            `
              )
              .join('')}
          </ion-segment>

          <div class="sw-controls">
            <ion-searchbar
              class="sw-search"
              placeholder="Пошук у розділі «${catCfg.label}»..."
              value="${this.searchQuery}"
              debounce="250"
              show-clear-button="always"
            ></ion-searchbar>

            <div class="sw-filter-box">
              <ion-select
                label="${catCfg.filterLabel}"
                label-placement="stacked"
                value="${this.selectedFilter}"
                interface="popover"
              >
                ${catCfg.options
                  .map((opt) => `<ion-select-option value="${opt.value}">${opt.label}</ion-select-option>`)
                  .join('')}
              </ion-select>
            </div>
          </div>

          ${
            this.filteredItems.length
              ? `
            <div class="sw-grid">
              ${this.filteredItems
                .map(
                  (item, idx) => `
                <ion-card class="sw-card" data-index="${idx}">
                  <ion-card-header>
                    <ion-card-title class="sw-card-title">${this.getTitle(item)}</ion-card-title>
                  </ion-card-header>
                  <ion-card-content>
                    <div class="sw-meta">
                      ${this.getPreviewChips(item)
                        .map((chip) => `<span class="sw-chip">${chip}</span>`)
                        .join('')}
                    </div>
                  </ion-card-content>
                </ion-card>
              `
                )
                .join('')}
            </div>
          `
              : `
            <div class="sw-empty">
              За заданими параметрами записів не знайдено.
            </div>
          `
          }

          ${
            this.nextUrl
              ? `
            <div class="sw-load-more">
              <ion-button id="loadMoreBtn" color="primary" fill="outline">
                Завантажити ще
              </ion-button>
            </div>
          `
              : ''
          }
        </div>

        <ion-modal id="detailsModal">
          <ion-header>
            <ion-toolbar color="dark">
              <ion-title>${detailItem ? this.getTitle(detailItem) : 'Деталі'}</ion-title>
              <ion-buttons slot="end">
                <ion-button id="closeModalBtn">Закрити</ion-button>
              </ion-buttons>
            </ion-toolbar>
          </ion-header>
          <ion-content class="ion-padding">
            ${
              detailItem
                ? `
              ${this.getDetailRows(detailItem)
                .map(
                  ([k, v]) => `
                <div class="sw-detail-row">
                  <span class="sw-detail-key">${k}</span>
                  <span class="sw-detail-val">${v}</span>
                </div>
              `
                )
                .join('')}

              ${
                this.resolvedFilms.length
                  ? `
                <div class="sw-related-title">Фільми (${this.resolvedFilms.length})</div>
                <div class="sw-meta">
                  ${this.resolvedFilms.map((f) => `<span class="sw-chip">${f}</span>`).join('')}
                </div>
              `
                  : ''
              }

              ${
                detailItem.opening_crawl
                  ? `<div class="sw-crawl">${detailItem.opening_crawl}</div>`
                  : ''
              }
            `
                : ''
            }
          </ion-content>
        </ion-modal>
      </ion-content>
    `;

    this.bindEvents();
  }

  bindEvents() {
    const segment = this.querySelector('ion-segment');
    if (segment) {
      segment.addEventListener('ionChange', async (e) => {
        const nextCat = e.detail.value;
        if (nextCat && nextCat !== this.activeCategory) {
          this.activeCategory = nextCat;
          this.selectedFilter = 'all';
          this.searchQuery = '';
          this.items = this.getFallbackForCurrent();
          this.applyFilter();
          this.render();
          await this.loadCategory();
        }
      });
    }

    const searchbar = this.querySelector('ion-searchbar');
    if (searchbar) {
      searchbar.addEventListener('ionInput', async (e) => {
        this.searchQuery = e.detail.value || '';
        this.selectedFilter = 'all';
        this.items = this.getFallbackForCurrent();
        this.applyFilter();
        this.render();
        await this.loadCategory();
      });
      searchbar.addEventListener('ionClear', async () => {
        this.searchQuery = '';
        this.items = this.getFallbackForCurrent();
        this.applyFilter();
        this.render();
        await this.loadCategory();
      });
    }

    const filterSelect = this.querySelector('ion-select');
    if (filterSelect) {
      filterSelect.addEventListener('ionChange', (e) => {
        this.selectedFilter = e.detail.value || 'all';
        this.applyFilter();
        this.render();
      });
    }

    this.querySelectorAll('.sw-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.getAttribute('data-index'));
        this.openDetails(idx);
      });
    });

    const loadMoreBtn = this.querySelector('#loadMoreBtn');
    if (loadMoreBtn && this.nextUrl) {
      loadMoreBtn.addEventListener('click', async () => {
        await this.loadCategory(this.nextUrl, true);
      });
    }

    const closeModalBtn = this.querySelector('#closeModalBtn');
    const modal = this.querySelector('#detailsModal');
    if (closeModalBtn && modal) {
      closeModalBtn.addEventListener('click', async () => {
        if (typeof modal.dismiss === 'function') {
          await modal.dismiss();
        }
      });
    }
  }
}

customElements.define('page-encyclopedia', EncyclopediaPage);
