// App Logic - Traditional Real Estate Portal - Gavela Negocios Inmobiliarios

// Property Dataset
const PROPERTIES_DATA = [
  {
    id: 1,
    title: "Moderna Casa con Jardín & Garaje",
    operation: "venta",
    type: "casa",
    location: "Loteo San Fernando, Salto",
    priceText: "USD 115.000",
    priceNum: 115000,
    currency: "USD",
    badge: "VENTA",
    bedrooms: 3,
    bathrooms: 2,
    area: "185 m²",
    image: "assets/img/casa1.jpg",
    description: "Excelente propiedad a estrenar en Loteo San Fernando. Cuenta con living comedor integrado, cocina completa de diseño moderno, 3 dormitorios amplios (uno en suite), patio parquizado y cochera cubierta."
  },
  {
    id: 2,
    title: "Departamento Céntrico 2 Ambientes",
    operation: "alquiler",
    type: "departamento",
    location: "Zona Céntrica - 9 de Julio, Salto",
    priceText: "$ 550.000 / mes",
    priceNum: 550000,
    currency: "ARS",
    badge: "ALQUILER",
    bedrooms: 1,
    bathrooms: 1,
    area: "58 m²",
    image: "assets/img/depto1.jpg",
    description: "Hermoso departamento de categoría en pleno centro de Salto. Balcón corrido al frente con gran luminosidad, cocina amoblada, calefacción y bajas expensas. Ideal profesionales o parejas."
  },
  {
    id: 3,
    title: "Terreno Listo para Construir",
    operation: "loteo",
    type: "terreno",
    location: "Loteo San Fernando, Salto",
    priceText: "USD 24.000",
    priceNum: 24000,
    currency: "USD",
    badge: "LOTEO",
    bedrooms: 0,
    bathrooms: 0,
    area: "420 m²",
    image: "assets/img/lote1.jpg",
    description: "Lote residencial único de 12x35m con todos los servicios instalados (agua, luz, red cloacal y gas en puerta). Escritura inmediata y facilidades de pago directas."
  },
  {
    id: 4,
    title: "Casa Familiar con Patio Amplio",
    operation: "venta",
    type: "casa",
    location: "Barrio Universitario, Salto",
    priceText: "USD 85.000",
    priceNum: 85000,
    currency: "USD",
    badge: "VENTA",
    bedrooms: 2,
    bathrooms: 1,
    area: "140 m²",
    image: "assets/img/casa1.jpg",
    description: "Solida propiedad de estilo tradicional sobre calle asfaltada. Posee living receptor, cocina comedor amplia, 2 habitaciones con placards integrados, lavadero y gran jardín con parrilla."
  },
  {
    id: 5,
    title: "Departamento Piso Alto con Balcón",
    operation: "alquiler",
    type: "departamento",
    location: "Zona Céntrica, Salto",
    priceText: "$ 480.000 / mes",
    priceNum: 480000,
    currency: "ARS",
    badge: "ALQUILER",
    bedrooms: 2,
    bathrooms: 1,
    area: "72 m²",
    image: "assets/img/depto1.jpg",
    description: "Ubicación privilegiada en zona residencial. Ambientes amplios y muy ventilados, placard en ambos dormitorios, ascensor y bajas expensas."
  },
  {
    id: 6,
    title: "Lote Esquina de Gran Superficie",
    operation: "loteo",
    type: "terreno",
    location: "Acceso Oeste, Salto",
    priceText: "USD 32.000",
    priceNum: 32000,
    currency: "USD",
    badge: "LOTEO",
    bedrooms: 0,
    bathrooms: 0,
    area: "650 m²",
    image: "assets/img/lote1.jpg",
    description: "Terreno en esquina estratégico con excelente accesibilidad. Ideal para emprendimiento comercial, galpón o vivienda con amplio parque."
  }
];

// App State
let currentOperationFilter = 'todos';
let currentCategoryFilter = 'todos';
let currentSearchQuery = '';

// DOM Elements & Initialization
document.addEventListener('DOMContentLoaded', () => {
  renderProperties();
  setupValuationCalculator();
});

// Render Property Cards (Traditional Layout)
function renderProperties() {
  const container = document.getElementById('propertiesGrid');
  if (!container) return;

  const filtered = PROPERTIES_DATA.filter(p => {
    const matchesOp = currentOperationFilter === 'todos' || p.operation === currentOperationFilter;
    const matchesCat = currentCategoryFilter === 'todos' || p.type === currentCategoryFilter;
    const matchesQuery = !currentSearchQuery || 
      p.title.toLowerCase().includes(currentSearchQuery.toLowerCase()) || 
      p.location.toLowerCase().includes(currentSearchQuery.toLowerCase());

    return matchesOp && matchesCat && matchesQuery;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem; color: var(--text-muted); background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 8px;">
        <i class="fa-solid fa-house-crack" style="font-size: 3rem; margin-bottom: 1rem; color: var(--brand-purple);"></i>
        <h3>No se encontraron inmuebles que coincidan</h3>
        <p>Ajuste los filtros de búsqueda o envíenos una consulta por WhatsApp.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(p => `
    <div class="prop-card-traditional">
      <div class="prop-card-header">
        <img src="${p.image}" alt="${p.title}" class="prop-card-img" />
        <span class="prop-card-tag">${p.badge}</span>
      </div>
      <div class="prop-card-body">
        <div class="prop-card-price">${p.priceText}</div>
        <h3 class="prop-card-title">${p.title}</h3>
        <div class="prop-card-location">
          <i class="fa-solid fa-location-dot" style="color: var(--brand-purple);"></i>
          <span>${p.location}</span>
        </div>
        <div class="prop-card-features">
          ${p.bedrooms > 0 ? `<div><i class="fa-solid fa-bed"></i> ${p.bedrooms} Dorm.</div>` : ''}
          ${p.bathrooms > 0 ? `<div><i class="fa-solid fa-bath"></i> ${p.bathrooms} Baños</div>` : ''}
          <div><i class="fa-solid fa-vector-square"></i> ${p.area}</div>
        </div>
        <div class="prop-card-footer">
          <button class="btn-card-view" onclick="openPropertyModal(${p.id})">
            VER FICHA
          </button>
          <button class="btn-card-consult" onclick="sendWhatsAppInquiry('${p.title}', '${p.priceText}')">
            <i class="fa-brands fa-whatsapp"></i> CONSULTAR
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Filter setters
function setOpFilter(op, element) {
  currentOperationFilter = op;
  document.querySelectorAll('.search-op-btn').forEach(btn => btn.classList.remove('active'));
  if (element) element.classList.add('active');
  renderProperties();
}

function setCategoryFilter(cat, element) {
  currentCategoryFilter = cat;
  document.querySelectorAll('.pill-btn').forEach(btn => btn.classList.remove('active'));
  if (element) element.classList.add('active');
  renderProperties();
}

// Valuation Calculator
function setupValuationCalculator() {
  const calcOp = document.getElementById('calcOp');
  const calcType = document.getElementById('calcType');
  const calcM2 = document.getElementById('calcM2');
  const calcM2Val = document.getElementById('calcM2Val');
  const resultBox = document.getElementById('calcResultVal');

  if (!calcM2 || !resultBox) return;

  const calculate = () => {
    const m2 = parseInt(calcM2.value, 10);
    calcM2Val.textContent = `${m2} m²`;

    const op = calcOp ? calcOp.value : 'venta';
    const type = calcType ? calcType.value : 'casa';

    if (op === 'venta') {
      let pricePerM2 = 800;
      if (type === 'departamento') pricePerM2 = 950;
      if (type === 'terreno') pricePerM2 = 80;

      const low = Math.round((m2 * pricePerM2 * 0.9) / 1000) * 1000;
      const high = Math.round((m2 * pricePerM2 * 1.15) / 1000) * 1000;
      resultBox.textContent = `USD ${low.toLocaleString('de-DE')} - USD ${high.toLocaleString('de-DE')}`;
    } else {
      let pricePerM2 = 3500;
      if (type === 'departamento') pricePerM2 = 4200;

      const low = Math.round((m2 * pricePerM2 * 0.9) / 5000) * 5000;
      const high = Math.round((m2 * pricePerM2 * 1.1) / 5000) * 5000;
      resultBox.textContent = `$ ${low.toLocaleString('de-DE')} - $ ${high.toLocaleString('de-DE')} / mes`;
    }
  };

  if (calcOp) calcOp.addEventListener('change', calculate);
  if (calcType) calcType.addEventListener('change', calculate);
  calcM2.addEventListener('input', calculate);

  calculate();
}

// Quick View Modal
function openPropertyModal(id) {
  const property = PROPERTIES_DATA.find(p => p.id === id);
  if (!property) return;

  const modal = document.getElementById('propertyModal');
  const body = document.getElementById('modalBody');

  body.innerHTML = `
    <div style="height: 100%; min-height: 320px;">
      <img src="${property.image}" alt="${property.title}" style="width: 100%; height: 100%; object-fit: cover;" />
    </div>
    <div style="padding: 2rem;">
      <span class="prop-card-tag" style="position: static; display: inline-block; margin-bottom: 0.75rem;">
        ${property.badge}
      </span>
      <h2 style="font-size: 1.6rem; margin-bottom: 0.5rem;">${property.title}</h2>
      <div style="font-family: 'Outfit', sans-serif; font-size: 1.6rem; font-weight: 800; color: var(--brand-purple); margin-bottom: 0.75rem;">
        ${property.priceText}
      </div>
      <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.25rem;">
        <i class="fa-solid fa-location-dot" style="color: var(--brand-purple);"></i>
        ${property.location}
      </p>

      <div class="prop-card-features" style="margin-bottom: 1.25rem;">
        ${property.bedrooms > 0 ? `<div><i class="fa-solid fa-bed"></i> <strong>${property.bedrooms}</strong> Dormitorios</div>` : ''}
        ${property.bathrooms > 0 ? `<div><i class="fa-solid fa-bath"></i> <strong>${property.bathrooms}</strong> Baños</div>` : ''}
        <div><i class="fa-solid fa-vector-square"></i> <strong>${property.area}</strong></div>
      </div>

      <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.6; margin-bottom: 1.75rem;">
        ${property.description}
      </p>

      <button class="btn-card-consult" style="width: 100%; padding: 0.85rem;" onclick="sendWhatsAppInquiry('${property.title}', '${property.priceText}')">
        <i class="fa-brands fa-whatsapp"></i> CONSULTAR A JUAN PABLO GAVELA
      </button>
    </div>
  `;

  modal.classList.add('active');
}

function closeModal() {
  const modal = document.getElementById('propertyModal');
  if (modal) modal.classList.remove('active');
}

// WhatsApp Integration
function sendWhatsAppInquiry(title = '', price = '') {
  const phone = '5492474664586';
  let msg = "Hola Juan Pablo, estuve viendo la web de Gavela Negocios Inmobiliarios y quisiera consultar por:";
  if (title) {
    msg += `\n• Propiedad: ${title}\n• Valor: ${price}`;
  }
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

function requestAppraisalWhatsApp() {
  const op = document.getElementById('calcOp')?.value || 'venta';
  const type = document.getElementById('calcType')?.value || 'propiedad';
  const m2 = document.getElementById('calcM2')?.value || '100';
  const est = document.getElementById('calcResultVal')?.textContent || '';

  const phone = '5492474664586';
  const msg = `Hola Juan Pablo! Realicé una consulta de tasación orientativa en la web para una ${type} en ${op} (${m2} m² aprox). Estimación: ${est}. Quisiera coordinar una tasación profesional en Salto.`;
  
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}
