// backend/server.js - Versión ES Modules
import express from 'express';
import cors from 'cors';

const app = express();
const port = 3000;

// Habilita CORS
app.use(cors());

// 5.1 DATASET INTELIDENT (Ejemplo)
const dentalData = [
  { id: 1, title: "Limpieza Dental", description: "Limpieza profunda con ultrasonido.", category: "tratamiento", tags: ["limpieza", "adulto"], price: 80, date: "2024-01-10" },
  { id: 2, title: "Blanqueamiento Dental", description: "Blanqueamiento con láser.", category: "tratamiento", tags: ["estetica", "adulto"], price: 250, date: "2024-02-05" },
  { id: 3, title: "Juan Pérez", description: "Paciente regular, alergia a la penicilina.", category: "paciente", tags: ["adulto", "alergico"], price: null, date: "2023-05-20" },
  { id: 4, title: "María García", description: "Paciente, tratamiento de ortodoncia.", category: "paciente", tags: ["adulto", "ortodoncia"], price: null, date: "2023-11-12" },
  { id: 5, title: "Consulta de Urgencia", description: "Revisión por dolor de muela.", category: "cita", tags: ["urgencia", "adulto"], price: 45, date: "2024-03-01" },
  { id: 6, title: "Cepillo Eléctrico", description: "Cepillo de cabeza rotatoria.", category: "producto", tags: ["higiene", "adulto"], price: 95, date: "2024-04-18" },
  { id: 7, title: "Sellador de Fisuras", description: "Aplicación de sellador para niños.", category: "tratamiento", tags: ["niños", "prevencion"], price: 35, date: "2024-02-20" },
  { id: 8, title: "Revisión Semestral", description: "Cita de control para niños.", category: "cita", tags: ["niños", "control"], price: 40, date: "2024-03-15" },
];

// ENDPOINT PRINCIPAL DE BÚSQUEDA
app.get('/api/search', (req, res) => {
  // 4.1 Extraer parámetros de la query
  let { q = '', category, min, max, tags, sort = 'relevance', page = 1, limit = 10 } = req.query;

  // Convertir tipos de datos
  page = parseInt(page);
  limit = parseInt(limit);
  const minPrice = min ? parseFloat(min) : null;
  const maxPrice = max ? parseFloat(max) : null;
  const tagArray = tags ? tags.split(',').map(tag => tag.trim()) : [];

  // 5.2 Lógica de búsqueda (FILTRADO)
  let results = dentalData.filter(item => {
    // --- Búsqueda Simple (por 'q') ---
    let matchesQuery = true;
    if (q && q.trim() !== '') {
      const searchTerm = q.trim().toLowerCase();
      // Busca en título, descripción y tags
      const titleMatch = item.title.toLowerCase().includes(searchTerm);
      const descMatch = item.description.toLowerCase().includes(searchTerm);
      const tagsMatch = item.tags.some(tag => tag.toLowerCase().includes(searchTerm));
      matchesQuery = titleMatch || descMatch || tagsMatch;
    }

    // --- Filtros Avanzados ---
    const matchesCategory = category ? item.category === category : true;
    const matchesPrice = (minPrice !== null ? (item.price !== null && item.price >= minPrice) : true) &&
                         (maxPrice !== null ? (item.price !== null && item.price <= maxPrice) : true);
    const matchesTags = tagArray.length > 0 ? tagArray.some(tag => item.tags.includes(tag)) : true;

    return matchesQuery && matchesCategory && matchesPrice && matchesTags;
  });

  // --- Cálculo de Score (Relevancia) para ordenamiento---
  if (q && q.trim() !== '') {
    const searchTerm = q.trim().toLowerCase();
    results = results.map(item => {
      let score = 0;
      if (item.title.toLowerCase().includes(searchTerm)) score += 10;
      if (item.tags.some(tag => tag.toLowerCase().includes(searchTerm))) score += 5;
      if (item.description.toLowerCase().includes(searchTerm)) score += 1;
      return { ...item, score };
    });
  } else {
    results = results.map(item => ({ ...item, score: 0 }));
  }

  // --- Ordenamiento (SORT) ---
  if (sort === 'newest') {
    results.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else if (sort === 'price_asc') {
    results.sort((a, b) => (a.price || 0) - (b.price || 0));
  } else if (sort === 'price_desc') {
    results.sort((a, b) => (b.price || 0) - (a.price || 0));
  } else {
    results.sort((a, b) => b.score - a.score);
  }

  // --- Paginación ---
  const total = results.length;
  const start = (page - 1) * limit;
  const end = start + limit;
  const paginatedItems = results.slice(start, end);

  // --- Respuesta Final ---
  res.json({
    success: true,
    query: q,
    filters: { category: category || null, min, max, tags: tagArray, sort },
    pagination: {
      page: page,
      limit: limit,
      total: total,
      pages: Math.ceil(total / limit)
    },
    data: paginatedItems
  });
});

app.listen(port, () => {
  console.log(`🦷 InteliDent API listening at http://localhost:${port}`);
});