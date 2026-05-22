import { useRef, useState } from 'react';

export default function MuroCompacto() {
  const textareaRef = useRef(null);
  
  const [posts, setPosts] = useState([
    { id: 1, author: "Gaston", content: "Holii =D" }
  ]);

  const controlarPublicacion = (e) => {
    e.preventDefault();
    const nuevoTexto = textareaRef.current.value;

    if (!nuevoTexto.trim()) return;

    setPosts([
      { id: Date.now(), author: "Emi", content: nuevoTexto },
      ...posts
    ]);

    textareaRef.current.value = '';
  };

  const hacerFocoEnTextarea = () => {
    textareaRef.current.focus();
  };

  return (
    <div className="bg-slate-50 min-h-screen p-4 sm:p-8 font-sans antialiased text-slate-800">
      <div className="max-w-xl mx-auto">
        
        {/* Encabezado de la App */}
        <header className="mb-8 text-center sm:text-left">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
            Red social simple
          </h1>
          <p className="text-xs text-slate-400 mt-1">Mensajería instantánea</p>
        </header>
        
        {/* Caja de creación de Post */}
        <form 
          onSubmit={controlarPublicacion} 
          className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 mb-6 transition-all focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-400"
        >
          <div className="flex items-start space-x-3">
            {/* Avatar Simulado */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold text-sm shadow-sm flex-shrink-0">
              
            </div>
            
            <textarea 
              ref={textareaRef}
              placeholder="¿Qué estás pensando?" 
              className="w-full resize-none border-none text-slate-700 placeholder-slate-400 text-sm pt-2 focus:outline-none focus:ring-0"
              rows="3"
            />
          </div>
          
          <div className="flex justify-end border-t border-slate-50 pt-3 mt-3">
            <button 
              type="submit" 
              className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700 active:scale-95 transition-all shadow-sm shadow-indigo-100"
            >
              Publicar
            </button>
          </div>
        </form>

        {/* Listado de Posts */}
        <div className="space-y-4">
          {posts.map(post => (
            <div 
              key={post.id} 
              className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:border-slate-200 transition-all"
            >
              {/* Encabezado del Post */}
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-xs border border-slate-200">
                  {post.author[0].toUpperCase()}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">{post.author}</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Hace un momento</p>
                </div>
              </div>
              
              {/* Contenido */}
              <p className="text-slate-600 text-sm leading-relaxed mb-4 pl-1">
                {post.content}
              </p>
              
              {/* Acciones */}
              <div className="border-t border-slate-50 pt-3 flex items-center">
                <button 
                  type="button"
                  onClick={hacerFocoEnTextarea} 
                  className="flex items-center space-x-1.5 text-xs text-slate-500 font-semibold hover:text-indigo-600 transition-colors bg-slate-50 hover:bg-indigo-50 px-3 py-1.5 rounded-lg"
                >
                  <span>💬</span>
                  <span>Responder / Crear otro</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}