import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Search, 
  Filter, 
  X, 
  ChevronDown, 
  ChevronUp,
  Calendar,
  DollarSign,
  Tag,
  Users,
  Activity,
  Clock,
  Star,
  Shield,
  Menu,
  Home,
  FileText,
  Settings,
  Bell,
  UserCircle,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Briefcase,
  Heart,
  Sparkles,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Linkedin
} from 'lucide-react';

function App() {
  // Estados para los filtros
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [tags, setTags] = useState('');
  const [sort, setSort] = useState('relevance');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  
  // Estados para resultados y UI
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, limit: 6, total: 0, pages: 1 });
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [stats] = useState({
    totalPatients: 1250,
    totalTreatments: 3450,
    satisfaction: 98,
    activeDoctors: 12
  });

  // Función para ejecutar la búsqueda
  const performSearch = async (page = 1) => {
    setLoading(true);
    try {
      const params = {
        q: query,
        category: category || undefined,
        min: minPrice || undefined,
        max: maxPrice || undefined,
        tags: tags || undefined,
        sort: sort,
        page: page,
        limit: pagination.limit,
      };

      const response = await axios.get('http://localhost:3000/api/search', { params });
      
      setResults(response.data.data);
      setPagination(response.data.pagination);
      setCurrentPage(response.data.pagination.page);
    } catch (error) {
      console.error("Error en la búsqueda:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    performSearch(1);
  };

  const clearFilters = () => {
    setQuery('');
    setCategory('');
    setMinPrice('');
    setMaxPrice('');
    setTags('');
    setSort('relevance');
    performSearch(1);
  };

  // Cargar resultados iniciales
  useEffect(() => {
    performSearch(1);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header/Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-[#0284c7] to-[#16a34a] p-2 rounded-xl">
                <Activity className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-[#0284c7] to-[#16a34a] bg-clip-text text-transparent">
                  InteliDent
                </h1>
                <p className="text-xs text-slate-500">Management Solutions</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              <a href="#" className="nav-link">Inicio</a>
              <a href="#" className="nav-link">Pacientes</a>
              <a href="#" className="nav-link">Tratamientos</a>
              <a href="#" className="nav-link">Citas</a>
              <a href="#" className="nav-link">Reportes</a>
            </div>

            {/* Right Side Icons */}
            <div className="hidden md:flex items-center space-x-4">
              <button className="p-2 text-slate-600 hover:text-[#0284c7] transition-colors relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 text-slate-600 hover:text-[#0284c7] transition-colors">
                <Settings className="h-5 w-5" />
              </button>
              <div className="flex items-center space-x-2 border-l pl-4 border-slate-200">
                <UserCircle className="h-8 w-8 text-[#0284c7]" />
                <div className="text-sm">
                  <p className="font-semibold text-slate-800">Dra. Martínez</p>
                  <p className="text-slate-500">Administradora</p>
                </div>
              </div>
            </div>

            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-6 w-6 text-slate-600" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 py-4">
            <div className="flex flex-col space-y-2 px-4">
              <a href="#" className="px-4 py-2 text-slate-600 hover:bg-[#e0f2fe] rounded-lg">Inicio</a>
              <a href="#" className="px-4 py-2 text-slate-600 hover:bg-[#e0f2fe] rounded-lg">Pacientes</a>
              <a href="#" className="px-4 py-2 text-slate-600 hover:bg-[#e0f2fe] rounded-lg">Tratamientos</a>
              <a href="#" className="px-4 py-2 text-slate-600 hover:bg-[#e0f2fe] rounded-lg">Citas</a>
              <a href="#" className="px-4 py-2 text-slate-600 hover:bg-[#e0f2fe] rounded-lg">Reportes</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0284c7] to-[#16a34a] opacity-90"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3')] bg-cover bg-center mix-blend-overlay"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-extrabold text-white mb-6 animate-fade-in">
              Gestión Dental Inteligente
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Digitaliza y centraliza la gestión de tu consultorio odontológico con nuestra plataforma integral
            </p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mt-12">
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 text-white">
                <Users className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">{stats.totalPatients}+</div>
                <div className="text-sm opacity-90">Pacientes Activos</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 text-white">
                <Activity className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">{stats.totalTreatments}</div>
                <div className="text-sm opacity-90">Tratamientos</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 text-white">
                <Star className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">{stats.satisfaction}%</div>
                <div className="text-sm opacity-90">Satisfacción</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 text-white">
                <Briefcase className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">{stats.activeDoctors}</div>
                <div className="text-sm opacity-90">Especialistas</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-8 -mt-16 relative z-10 mb-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Simple Search */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Buscar pacientes, tratamientos, citas..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border-2 border-slate-200 rounded-xl input-focus text-lg"
                />
              </div>
              <button type="submit" className="btn-primary px-8 py-4 text-lg">
                Buscar
              </button>
              <button 
                type="button" 
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className="flex items-center justify-center gap-2 px-6 py-4 border-2 border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors"
              >
                <Filter className="h-5 w-5" />
                <span>Filtros</span>
                {showAdvancedFilters ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
            </div>

            {/* Advanced Filters */}
            {showAdvancedFilters && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-200 animate-fade-in">
                <select 
                  value={category} 
                  onChange={(e) => setCategory(e.target.value)}
                  className="px-4 py-3 border-2 border-slate-200 rounded-lg input-focus"
                >
                  <option value="">Todas las categorías</option>
                  <option value="paciente">👤 Pacientes</option>
                  <option value="tratamiento">🦷 Tratamientos</option>
                  <option value="cita">📅 Citas</option>
                  <option value="producto">🛍️ Productos</option>
                </select>

                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Precio min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-1/2 px-4 py-3 border-2 border-slate-200 rounded-lg input-focus"
                  />
                  <input
                    type="number"
                    placeholder="Precio max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-1/2 px-4 py-3 border-2 border-slate-200 rounded-lg input-focus"
                  />
                </div>

                <input
                  type="text"
                  placeholder="Tags (ej: adulto,urgencia)"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="px-4 py-3 border-2 border-slate-200 rounded-lg input-focus"
                />

                <select 
                  value={sort} 
                  onChange={(e) => setSort(e.target.value)}
                  className="px-4 py-3 border-2 border-slate-200 rounded-lg input-focus"
                >
                  <option value="relevance">⭐ Relevancia</option>
                  <option value="newest">🆕 Más reciente</option>
                  <option value="price_asc">💰 Precio: menor a mayor</option>
                  <option value="price_desc">💰 Precio: mayor a menor</option>
                </select>
              </div>
            )}

            {/* Active Filters */}
            {(query || category || minPrice || maxPrice || tags) && (
              <div className="flex flex-wrap items-center gap-2 pt-4">
                <span className="text-sm text-slate-500">Filtros activos:</span>
                {query && (
                  <span className="filter-chip filter-chip-active">
                    "{query}" <X className="h-3 w-3 inline ml-1 cursor-pointer" onClick={() => setQuery('')} />
                  </span>
                )}
                {category && (
                  <span className="filter-chip filter-chip-active">
                    {category} <X className="h-3 w-3 inline ml-1 cursor-pointer" onClick={() => setCategory('')} />
                  </span>
                )}
                <button 
                  onClick={clearFilters}
                  className="text-sm text-[#0284c7] hover:text-[#0369a1] font-medium"
                >
                  Limpiar todos
                </button>
              </div>
            )}
          </form>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {/* Results Header */}
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-slate-800">
              Resultados {pagination.total > 0 && <span className="text-[#0284c7]">({pagination.total} encontrados)</span>}
            </h2>
            <div className="text-sm text-slate-500">
              Página {currentPage} de {pagination.pages}
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#0284c7] border-t-transparent"></div>
              <p className="mt-4 text-slate-600">Buscando en la base de datos dental...</p>
            </div>
          )}

          {/* Results Grid */}
          {!loading && (
            <>
              {results.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
                  <AlertCircle className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-slate-700 mb-2">No se encontraron resultados</h3>
                  <p className="text-slate-500">Intenta con otros términos de búsqueda o filtros</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.map(item => (
                    <div key={item.id} className="result-item group cursor-pointer">
                      <div className="flex justify-between items-start mb-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold
                          ${item.category === 'paciente' ? 'bg-blue-100 text-blue-700' : ''}
                          ${item.category === 'tratamiento' ? 'bg-green-100 text-green-700' : ''}
                          ${item.category === 'cita' ? 'bg-purple-100 text-purple-700' : ''}
                          ${item.category === 'producto' ? 'bg-orange-100 text-orange-700' : ''}
                        `}>
                          {item.category}
                        </span>
                        <Heart className="h-5 w-5 text-slate-300 hover:text-red-500 transition-colors" />
                      </div>
                      
                      <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-[#0284c7] transition-colors">
                        {item.title}
                      </h3>
                      
                      <p className="text-slate-600 mb-4 line-clamp-2">{item.description}</p>
                      
                      <div className="space-y-2 mb-4">
                        {item.price && (
                          <div className="flex items-center text-sm text-slate-500">
                            <DollarSign className="h-4 w-4 mr-2 text-green-600" />
                            <span className="font-semibold text-slate-700">${item.price}</span>
                          </div>
                        )}
                        <div className="flex items-center text-sm text-slate-500">
                          <Tag className="h-4 w-4 mr-2 text-[#0284c7]" />
                          <span>{item.tags.join(', ')}</span>
                        </div>
                        <div className="flex items-center text-sm text-slate-500">
                          <Calendar className="h-4 w-4 mr-2 text-[#16a34a]" />
                          <span>{new Date(item.date).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </div>
                      </div>
                      
                      <button className="w-full bg-slate-50 hover:bg-[#e0f2fe] text-slate-600 hover:text-[#0284c7] font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                        Ver detalles <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* Pagination */}
          {pagination.pages > 1 && !loading && (
            <div className="flex justify-center items-center space-x-4 mt-8">
              <button
                onClick={() => performSearch(currentPage - 1)}
                disabled={currentPage <= 1}
                className="px-6 py-3 border-2 border-slate-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
              >
                Anterior
              </button>
              
              <div className="flex space-x-2">
                {Array.from({ length: Math.min(5, pagination.pages) }, (_, i) => {
                  let pageNum;
                  if (pagination.pages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= pagination.pages - 2) {
                    pageNum = pagination.pages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  
                  return (
                    <button
                      key={pageNum}
                      onClick={() => performSearch(pageNum)}
                      className={`w-10 h-10 rounded-lg font-medium transition-colors
                        ${currentPage === pageNum 
                          ? 'bg-[#0284c7] text-white' 
                          : 'hover:bg-slate-100 text-slate-600'
                        }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => performSearch(currentPage + 1)}
                disabled={currentPage >= pagination.pages}
                className="px-6 py-3 border-2 border-slate-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
              >
                Siguiente
              </button>
            </div>
          )}
        </div>

        {/* Features Section */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-12">
            Soluciones Integrales para tu Consultorio
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="stat-card text-center">
              <div className="bg-[#e0f2fe] w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-[#0284c7]" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Expediente Digital</h3>
              <p className="text-slate-600">Acceso seguro a historiales clínicos desde cualquier dispositivo</p>
            </div>
            
            <div className="stat-card text-center">
              <div className="bg-[#dcfce7] w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-[#16a34a]" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Agendamiento Online</h3>
              <p className="text-slate-600">Pacientes pueden agendar sus citas 24/7 automáticamente</p>
            </div>
            
            <div className="stat-card text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Dashboard Analítico</h3>
              <p className="text-slate-600">Métricas en tiempo real para la toma de decisiones</p>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mt-20 bg-[#0284c7] rounded-3xl p-12 text-white">
          <h2 className="text-3xl font-bold text-center mb-12">Lo que dicen nuestros clientes</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
              <div className="flex items-center mb-4">
                <UserCircle className="h-12 w-12 mr-4" />
                <div>
                  <p className="font-bold text-lg">Dr. Carlos Ruiz</p>
                  <p className="text-sm opacity-90">Clínica Dental Ruiz</p>
                </div>
              </div>
              <p className="italic">"InteliDent transformó completamente nuestra gestión. Redujimos el tiempo administrativo en un 60%."</p>
              <div className="flex mt-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />)}
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
              <div className="flex items-center mb-4">
                <UserCircle className="h-12 w-12 mr-4" />
                <div>
                  <p className="font-bold text-lg">Dra. Laura Méndez</p>
                  <p className="text-sm opacity-90">Sonrisas Perfectas</p>
                </div>
              </div>
              <p className="italic">"La búsqueda avanzada me permite encontrar cualquier historial en segundos. ¡Es increíblemente eficiente!"</p>
              <div className="flex mt-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />)}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Activity className="h-8 w-8 text-[#0284c7]" />
                <span className="text-xl font-bold">InteliDent</span>
              </div>
              <p className="text-slate-400 text-sm">
                Transformando la gestión dental con tecnología de vanguardia.
              </p>
              <div className="flex space-x-4 mt-4">
                <Facebook className="h-5 w-5 text-slate-400 hover:text-[#0284c7] cursor-pointer transition-colors" />
                <Twitter className="h-5 w-5 text-slate-400 hover:text-[#0284c7] cursor-pointer transition-colors" />
                <Instagram className="h-5 w-5 text-slate-400 hover:text-[#0284c7] cursor-pointer transition-colors" />
                <Linkedin className="h-5 w-5 text-slate-400 hover:text-[#0284c7] cursor-pointer transition-colors" />
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-lg mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-[#0284c7] transition-colors">Sobre Nosotros</a></li>
                <li><a href="#" className="hover:text-[#0284c7] transition-colors">Servicios</a></li>
                <li><a href="#" className="hover:text-[#0284c7] transition-colors">Precios</a></li>
                <li><a href="#" className="hover:text-[#0284c7] transition-colors">Blog</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-bold text-lg mb-4">Soporte</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-[#0284c7] transition-colors">Centro de Ayuda</a></li>
                <li><a href="#" className="hover:text-[#0284c7] transition-colors">Documentación</a></li>
                <li><a href="#" className="hover:text-[#0284c7] transition-colors">Tutoriales</a></li>
                <li><a href="#" className="hover:text-[#0284c7] transition-colors">Contacto</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-lg mb-4">Contacto</h4>
              <ul className="space-y-2 text-slate-400">
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>Av. Tecnológico #123</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>+52 442 123 4567</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>info@intelident.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400 text-sm">
            <p>&copy; 2024 InteliDent Management Solutions. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;