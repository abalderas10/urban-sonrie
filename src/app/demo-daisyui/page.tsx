import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Demo daisyUI - Urban Sonríe',
  description: 'Demostración de componentes daisyUI integrados en Urban Sonríe',
};

export default function DemoDaisyUIPage() {
  return (
    <div className="min-h-screen bg-base-200 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-base-content mb-4">
            Demo de Componentes daisyUI
          </h1>
          <p className="text-lg text-base-content/70">
            Ejemplos de componentes UI mejorados con daisyUI
          </p>
        </div>

        {/* Buttons Section */}
        <div className="card bg-base-100 shadow-xl mb-8">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-6">Botones</h2>
            <div className="flex flex-wrap gap-4">
              <button className="btn btn-primary">Primario</button>
              <button className="btn btn-secondary">Secundario</button>
              <button className="btn btn-accent">Acento</button>
              <button className="btn btn-ghost">Fantasma</button>
              <button className="btn btn-outline">Contorno</button>
              <button className="btn btn-info">Info</button>
              <button className="btn btn-success">Éxito</button>
              <button className="btn btn-warning">Advertencia</button>
              <button className="btn btn-error">Error</button>
            </div>
            <div className="flex flex-wrap gap-4 mt-4">
              <button className="btn btn-primary btn-lg">Grande</button>
              <button className="btn btn-primary btn-md">Mediano</button>
              <button className="btn btn-primary btn-sm">Pequeño</button>
              <button className="btn btn-primary btn-xs">Extra Pequeño</button>
            </div>
          </div>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300">
            <figure className="px-4 pt-4">
              <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center border border-blue-200">
                <div className="text-center">
                  <svg className="w-16 h-16 text-blue-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <span className="text-blue-600 text-sm font-medium">Cuidado Dental</span>
                </div>
              </div>
            </figure>
            <div className="card-body">
              <h2 className="card-title text-lg">
                Limpieza Dental
                <div className="badge badge-primary badge-sm">Popular</div>
              </h2>
              <p className="text-sm text-base-content/70">Limpieza profunda y revisión completa para mantener tu sonrisa saludable.</p>
              <div className="card-actions justify-between items-center mt-4">
                <span className="text-2xl font-bold text-primary">$80</span>
                <button className="btn btn-primary btn-sm">Reservar</button>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="card-body">
              <div className="flex items-start gap-4 mb-4">
                <div className="avatar placeholder">
                  <div className="bg-gradient-to-br from-pink-100 to-pink-200 text-pink-600 rounded-full w-12 h-12 flex items-center justify-center border border-pink-200">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-base-content">María García</h3>
                  <div className="rating rating-sm mb-2">
                    <input type="radio" name="rating-1" className="mask mask-star-2 bg-orange-400" />
                    <input type="radio" name="rating-1" className="mask mask-star-2 bg-orange-400" />
                    <input type="radio" name="rating-1" className="mask mask-star-2 bg-orange-400" />
                    <input type="radio" name="rating-1" className="mask mask-star-2 bg-orange-400" />
                    <input type="radio" name="rating-1" className="mask mask-star-2 bg-orange-400" defaultChecked />
                  </div>
                </div>
                <div className="badge badge-secondary badge-sm">Verificado</div>
              </div>
              <blockquote className="text-base-content/80 italic">
                "Excelente atención y resultados increíbles. El equipo es muy profesional y me sentí cómoda durante todo el tratamiento. Recomiendo Urban Sonríe al 100%."
              </blockquote>
              <div className="text-xs text-base-content/50 mt-3">Hace 2 semanas</div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-teal-500 to-teal-600 text-white shadow-xl hover:shadow-2xl transition-all duration-300 border border-teal-400">
            <div className="card-body">
              <div className="flex items-center justify-between mb-4">
                <h2 className="card-title text-xl">
                  <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  Plan Premium
                </h2>
                <div className="badge badge-accent badge-sm">Más Popular</div>
              </div>
              <p className="text-teal-100 mb-4">Tratamiento completo con seguimiento personalizado y garantía extendida.</p>
                <ul className="text-sm text-teal-100 space-y-2 mb-6">
                <li className="flex items-center">
                  <svg className="w-4 h-4 mr-2 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Consulta inicial gratuita
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 mr-2 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Seguimiento por 6 meses
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 mr-2 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Garantía de satisfacción
                </li>
              </ul>
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <span className="text-3xl font-bold">$299</span>
                  <span className="text-teal-200 text-sm ml-1">/mes</span>
                  </div>
                  <span className="text-xs text-teal-200 line-through">$399</span>
              </div>
              <div className="card-actions">
                <button className="btn btn-accent btn-block hover:btn-accent-focus">Contratar Ahora</button>
              </div>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="card bg-base-100 shadow-xl mb-8">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-6">Formulario de Contacto</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Nombre</span>
                </label>
                <input type="text" placeholder="Tu nombre" className="input input-bordered" />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Email</span>
                </label>
                <input type="email" placeholder="tu@email.com" className="input input-bordered" />
              </div>
              <div className="form-control md:col-span-2">
                <label className="label">
                  <span className="label-text">Servicio de Interés</span>
                </label>
                <select className="select select-bordered" defaultValue="">
                  <option disabled value="">Selecciona un servicio</option>
                  <option>Limpieza Dental</option>
                  <option>Blanqueamiento</option>
                  <option>Ortodoncia</option>
                  <option>Implantes</option>
                  <option>Estética Dental</option>
                </select>
              </div>
              <div className="form-control md:col-span-2">
                <label className="label">
                  <span className="label-text">Mensaje</span>
                </label>
                <textarea className="textarea textarea-bordered h-24" placeholder="Cuéntanos sobre tu consulta..."></textarea>
              </div>
              <div className="form-control md:col-span-2">
                <label className="cursor-pointer label justify-start gap-2">
                  <input type="checkbox" className="checkbox checkbox-primary" />
                  <span className="label-text">Acepto los términos y condiciones</span>
                </label>
              </div>
              <div className="md:col-span-2">
                <button className="btn btn-primary btn-block">Enviar Mensaje</button>
              </div>
            </div>
          </div>
        </div>

        {/* Alert Section */}
        <div className="space-y-4 mb-8">
          <div className="alert alert-info">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span>Información: Todos los componentes están estilizados con daisyUI.</span>
          </div>
          <div className="alert alert-success">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span>¡Éxito! daisyUI se ha integrado correctamente.</span>
          </div>
          <div className="alert alert-warning">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.728-.833-2.498 0L3.316 16.5c-.77.833.192 2.5 1.732 2.5z" /></svg>
            <span>Advertencia: Recuerda personalizar los temas según tu marca.</span>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats stats-vertical lg:stats-horizontal shadow-xl bg-base-100 w-full mb-8">
          <div className="stat place-items-center">
            <div className="stat-figure text-primary">
              <div className="avatar placeholder">
                <div className="bg-primary/10 text-primary rounded-full w-16 h-16 flex items-center justify-center">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A2.01 2.01 0 0 0 18 7h-4c-.8 0-1.5.6-1.96 1.37L9.5 16H12v6h8zM12.5 11.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S11 9.17 11 10s.67 1.5 1.5 1.5zM5.5 6c1.11 0 2-.89 2-2s-.89-2-2-2-2 .89-2 2 .89 2 2 2zm2 16v-6H10l-2.54-7.63A2.01 2.01 0 0 0 5.5 7h-2c-.8 0-1.5.6-1.96 1.37L0 16h2.5v6h5z"/>
                  </svg>
                </div>
              </div>
            </div>
            <div className="stat-title text-base-content/60">Pacientes Satisfechos</div>
            <div className="stat-value text-primary text-4xl font-bold">1,200+</div>
            <div className="stat-desc text-success">
              <svg className="w-4 h-4 inline mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              ↗︎ 21% más que el mes pasado
            </div>
          </div>
          
          <div className="stat place-items-center">
            <div className="stat-figure text-secondary">
              <div className="avatar placeholder">
                <div className="bg-secondary/10 text-secondary rounded-full w-16 h-16 flex items-center justify-center">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                  </svg>
                </div>
              </div>
            </div>
            <div className="stat-title text-base-content/60">Tratamientos</div>
            <div className="stat-value text-secondary text-4xl font-bold">2,400+</div>
            <div className="stat-desc text-info">Realizados este año</div>
          </div>
          
          <div className="stat place-items-center">
            <div className="stat-figure text-accent">
              <div className="avatar placeholder">
                <div className="bg-accent/10 text-accent rounded-full w-16 h-16 flex items-center justify-center">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
              </div>
            </div>
            <div className="stat-title text-base-content/60">Años de Experiencia</div>
            <div className="stat-value text-accent text-4xl font-bold">15+</div>
            <div className="stat-desc text-warning">En odontología especializada</div>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center">
          <a href="/" className="btn btn-outline btn-lg">
            ← Volver al Inicio
          </a>
        </div>
      </div>
    </div>
  );
}