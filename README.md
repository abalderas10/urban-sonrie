# Urban Sonríe - Clínica Dental

Sitio web moderno y responsivo para Urban Sonríe, una clínica dental de vanguardia especializada en ortodoncia invisible, implantes dentales y estética dental.

## 🚀 Tecnologías Utilizadas

- **Next.js 14** - Framework de React con App Router
- **TypeScript** - Tipado estático para JavaScript
- **Tailwind CSS** - Framework de CSS utilitario
- **Framer Motion** - Librería de animaciones
- **React** - Librería de interfaz de usuario

## 📁 Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página de inicio
│   ├── sobre-nosotros/    # Página "Sobre Nosotros"
│   ├── servicios/         # Páginas de servicios
│   ├── membresias/        # Página de membresías
│   ├── sitemap.ts         # Sitemap automático
│   └── robots.ts          # Robots.txt automático
├── components/            # Componentes reutilizables
│   ├── ui/               # Componentes de UI básicos
│   ├── common/           # Componentes comunes
│   ├── Header.tsx        # Header del sitio
│   └── Footer.tsx        # Footer del sitio
└── lib/                  # Utilidades y configuraciones
    └── metadata.ts       # Metadatos SEO
```

## 🎨 Características

### Diseño y UX
- ✅ Diseño responsivo y moderno
- ✅ Paleta de colores consistente (azul/teal)
- ✅ Animaciones suaves con Framer Motion
- ✅ Componentes reutilizables
- ✅ Navegación intuitiva
- ✅ Optimizado para dispositivos móviles
- ✅ Tarjetas de servicios interactivas
- ✅ Planes de membresía con diseño mejorado

### SEO y Rendimiento
- ✅ Metadatos optimizados para SEO
- ✅ Sitemap automático
- ✅ Robots.txt configurado
- ✅ Optimización de imágenes
- ✅ Headers de seguridad
- ✅ Compresión habilitada

### Páginas Implementadas
- ✅ Página de inicio con hero, servicios y testimonios
- ✅ Sobre Nosotros (historia, equipo, tecnología)
- ✅ Servicios principales con páginas detalladas:
  - ✅ Estética Dental
  - ✅ Carillas Dentales
  - ✅ Blanqueamiento Dental
  - ✅ Endodoncia
  - ✅ Rehabilitación Oral
  - ✅ Ortodoncia Invisible
  - ✅ Ortodoncia Tradicional
  - ✅ Odontopediatría
  - ✅ Servicios Generales
- ✅ Membresías con 4 planes (incluyendo plan gratuito)

### Planes de Membresía

1. **Plan Free (Gratuito)**
   - Limpieza dental gratuita
   - Diagnóstico 360° con tomografía (si es necesario)
   - Suscripción a descuentos y promociones por email

2. **Sonrisa Esencial**
   - Plan básico con servicios fundamentales
   - Descuentos en tratamientos

3. **Sonrisas en Familia**
   - Plan familiar con cobertura extendida
   - Descuentos especiales para múltiples miembros

4. **Sonrisas Corporativas**
   - Plan empresarial para organizaciones
   - Atención prioritaria y descuentos corporativos

## 🛠️ Instalación y Desarrollo

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd urban-sonrie

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

El sitio estará disponible en `http://localhost:3000`

### Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Construir para producción
npm run start        # Ejecutar build de producción
npm run lint         # Ejecutar ESLint
```

## 🚀 Despliegue en Vercel

### Despliegue Automático

1. **Conectar con GitHub:**
   - Sube el código a un repositorio de GitHub
   - Ve a [vercel.com](https://vercel.com)
   - Conecta tu cuenta de GitHub
   - Importa el repositorio

2. **Configuración:**
   - Framework: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

3. **Variables de Entorno (si es necesario):**
   ```
   NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
   ```

### Despliegue Manual

```bash
# Instalar Vercel CLI
npm i -g vercel

# Hacer login
vercel login

# Desplegar
vercel --prod
```

## 🔧 Configuración

### Personalización

1. **Metadatos SEO:** Edita `src/lib/metadata.ts`
2. **Colores y estilos:** Modifica `tailwind.config.js`
3. **Configuración de Next.js:** Ajusta `next.config.js`
4. **Configuración de Vercel:** Modifica `vercel.json`
5. **Servicios:** Añade nuevos servicios en `src/app/servicios/`
6. **Planes de membresía:** Modifica `src/components/MembresiaClient.tsx`

### Imágenes

Coloca las imágenes en la carpeta `public/images/` y actualiza las referencias en los componentes.

## 📱 Responsive Design

El sitio está optimizado para:
- 📱 Móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1440px+)

## 🔒 Seguridad

- Headers de seguridad configurados
- Protección XSS
- Protección contra clickjacking
- Content Security Policy para SVGs

## 📈 Performance

- Optimización automática de imágenes
- Compresión gzip habilitada
- Lazy loading de componentes
- Cache optimizado para assets estáticos
- Eliminación de console.logs en producción

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Contacto

**Urban Sonríe**
- Website: [https://urban-sonrie.com](https://urban-sonrie.com)
- Email: info@urban-sonrie.com
- Teléfono: +1 (555) 123-4567

---

**Desarrollado con ❤️ para Urban Sonríe**
