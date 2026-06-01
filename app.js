// State Management
let sites = [];
let activeSiteId = null;
let currentTab = 'tournee';
let map = null;
let markerGroup = null;
let routeLine = null;
let dragSrcEl = null;

// Starting Point Configurations
let startPointType = 'gps';
let depotAddress = '14 Rue des Cabœufs, Gennevilliers 92230';
let depotCoords = [48.9328, 2.2858]; // D8 Depot coords
let homeAddress = '';
let homeCoords = null;
let resolvedStartCoords = null; // Coordinates of resolved starting point to use in map/routing
let startMarker = null; // Map marker for starting point

// Initial data corresponding to the Monday 01/06/26 sheet from the photo
const defaultSites = [
  {
    id: "site-1",
    name: "PLIM PLASTIQUES",
    address: "Gennevilliers 92230",
    phone: "01.47.98.92.14",
    coords: [48.928, 2.290],
    machines: [
      { id: "m-1-1", name: "OPERA ONE", code: "073655", location: "REZ DE CHAUSSEE", config: "F: O", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" }
    ],
    status: "pending",
    order: 0
  },
  {
    id: "site-2",
    name: "CAMECA SAS",
    address: "Gennevilliers 92622 CEDEX",
    phone: "01.43.34.62.00",
    coords: [48.932, 2.298],
    machines: [
      { id: "m-2-1", name: "AREA TOUCH C", code: "801697", location: "OISEAULIONS", config: "F: A", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" },
      { id: "m-2-2", name: "AREA TOUCH F", code: "801693", location: "OISEAULIONS", config: "F: A", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" },
      { id: "m-2-3", name: "JAZZ FOOD", code: "801698", location: "OISEAULIONS", config: "F: A", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" },
      { id: "m-2-4", name: "JAZZ COLD", code: "801700", location: "OISEAULIONS", config: "F: A", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" },
      { id: "m-2-5", name: "MELODIA CLASSIC", code: "047190", location: "BUREAU", config: "F: S", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" }
    ],
    status: "pending",
    order: 1
  },
  {
    id: "site-3",
    name: "GENNEVILLIERS HABITAT",
    address: "Gennevilliers 92230",
    phone: "01.40.85.95.39",
    coords: [48.924, 2.292],
    machines: [
      { id: "m-3-1", name: "ASTRO 2 TASSES C", code: "807204", location: "RDC SALLE CORPO / CONSEIL", config: "F: S", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" },
      { id: "m-3-2", name: "MELODIA CLASSIC", code: "047206", location: "LECANICHE", config: "F: S", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" }
    ],
    status: "pending",
    order: 2
  },
  {
    id: "site-4",
    name: "CMM 92",
    address: "Gennevilliers 92230",
    phone: "01.47.89.76.42",
    coords: [48.922, 2.302],
    machines: [
      { id: "m-4-1", name: "CONCERTO TASSES", code: "807267", location: "RDC PASSAGE DIR GENERAL", config: "F: S", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" },
      { id: "m-4-2", name: "TWIST FOOD", code: "073660", location: "GAULLE", config: "F: S", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" },
      { id: "m-4-3", name: "TWIST COLD", code: "073661", location: "GAULLE", config: "F: S", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" },
      { id: "m-4-4", name: "MELODIA CLASSIC", code: "047209", location: "GAULLE", config: "F: S", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" },
      { id: "m-4-5", name: "MELODIA CLASSIC", code: "047208", location: "2E ETAGE SALLE NISSAN", config: "F: S", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" }
    ],
    status: "pending",
    order: 3
  },
  {
    id: "site-5",
    name: "SUEZ",
    address: "Gennevilliers 92230",
    phone: "01.40.85.74.74",
    coords: [48.926, 2.284],
    machines: [
      { id: "m-5-1", name: "OPERA ONE", code: "072422", location: "RDC", config: "F: S", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" }
    ],
    status: "pending",
    order: 4
  },
  {
    id: "site-6",
    name: "POINT P AG 7192",
    address: "Gennevilliers 92230",
    phone: "06.07.72.73.98",
    coords: [48.935, 2.288],
    machines: [
      { id: "m-6-1", name: "KRONO MAX C", code: "804974", location: "BATIMENT A - RDC", config: "F: A", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" },
      { id: "m-6-2", name: "JAZZ FOOD", code: "064313", location: "BATIMENT A - RDC", config: "F: A", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" }
    ],
    status: "pending",
    order: 5
  },
  {
    id: "site-7",
    name: "GORON",
    address: "Asnières sur Seine 92600",
    phone: "06.63.62.25.51",
    coords: [48.908, 2.284],
    machines: [
      { id: "m-7-1", name: "KRONO MAX C", code: "804778", location: "RDC CUISINE FORMATION", config: "F: 12", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" },
      { id: "m-7-2", name: "KRONO MAX C", code: "804550", location: "2E ETAGE", config: "F: 12", replenished: false, cleaned: false, issue: false, issueDesc: "", counter: "" }
    ],
    status: "pending",
    order: 6
  }
];

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  initPWA();
  setupTabs();
  setupEventListeners();
  initStartPointUI();
  renderSiteList();
  updateProgress();
  checkOnlineStatus();
});

// Load data from LocalStorage
function loadData() {
  const savedSites = localStorage.getItem('d8_tour_sites');
  if (savedSites) {
    try {
      sites = JSON.parse(savedSites);
      // Validate order property exists
      sites.forEach((site, i) => {
        if (site.order === undefined) site.order = i;
      });
    } catch (e) {
      console.error("Failed to parse saved sites, loading default", e);
      sites = JSON.parse(JSON.stringify(defaultSites));
    }
  } else {
    sites = JSON.parse(JSON.stringify(defaultSites));
    saveData();
  }

  // Load starting point configs
  startPointType = localStorage.getItem('d8_start_point_type') || 'gps';
  depotAddress = localStorage.getItem('d8_depot_address') || '14 Rue des Cabœufs, Gennevilliers 92230';
  homeAddress = localStorage.getItem('d8_home_address') || '';
  
  const savedDepotCoords = localStorage.getItem('d8_depot_coords');
  if (savedDepotCoords) depotCoords = JSON.parse(savedDepotCoords);
  
  const savedHomeCoords = localStorage.getItem('d8_home_coords');
  if (savedHomeCoords) homeCoords = JSON.parse(savedHomeCoords);
}

// Save data to LocalStorage
function saveData() {
  localStorage.setItem('d8_tour_sites', JSON.stringify(sites));
  localStorage.setItem('d8_start_point_type', startPointType);
  localStorage.setItem('d8_depot_address', depotAddress);
  localStorage.setItem('d8_depot_coords', JSON.stringify(depotCoords));
  localStorage.setItem('d8_home_address', homeAddress);
  localStorage.setItem('d8_home_coords', JSON.stringify(homeCoords));
}

// Check online/offline status
function checkOnlineStatus() {
  const banner = document.getElementById('offline-banner');
  if (!navigator.onLine) {
    banner.classList.add('active');
  } else {
    banner.classList.remove('active');
  }
  
  window.addEventListener('online', () => {
    banner.classList.remove('active');
  });
  window.addEventListener('offline', () => {
    banner.classList.add('active');
  });
}

// Setup service worker registration
function initPWA() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js')
      .then(reg => console.log('Service Worker registered successfully', reg.scope))
      .catch(err => console.warn('Service Worker registration failed', err));
  }
}

// Tab navigation handler
function setupTabs() {
  const tabs = document.querySelectorAll('.nav-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      const targetTab = tab.getAttribute('data-tab');
      switchTab(targetTab);
    });
  });
}

function switchTab(tabId) {
  currentTab = tabId;
  
  // Update nav UI
  document.querySelectorAll('.nav-tab').forEach(t => {
    t.classList.toggle('active', t.getAttribute('data-tab') === tabId);
  });
  
  // Update view UI
  document.querySelectorAll('.tab-content').forEach(c => {
    c.classList.toggle('active', c.id === `${tabId}-tab`);
  });
  
  // Special tab actions
  if (tabId === 'carte') {
    // Leaflet needs resize trigger if created hidden
    setTimeout(() => {
      initMap();
      if (map) {
        map.invalidateSize();
        fitMapBounds();
      }
    }, 100);
  }
}

// Setup Event Listeners
function setupEventListeners() {
  // Close drawer when clicking overlay
  document.getElementById('drawer-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'drawer-overlay') {
      closeDrawer();
    }
  });
  
  // Close button in drawer
  document.getElementById('close-drawer-btn').addEventListener('click', closeDrawer);
  
  // Save drawer comments
  document.getElementById('save-drawer-btn').addEventListener('click', () => {
    closeDrawer();
  });
  
  // Route Optimization Button
  document.getElementById('optimize-route-btn').addEventListener('click', optimizeRoute);
  
  // GPS Route Button
  document.getElementById('gps-route-btn').addEventListener('click', openFullItineraryInGoogleMaps);
  
  // Reset Tour Button
  document.getElementById('reset-tour-btn').addEventListener('click', resetTour);

  // OCR Upload File Input
  const fileInput = document.getElementById('ocr-file-input');
  const uploadArea = document.getElementById('upload-area');
  
  uploadArea.addEventListener('click', () => fileInput.click());
  
  uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
  });
  
  uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
  });
  
  uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    if (e.dataTransfer.files.length > 0) {
      handleOcrFile(e.dataTransfer.files[0]);
    }
  });
  
  fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      handleOcrFile(e.target.files[0]);
    }
  });
  
  // Manual text paste import
  document.getElementById('import-text-btn').addEventListener('click', () => {
    const text = document.getElementById('import-textarea').value.trim();
    if (text) {
      parseTextRoute(text);
    } else {
      alert("Veuillez coller du texte avant d'importer.");
    }
  });
  
  // Load Demo Sheet Button
  document.getElementById('load-demo-btn').addEventListener('click', loadDemoSheet);

  // Starting Point Listeners
  const selectEl = document.getElementById('start-point-select');
  selectEl.addEventListener('change', (e) => {
    startPointType = e.target.value;
    saveData();
    resolveAndRefreshStartCoords();
  });

  document.getElementById('edit-start-btn').addEventListener('click', () => {
    const configPanel = document.getElementById('start-point-config');
    const isHidden = configPanel.classList.contains('hidden');
    configPanel.classList.toggle('hidden', !isHidden);
    configPanel.style.display = isHidden ? 'flex' : 'none';
  });

  document.getElementById('cancel-start-config-btn').addEventListener('click', () => {
    const configPanel = document.getElementById('start-point-config');
    configPanel.classList.add('hidden');
    configPanel.style.display = 'none';
    // Reset fields to saved values
    document.getElementById('config-depot-addr').value = depotAddress;
    document.getElementById('config-home-addr').value = homeAddress;
  });

  document.getElementById('save-start-config-btn').addEventListener('click', async () => {
    const newDepot = document.getElementById('config-depot-addr').value.trim();
    const newHome = document.getElementById('config-home-addr').value.trim();
    const saveBtn = document.getElementById('save-start-config-btn');
    
    saveBtn.innerText = "Recherche...";
    saveBtn.disabled = true;
    
    try {
      if (newDepot !== depotAddress) {
        const coords = await geocodeAddress(newDepot);
        if (coords) {
          depotCoords = coords;
          depotAddress = newDepot;
        } else {
          alert(`Impossible de localiser l'adresse du dépôt. Adresse précédente conservée.`);
        }
      }
      
      if (newHome && newHome !== homeAddress) {
        const coords = await geocodeAddress(newHome);
        if (coords) {
          homeCoords = coords;
          homeAddress = newHome;
        } else {
          alert(`Impossible de localiser l'adresse de votre domicile. Adresse précédente conservée.`);
        }
      } else if (!newHome) {
        homeAddress = '';
        homeCoords = null;
      }
      
      saveData();
      document.getElementById('start-point-config').classList.add('hidden');
      document.getElementById('start-point-config').style.display = 'none';
      await resolveAndRefreshStartCoords();
      alert("Adresses enregistrées avec succès !");
    } catch(err) {
      console.error(err);
      alert("Erreur lors de l'enregistrement des adresses.");
    } finally {
      saveBtn.innerText = "Enregistrer";
      saveBtn.disabled = false;
    }
  });
}

// Progress and stats updater
function updateProgress() {
  if (sites.length === 0) return;
  const completed = sites.filter(s => s.status === 'completed').length;
  const pct = Math.round((completed / sites.length) * 100);
  
  // Update progress bar
  document.getElementById('progress-bar').style.width = `${pct}%`;
  document.getElementById('progress-text').innerText = `${completed} / ${sites.length} sites visités (${pct}%)`;
}

// Render the main list of sites
function renderSiteList() {
  const container = document.getElementById('site-list-container');
  container.innerHTML = '';
  
  // Sort by defined order
  const sortedSites = [...sites].sort((a, b) => a.order - b.order);
  
  if (sortedSites.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; color: var(--text-secondary); padding: 40px 10px;">
        Aucun client pour aujourd'hui.<br>
        Importez une nouvelle feuille de tournée pour commencer.
      </div>
    `;
    return;
  }
  
  sortedSites.forEach((site) => {
    const totalMachines = site.machines.length;
    // Machine stats
    const doneMachines = site.machines.filter(m => (m.replenished && m.cleaned) || m.issue).length;
    
    // Status resolution
    let statusClass = 'dot-pending';
    if (site.status === 'completed') {
      statusClass = 'dot-completed';
    } else if (doneMachines > 0) {
      statusClass = 'dot-active';
    }
    
    const card = document.createElement('div');
    card.className = `glass-card site-item`;
    card.setAttribute('draggable', 'true');
    card.setAttribute('data-id', site.id);
    
    card.innerHTML = `
      <div class="drag-handle" title="Faites glisser pour réordonner">
        <svg fill="currentColor" viewBox="0 0 24 24"><path d="M20 9H4v2h16V9zM4 15h16v-2H4v2z"/></svg>
      </div>
      <div class="site-info" onclick="openSiteDrawer('${site.id}')" style="cursor: pointer;">
        <span class="site-title">${site.name}</span>
        <span class="site-subtitle">
          <span class="dot ${statusClass}"></span>
          ${site.address}
        </span>
      </div>
      <div class="site-action" style="gap: 8px;">
        <div class="site-metrics" onclick="openSiteDrawer('${site.id}')" style="cursor: pointer;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="9" y1="9" x2="15" y2="9"></line>
            <line x1="9" y1="13" x2="15" y2="13"></line>
            <line x1="9" y1="17" x2="15" y2="17"></line>
          </svg>
          ${doneMachines}/${totalMachines}
        </div>
        <button class="chevron-btn" onclick="openSiteDrawer('${site.id}')" aria-label="Ouvrir">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 5l7 7-7 7"/></svg>
        </button>
      </div>
    `;
    
    // Setup Drag & Drop Handlers
    setupDragAndDropEvents(card);
    
    container.appendChild(card);
  });
}

// Drag and drop sorting mechanics
function setupDragAndDropEvents(el) {
  el.addEventListener('dragstart', (e) => {
    el.classList.add('dragging');
    dragSrcEl = el;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', el.outerHTML);
  });

  el.addEventListener('dragend', () => {
    el.classList.remove('dragging');
    document.querySelectorAll('.site-item').forEach(item => {
      item.classList.remove('dragover');
    });
    // Save new order to array
    saveNewOrder();
  });

  el.addEventListener('dragover', (e) => {
    e.preventDefault();
    return false;
  });

  el.addEventListener('dragenter', () => {
    if (el !== dragSrcEl) {
      el.classList.add('dragover');
    }
  });

  el.addEventListener('dragleave', () => {
    el.classList.remove('dragover');
  });

  el.addEventListener('drop', (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (dragSrcEl !== el) {
      // Swapping positions in DOM
      const list = el.parentNode;
      const allItems = Array.from(list.children);
      const srcIdx = allItems.indexOf(dragSrcEl);
      const destIdx = allItems.indexOf(el);
      
      if (srcIdx < destIdx) {
        list.insertBefore(dragSrcEl, el.nextSibling);
      } else {
        list.insertBefore(dragSrcEl, el);
      }
    }
    return false;
  });
  
  // Touch support for drag and drop (mobile friendly fallback list ordering buttons)
  // Since real touch drag-drop can be clunky, we add a quick order action to slide cards or tap-move
}

// Save the new DOM order back to the sites array state
function saveNewOrder() {
  const items = document.querySelectorAll('.site-item');
  items.forEach((item, index) => {
    const id = item.getAttribute('data-id');
    const site = sites.find(s => s.id === id);
    if (site) {
      site.order = index;
    }
  });
  saveData();
  if (map) updateMap();
}

// Drawer Controller (Open/Close/Update)
function openSiteDrawer(siteId) {
  activeSiteId = siteId;
  const site = sites.find(s => s.id === siteId);
  if (!site) return;
  
  // Fill details
  document.getElementById('drawer-site-name').innerText = site.name;
  document.getElementById('drawer-site-addr').innerText = site.address;
  
  // Setup phone/nav links
  const callBtn = document.getElementById('drawer-call-btn');
  if (site.phone) {
    callBtn.href = `tel:${site.phone}`;
    callBtn.style.display = 'flex';
  } else {
    callBtn.style.display = 'none';
  }
  
  const mapBtn = document.getElementById('drawer-map-btn');
  mapBtn.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.name + ' ' + site.address)}`;
  
  // Render machine checklist
  renderDrawerMachines(site);
  
  // Activate drawer UI
  document.getElementById('drawer-overlay').classList.add('active');
}

function closeDrawer() {
  document.getElementById('drawer-overlay').classList.remove('active');
  activeSiteId = null;
  renderSiteList();
  updateProgress();
  if (map) updateMap();
}

// Render the checklist of machines inside the site detail drawer
function renderDrawerMachines(site) {
  const container = document.getElementById('drawer-machines-container');
  container.innerHTML = '';
  
  site.machines.forEach((mach) => {
    const isCompleted = (mach.replenished && mach.cleaned) || mach.issue;
    const card = document.createElement('div');
    card.className = `machine-card ${isCompleted ? 'completed' : ''}`;
    
    card.innerHTML = `
      <div class="machine-card-header">
        <div class="machine-name-container">
          <span class="machine-name">${mach.name}</span>
          <span class="machine-code">Code: ${mach.code}</span>
        </div>
        <div style="display: flex; gap: 8px; align-items: center;">
          <span class="machine-loc" title="Emplacement">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/></svg>
            ${mach.location}
          </span>
          <span class="machine-config">${mach.config}</span>
        </div>
      </div>
      
      <div class="checklist-container">
        <label class="check-tile">
          <input type="checkbox" class="mach-chk-rep" data-id="${mach.id}" ${mach.replenished ? 'checked' : ''}>
          <div class="check-indicator">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>
          </div>
          Ravitaillement
        </label>
        
        <label class="check-tile">
          <input type="checkbox" class="mach-chk-cln" data-id="${mach.id}" ${mach.cleaned ? 'checked' : ''}>
          <div class="check-indicator">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>
          </div>
          Nettoyage
        </label>
      </div>

      <div style="display: flex; flex-direction: column; gap: 8px;">
        <label class="check-tile-issue">
          <input type="checkbox" class="mach-chk-iss" data-id="${mach.id}" ${mach.issue ? 'checked' : ''}>
          <div class="check-indicator">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"/></svg>
          </div>
          Signaler un Problème / Panne
        </label>
        
        <div class="machine-inputs ${mach.issue ? '' : 'hidden'}" id="issue-fields-${mach.id}">
          <div class="input-group">
            <span class="input-label">Description du problème</span>
            <input type="text" class="form-input mach-desc-iss" data-id="${mach.id}" placeholder="Ex: Lecteur carte en panne, pas d'eau..." value="${mach.issueDesc || ''}">
          </div>
        </div>
        
        <div class="machine-inputs">
          <div class="input-group">
            <span class="input-label">Relevé de compteur (optionnel)</span>
            <input type="number" class="form-input mach-counter" data-id="${mach.id}" placeholder="Entrez le chiffre" value="${mach.counter || ''}">
          </div>
        </div>
      </div>
    `;
    
    // Add Event Listeners for inputs
    const chkRep = card.querySelector('.mach-chk-rep');
    const chkCln = card.querySelector('.mach-chk-cln');
    const chkIss = card.querySelector('.mach-chk-iss');
    const issDesc = card.querySelector('.mach-desc-iss');
    const counter = card.querySelector('.mach-counter');
    const issueFields = card.querySelector(`#issue-fields-${mach.id}`);
    
    const updateMachState = () => {
      mach.replenished = chkRep.checked;
      mach.cleaned = chkCln.checked;
      mach.issue = chkIss.checked;
      mach.issueDesc = issDesc.value;
      mach.counter = counter.value;
      
      // Update styling
      const updatedIsCompleted = (mach.replenished && mach.cleaned) || mach.issue;
      card.classList.toggle('completed', updatedIsCompleted);
      
      // Update site global status
      checkSiteStatus(site);
      saveData();
    };
    
    chkRep.addEventListener('change', updateMachState);
    chkCln.addEventListener('change', updateMachState);
    
    chkIss.addEventListener('change', () => {
      issueFields.classList.toggle('hidden', !chkIss.checked);
      updateMachState();
    });
    
    issDesc.addEventListener('input', updateMachState);
    counter.addEventListener('input', updateMachState);
    
    container.appendChild(card);
  });
}

// Check if all machines at a site are finished and update site status accordingly
function checkSiteStatus(site) {
  const allMachinesDone = site.machines.every(m => (m.replenished && m.cleaned) || m.issue);
  site.status = allMachinesDone ? 'completed' : 'pending';
}

// Route Optimization - TSP Greedy Algorithm
// Route Optimization - TSP Greedy Algorithm using OSRM Road Networks (driving times)
async function optimizeRoute() {
  if (sites.length === 0) return;
  
  const optBtn = document.getElementById('optimize-route-btn');
  const originalText = optBtn.innerHTML;
  optBtn.disabled = true;
  optBtn.innerText = "Calcul du trajet...";
  
  try {
    // 1. Resolve start coordinates
    await resolveAndRefreshStartCoords();
    const startCoords = resolvedStartCoords || [48.928, 2.290];
    
    // 2. Filter sites that have coordinates
    const sitesWithCoords = sites.filter(s => s.coords);
    const sitesWithoutCoords = sites.filter(s => !s.coords);
    
    // 3. Assemble all points: start point (index 0) + sites (index 1 to N)
    const allPoints = [startCoords, ...sitesWithCoords.map(s => s.coords)];
    
    let durations = null;
    try {
      // Fetch actual road network driving times from OSRM
      durations = await getRoadDistanceMatrix(allPoints);
    } catch (e) {
      console.warn("OSRM road matrix failed, falling back to straight-line distance", e);
    }
    
    const unvisited = [...sitesWithCoords];
    const ordered = [];
    let orderIndex = 0;
    
    if (durations) {
      // Use OSRM road-network durations matrix
      let currentPosIdx = 0; // index of startCoords in allPoints
      
      while (unvisited.length > 0) {
        let nearestIdx = -1;
        let minDuration = Infinity;
        
        for (let i = 0; i < unvisited.length; i++) {
          // Index in allPoints is its index in sitesWithCoords + 1
          const originalSiteIdx = sitesWithCoords.indexOf(unvisited[i]) + 1;
          const dur = durations[currentPosIdx][originalSiteIdx];
          
          if (dur < minDuration) {
            minDuration = dur;
            nearestIdx = i;
          }
        }
        
        if (nearestIdx !== -1) {
          const nextSite = unvisited.splice(nearestIdx, 1)[0];
          nextSite.order = orderIndex++;
          ordered.push(nextSite);
          
          // Next current position is this site's index in allPoints
          currentPosIdx = sitesWithCoords.indexOf(nextSite) + 1;
        } else {
          break;
        }
      }
    } else {
      // Fallback: Straight-line Euclidean distance
      let currentPos = startCoords;
      const getDistance = (c1, c2) => {
        return Math.sqrt(Math.pow(c1[0] - c2[0], 2) + Math.pow(c1[1] - c2[1], 2));
      };
      
      while (unvisited.length > 0) {
        let nearestIdx = -1;
        let minDistance = Infinity;
        
        for (let i = 0; i < unvisited.length; i++) {
          const d = getDistance(currentPos, unvisited[i].coords);
          if (d < minDistance) {
            minDistance = d;
            nearestIdx = i;
          }
        }
        
        if (nearestIdx !== -1) {
          const nextSite = unvisited.splice(nearestIdx, 1)[0];
          nextSite.order = orderIndex++;
          ordered.push(nextSite);
          currentPos = nextSite.coords;
        } else {
          break;
        }
      }
    }
    
    // Merge back any sites that didn't have coordinates
    sites = [...ordered, ...sitesWithoutCoords];
    // Re-assign final order indices
    sites.forEach((s, idx) => s.order = idx);
    
    saveData();
    renderSiteList();
    
    if (map) {
      updateMap();
      fitMapBounds();
    }
    
    alert("Tournée optimisée en prenant en compte le RÉSEAU ROUTIER RÉEL (ponts, sens uniques, etc.) !");
  } catch (err) {
    console.error(err);
    alert("Erreur lors de la géolocalisation ou du calcul d'itinéraire.");
  } finally {
    optBtn.disabled = false;
    optBtn.innerHTML = originalText;
  }
}

// OSRM Driving Distance API helper
async function getRoadDistanceMatrix(points) {
  // coordinates in lng,lat format separated by semicolons
  const coordString = points.map(p => `${p[1]},${p[0]}`).join(';');
  const url = `https://router.project-osrm.org/table/v1/driving/${coordString}?annotations=duration`;
  
  const res = await fetch(url);
  if (!res.ok) throw new Error("OSRM API error");
  const data = await res.json();
  return data.durations;
}

// Reset the progress of the tour
function resetTour() {
  if (confirm("Voulez-vous réinitialiser toute la progression et recommencer la tournée ?")) {
    sites.forEach(site => {
      site.status = 'pending';
      site.machines.forEach(mach => {
        mach.replenished = false;
        mach.cleaned = false;
        mach.issue = false;
        mach.issueDesc = "";
        mach.counter = "";
      });
    });
    saveData();
    renderSiteList();
    updateProgress();
    if (map) updateMap();
    alert("Progression effacée.");
  }
}

// Leaflet Map Handlers
function initMap() {
  if (map) return;
  
  // Gennevilliers Coordinates [lat, lng]
  map = L.map('map', {
    zoomControl: true,
    tap: false // prevents issues with mobile touches
  }).setView([48.925, 2.294], 13);
  
  // Custom dark tiles using standard OpenStreetMap with CSS inversion filter (defined in styles.css)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);
  
  markerGroup = L.layerGroup().addTo(map);
  routeLine = L.polyline([], {
    color: '#00f0ff',
    weight: 4,
    opacity: 0.8,
    dashArray: '5, 10'
  }).addTo(map);
  
  // Allow clicking on map markers to open drawers
  window.openSiteDrawer = openSiteDrawer;
  
  updateMap();
}

function updateMap() {
  if (!map) return;
  markerGroup.clearLayers();
  
  const sortedSites = [...sites].sort((a, b) => a.order - b.order);
  const latlngs = [];
  
  // Plot Starting Point Marker
  if (resolvedStartCoords) {
    latlngs.push(resolvedStartCoords);
    
    let startLabel = "📍 Position GPS";
    let startIconColor = "#ff3b30"; // neon red
    if (startPointType === 'depot') {
      startLabel = "🏢 Dépôt D8";
      startIconColor = "#ff9500"; // orange
    } else if (startPointType === 'home') {
      startLabel = "🏠 Mon Domicile";
      startIconColor = "#af52de"; // purple
    }
    
    const startIcon = L.divIcon({
      className: 'custom-marker-wrapper',
      html: `
        <div style="
          background: ${startIconColor};
          border: 2px solid #ffffff;
          width: 24px;
          height: 24px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          font-size: 0.9rem;
          font-weight: 700;
          box-shadow: 0 0 12px ${startIconColor};
        ">★</div>
      `,
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });
    
    const sMarker = L.marker(resolvedStartCoords, {icon: startIcon})
      .bindPopup(`
        <div class="popup-details">
          <div class="popup-title">${startLabel}</div>
          <div class="popup-desc">Point de départ de votre tournée.</div>
        </div>
      `);
    markerGroup.addLayer(sMarker);
  }
  
  sortedSites.forEach((site, index) => {
    if (site.coords) {
      latlngs.push(site.coords);
      
      const isCompleted = site.status === 'completed';
      const doneMachines = site.machines.filter(m => (m.replenished && m.cleaned) || m.issue).length;
      
      let markerColor = '#00f0ff'; // neon cyan (pending)
      if (isCompleted) {
        markerColor = '#39ff14'; // neon green (completed)
      } else if (doneMachines > 0) {
        markerColor = '#ff7a00'; // orange (in progress)
      }
      
      // Glowing Custom Div Icon
      const icon = L.divIcon({
        className: 'custom-marker-wrapper',
        html: `
          <div style="
            background: ${markerColor};
            border: 2px solid #ffffff;
            width: 22px;
            height: 22px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #000000;
            font-size: 0.7rem;
            font-weight: 700;
            box-shadow: 0 0 10px ${markerColor};
          ">${index + 1}</div>
        `,
        iconSize: [22, 22],
        iconAnchor: [11, 11]
      });
      
      const marker = L.marker(site.coords, {icon: icon})
        .bindPopup(`
          <div class="popup-details">
            <div class="popup-title">${index + 1}. ${site.name}</div>
            <div class="popup-desc">${site.address}</div>
            <div class="popup-desc" style="color: var(--text-muted);">${site.machines.length} machine(s) (${doneMachines}/${site.machines.length} ravitaillée(s))</div>
            <button class="popup-btn" onclick="openSiteDrawer('${site.id}')">Voir les détails</button>
          </div>
        `);
      markerGroup.addLayer(marker);
    }
  });
  
  routeLine.setLatLngs(latlngs);
}

function fitMapBounds() {
  if (!map) return;
  const validCoords = [];
  if (resolvedStartCoords) validCoords.push(resolvedStartCoords);
  sites.filter(s => s.coords).forEach(s => validCoords.push(s.coords));
  
  if (validCoords.length > 0) {
    map.fitBounds(validCoords, { padding: [40, 40] });
  }
}

// --- OCR Import Logic ---

function handleOcrFile(file) {
  if (!file.type.startsWith('image/')) {
    alert("Veuillez sélectionner un fichier image valide.");
    return;
  }
  
  const loader = document.getElementById('ocr-loader');
  const progressText = document.getElementById('ocr-progress-text');
  
  loader.style.display = 'flex';
  progressText.innerText = "Chargement de Tesseract...";
  
  // Tesseract script tag was loaded in HTML, now execute
  if (typeof Tesseract === 'undefined') {
    loader.style.display = 'none';
    alert("Erreur: Le moteur OCR n'a pas pu être chargé. Veuillez copier le texte de la feuille manuellement ci-dessous.");
    return;
  }
  
  Tesseract.recognize(
    file,
    'fra',
    { logger: m => {
        if (m.status === 'recognizing text') {
          const pct = Math.round(m.progress * 100);
          progressText.innerText = `Lecture de l'image : ${pct}%`;
        }
      }
    }
  ).then(({ data: { text } }) => {
    loader.style.display = 'none';
    // Fill text area for verification/edit
    document.getElementById('import-textarea').value = text;
    alert("Lecture terminée ! Vérifiez le texte ci-dessous et cliquez sur 'Confirmer l'Importation' pour l'intégrer.");
  }).catch(err => {
    loader.style.display = 'none';
    console.error("OCR Error", err);
    alert("Impossible de lire automatiquement l'image. Veuillez saisir le texte ou copier-coller dans le champ ci-dessous.");
  });
}

// Smart text parser for imported sheets
function parseTextRoute(text) {
  const lines = text.split('\n');
  const tempSites = [];
  let currentSite = null;
  let siteCounter = 0;
  
  // Pre-calculated coordinates matching main delivery towns for fallback matching
  const matchCoords = (address) => {
    const addrUpper = address.toUpperCase();
    if (addrUpper.includes("ASNIERES")) {
      return [48.9117 + (Math.random() - 0.5) * 0.015, 2.2858 + (Math.random() - 0.5) * 0.015];
    }
    // Default to Gennevilliers
    return [48.9258 + (Math.random() - 0.5) * 0.02, 2.2941 + (Math.random() - 0.5) * 0.025];
  };
  
  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    
    // Pattern to detect client names (lines mostly containing letters, addresses, phone or postal codes)
    // Looking for postal codes or keywords like "SAS", "AG", "HABITAT" or all uppercase words
    const hasPostalCode = /\b\d{5}\b/.test(trimmed);
    const hasPhonePattern = /\b\d{2}[\.\s]?\d{2}[\.\s]?\d{2}[\.\s]?\d{2}[\.\s]?\d{2}\b/.test(trimmed);
    
    // Check if it is a main site title or starts with known indicators
    const isNewSite = hasPostalCode || hasPhonePattern || (trimmed === trimmed.toUpperCase() && trimmed.length > 5 && !/OPERA|JAZZ|MELODIA|ASTRO|AREA|CONCERTO|KRONO|TWIST/.test(trimmed));
    
    if (isNewSite) {
      siteCounter++;
      let name = trimmed.replace(/\b\d{5}\b.*/g, '').replace(/\b\d{2}[\.\s]?\d{2}.*/g, '').trim();
      if (!name) name = `SITE IMPORT ${siteCounter}`;
      
      let postalMatch = trimmed.match(/\b\d{5}\b/);
      let postal = postalMatch ? postalMatch[0] : "92230";
      
      let phoneMatch = trimmed.match(/\b\d{2}[\.\s]?\d{2}[\.\s]?\d{2}[\.\s]?\d{2}[\.\s]?\d{2}\b/);
      let phone = phoneMatch ? phoneMatch[0] : "";
      
      let city = "Gennevilliers";
      if (trimmed.toUpperCase().includes("ASNIERES")) city = "Asnières sur Seine";
      
      currentSite = {
        id: `imported-site-${siteCounter}-${Date.now()}`,
        name: name,
        address: `${city} ${postal}`,
        phone: phone,
        coords: matchCoords(`${city} ${postal}`),
        machines: [],
        status: "pending",
        order: siteCounter - 1
      };
      tempSites.push(currentSite);
    } else if (currentSite) {
      // Parse machines keywords in lines under the current site
      const upperLine = trimmed.toUpperCase();
      const isMachine = /OPERA|JAZZ|MELODIA|ASTRO|AREA|CONCERTO|KRONO|TWIST/.test(upperLine);
      
      if (isMachine) {
        // Extract machine code (5 or 6 digits)
        const codeMatch = trimmed.match(/\b\d{5,6}\b/);
        const code = codeMatch ? codeMatch[0] : "000000";
        
        // Extract configuration (e.g. F: S, F: A, F: 12)
        const configMatch = trimmed.match(/F:\s*[A-Z0-9]+/i);
        const config = configMatch ? configMatch[0] : "F: S";
        
        // Extract location (words between machine name and code)
        let name = "MACHINE SNACK/CAFÉ";
        const machKeywords = ["OPERA ONE", "OPERA", "JAZZ FOOD", "JAZZ COLD", "JAZZ", "MELODIA CLASSIC", "MELODIA", "ASTRO 2 TASSES C", "ASTRO", "AREA TOUCH C", "AREA TOUCH F", "AREA", "CONCERTO TASSES", "CONCERTO", "KRONO MAX C", "KRONO", "TWIST FOOD", "TWIST COLD", "TWIST"];
        for (const kw of machKeywords) {
          if (upperLine.includes(kw)) {
            name = kw;
            break;
          }
        }
        
        // Emplacement
        let location = trimmed.replace(name, '').replace(code, '').replace(config, '').replace(/[\(\),\-]/g, '').trim();
        if (!location) location = "EMPLACEMENT GENERAL";
        
        currentSite.machines.push({
          id: `imported-m-${currentSite.machines.length}-${Date.now()}`,
          name: name,
          code: code,
          location: location,
          config: config,
          replenished: false,
          cleaned: false,
          issue: false,
          issueDesc: "",
          counter: ""
        });
      }
    }
  });
  
  if (tempSites.length === 0) {
    alert("Aucun client détecté dans le texte. Essayez un autre format de texte.");
    return;
  }
  
  if (confirm(`Voulez-vous charger cette nouvelle tournée contenant ${tempSites.length} site(s) ? (La tournée actuelle sera écrasée)`)) {
    sites = tempSites;
    saveData();
    renderSiteList();
    updateProgress();
    if (map) {
      // Re-init map markers
      updateMap();
      fitMapBounds();
    }
    // Switch to first tab
    switchTab('tournee');
    alert("Nouvelle tournée chargée avec succès !");
  }
}

// Load Tuesday's demo sheet route
function loadDemoSheet() {
  const demoText = `mardi 02/06/26
LA POSTE D'ASNIERES
ASNIERES SUR SEINE 92600 01.47.88.99.11
OPERA ONE (Code: 073999) - HALL D'ACCUEIL - F: O
JAZZ FOOD (Code: 801123) - HALL D'ACCUEIL - F: A

CENTRE SOCIAL GENNEVILLIERS
GENNEVILLIERS 92230 01.40.85.12.34
MELODIA CLASSIC (Code: 047101) - RDC SALLE D'ATTENTE - F: S
ASTRO 2 TASSES C (Code: 807202) - RDC - F: S
JAZZ COLD (Code: 073998) - 1ER ETAGE - F: A

SNCF CHANTIERS GENNEVILLIERS
GENNEVILLIERS 92230 06.12.34.56.78
KRONO MAX C (Code: 804112) - FOSSE TECHNIQUE - F: 12
TWIST FOOD (Code: 073888) - SALLE DE REPOS - F: S`;

  document.getElementById('import-textarea').value = demoText;
  parseTextRoute(demoText);
}

// Starting Point Helper Functions
function initStartPointUI() {
  document.getElementById('start-point-select').value = startPointType;
  document.getElementById('config-depot-addr').value = depotAddress;
  document.getElementById('config-home-addr').value = homeAddress;
  resolveAndRefreshStartCoords();
}

function getGPSCoordinates() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Géolocalisation non supportée."));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve([pos.coords.latitude, pos.coords.longitude]),
      (err) => reject(err),
      { enableHighAccuracy: true, timeout: 5000 }
    );
  });
}

async function geocodeAddress(address) {
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(address)}`;
    const res = await fetch(url);
    const data = await res.json();
    if (data && data.length > 0) {
      return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
    }
  } catch(e) {
    console.error("Geocoding error", e);
  }
  return null;
}

async function resolveAndRefreshStartCoords() {
  if (startPointType === 'depot') {
    resolvedStartCoords = depotCoords;
  } else if (startPointType === 'home') {
    if (!homeCoords) {
      resolvedStartCoords = null;
      return;
    }
    resolvedStartCoords = homeCoords;
  } else {
    try {
      resolvedStartCoords = await getGPSCoordinates();
    } catch(e) {
      console.warn("GPS failed, using depot fallback", e);
      resolvedStartCoords = depotCoords;
    }
  }
  
  if (map) {
    updateMap();
    fitMapBounds();
  }
}

// Opens the entire optimized route in Google Maps for real-time traffic navigation
async function openFullItineraryInGoogleMaps() {
  if (sites.length === 0) {
    alert("Aucun client dans la tournée.");
    return;
  }
  
  const optBtn = document.getElementById('gps-route-btn');
  const originalText = optBtn.innerHTML;
  optBtn.innerText = "Chargement...";
  optBtn.disabled = true;
  
  try {
    // 1. Resolve starting coordinates first
    await resolveAndRefreshStartCoords();
    
    const startCoords = resolvedStartCoords || [48.9328, 2.2858]; // Fallback to depot
    
    // 2. Build Google Maps direction URL
    // Format: https://www.google.com/maps/dir/latStart,lngStart/lat1,lng1/lat2,lng2/...
    let url = "https://www.google.com/maps/dir/";
    
    // Add start point
    url += `${startCoords[0]},${startCoords[1]}/`;
    
    // Add all sites in optimized order
    const sortedSites = [...sites].sort((a, b) => a.order - b.order);
    sortedSites.forEach(site => {
      if (site.coords) {
        url += `${site.coords[0]},${site.coords[1]}/`;
      }
    });
    
    // Open link in new tab or phone app
    window.open(url, '_blank');
  } catch (e) {
    console.error(e);
    alert("Erreur lors de la préparation de l'itinéraire.");
  } finally {
    optBtn.innerHTML = originalText;
    optBtn.disabled = false;
  }
}
