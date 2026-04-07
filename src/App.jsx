import { useState, useEffect } from 'react'
import { db } from './firebase'
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from 'firebase/firestore'
import './App.css'

// Definimos las categorías disponibles para que sean siempre las mismas
const CATEGORIAS = ["General", "Informática", "Humor Negro", "Cortos", "Papá/Cuñado", "Picantes"];

function App() {
  // ESTADO DE DATOS
  const [chistes, setChistes] = useState([]);
  
  // ESTADO DEL FORMULARIO
  const [nuevoChiste, setNuevoChiste] = useState("");
  const [autor, setAutor] = useState("");
  const [categoria, setCategoria] = useState("General"); 

  // ESTADO DE NAVEGACIÓN
  const [vista, setVista] = useState('menu'); 

  // ESTADO DEL CHISTE ALEATORIO
  const [chisteRandomActual, setChisteRandomActual] = useState(null);

  // ESTADO PARA FILTROS
  const [filtroTexto, setFiltroTexto] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("Seleccionar");

  // 1. LEER CHISTES AL INICIAR
  useEffect(() => {
    const q = query(collection(db, "chistes"), orderBy("fecha", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const lista = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setChistes(lista);
    });
    return () => unsubscribe();
  }, []);

  // 2. GUARDAR CHISTE
  const enviarChiste = async (e) => {
    e.preventDefault(); 
    // Aunque tenemos 'required' en el HTML, mantenemos esta validación por seguridad
    if(nuevoChiste.trim() === "") return; 

    try {
      await addDoc(collection(db, "chistes"), {
        texto: nuevoChiste,
        autor: autor || "Anónimo", 
        categoria: categoria || "Indefinida", 
        fecha: serverTimestamp() 
      });
      setNuevoChiste(""); 
      alert("¡Chiste guardado!"); 
      setVista('menu'); 
    } catch (error) {
      console.error("Error: ", error);
    }
  }

  // LÓGICA DE CHISTE ALEATORIO
  const seleccionarNuevoAleatorio = () => {
    if (chistes.length === 0) return;
    const indice = Math.floor(Math.random() * chistes.length);
    setChisteRandomActual(chistes[indice]);
  };

  const irAAleatorio = () => {
    seleccionarNuevoAleatorio(); 
    setVista('aleatorio');
  };

  // --- COMPONENTES DE LA INTERFAZ ---

  const BotonVolver = () => (
    <button onClick={() => setVista('menu')} className="btn-back">
      ⬅ Volver al Menú
    </button> 
  );

  return (
    <div className="app-container">
      
      {/* 1. VISTA MENÚ PRINCIPAL */}
      {vista === 'menu' && (
        <div className="menu-view">
          <h1 className="title">🤣 La Chistoteca</h1>
          <p className="subtitle">Tenemos {chistes.length} chistes en la base de datos</p>
          
          <button onClick={() => setVista('formulario')} className="btn-menu" style={{ backgroundColor: '#4CAF50' }}>
            ✍️ Introducir Nuevo Chiste
          </button>
          
          <button onClick={irAAleatorio} className="btn-menu" style={{ backgroundColor: '#2196F3' }}>
            🎲 ¡Cuéntame uno random!
          </button>
          
          <button onClick={() => setVista('busqueda')} className="btn-menu" style={{ backgroundColor: '#FF9800' }}>
            🔍 Buscar / Ver Todos
          </button>
        </div>
      )}

      {/* 2. VISTA FORMULARIO */}
      {vista === 'formulario' && (
        <div>
          <BotonVolver />
          <h2 style={{ textAlign: 'center' }}>Añadir nuevo chiste</h2>
          <form onSubmit={enviarChiste} className="form-container">
            
            <label className="form-label">Categoría:</label>
            <select 
              value={categoria} 
              onChange={(e) => setCategoria(e.target.value)}
              className="input-field"
            >
              {CATEGORIAS.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>

            <label className="form-label">Autor:</label>
            <input 
              type="text" 
              placeholder="Tu nombre (opcional)" 
              value={autor}
              onChange={(e) => setAutor(e.target.value)}
              className="input-field"
            />

            <label className="form-label">Chiste:</label>
            <textarea 
              required 
              placeholder="Escribe aquí el chiste..." 
              value={nuevoChiste}
              onChange={(e) => setNuevoChiste(e.target.value)}
              className="input-field textarea-field"
            />
            
            <button type="submit" className="btn-menu" style={{ backgroundColor: '#4CAF50', width: '100%', maxWidth: 'none', marginTop: '10px' }}>
              Guardar
            </button>
          </form>
        </div>
      )}

      {/* 3. VISTA ALEATORIO */}
      {vista === 'aleatorio' && (
        <div className="random-view">
          <div style={{ alignSelf: 'flex-start' }}><BotonVolver /></div>
          
          {chisteRandomActual ? (
            <div className="joke-card">
              <span className="joke-category-badge">{chisteRandomActual.categoria || 'General'}</span>
              <h2 className="joke-text">{chisteRandomActual.texto}</h2>
              <p className="joke-author">— {chisteRandomActual.autor}</p>
              
              <button onClick={seleccionarNuevoAleatorio} className="btn-refresh">
                🔄 Otro chiste
              </button>
            </div>
          ) : (
             <p>No hay chistes o están cargando...</p>
          )}
        </div>
      )}

      {/* 4. VISTA BUSCADOR */}
      {vista === 'busqueda' && (
        <div>
           <BotonVolver />
           <h2 style={{ textAlign: 'center' }}>Buscador de Chistes</h2>
           
           <div className="search-controls">
             <p style={{margin: '0', fontSize: '0.9em', color: '#666'}}>Selecciona una categoría para empezar:</p>
             
             <select 
                value={filtroCategoria} 
                onChange={(e) => setFiltroCategoria(e.target.value)}
                className="input-field" 
             >
                <option value="Seleccionar">-- Selecciona una categoría --</option>
                <option value="Todas">👀 Ver todos los chistes</option>
                {CATEGORIAS.map(cat => <option key={cat} value={cat}>{cat}</option>)}
             </select>

             <input 
               type="text" 
               placeholder="Filtrar por palabra clave..." 
               value={filtroTexto}
               onChange={(e) => setFiltroTexto(e.target.value)}
               className="input-field"
             />
           </div>

           <div>
             {chistes
               .filter(c => {
                  if (filtroCategoria === "Seleccionar") return false;
                  return filtroCategoria === "Todas" || c.categoria === filtroCategoria;
               })
               .filter(c => c.texto.toLowerCase().includes(filtroTexto.toLowerCase()) || (c.autor && c.autor.toLowerCase().includes(filtroTexto.toLowerCase())))
               .map(chiste => (
                 <div key={chiste.id} className="joke-item">
                   <div className="joke-item-meta">
                      <span className="joke-item-author">{chiste.autor}</span>
                      <span className="joke-item-category">{chiste.categoria || 'General'}</span>
                   </div>
                   <p style={{ margin: 0, fontSize: '1.1em', whiteSpace: 'pre-wrap' }}>{chiste.texto}</p>
                 </div>
               ))
             }
             
             {filtroCategoria === "Seleccionar" && (
                <p className="no-results">
                  ☝️ Selecciona una categoría arriba para ver los chistes.
                </p>
             )}
           </div>
        </div>
      )}
    </div>
  )
}

export default App