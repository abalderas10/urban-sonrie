import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Términos y Condiciones | Urban Sonríe',
  description: 'Términos y condiciones de uso de los servicios de Urban Sonríe. Conoce nuestras políticas y condiciones.',
};

export default function TerminosPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Términos y Condiciones
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              Bienvenido a Urban Sonríe. Estos términos y condiciones describen las reglas y regulaciones para el uso de nuestros servicios y sitio web.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Aceptación de los Términos
            </h2>
            <p className="text-gray-600 mb-6">
              Al acceder y utilizar nuestros servicios, usted acepta estar sujeto a estos términos y condiciones. Si no está de acuerdo con alguna parte de estos términos, no debe utilizar nuestros servicios.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Servicios Médicos
            </h2>
            <p className="text-gray-600 mb-4">
              Urban Sonríe proporciona servicios de atención dental profesional. Nuestros servicios incluyen:
            </p>
            <ul className="list-disc list-inside text-gray-600 mb-6">
              <li>Consultas y exámenes dentales</li>
              <li>Tratamientos preventivos y correctivos</li>
              <li>Procedimientos especializados</li>
              <li>Servicios de emergencia dental</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Responsabilidades del Paciente
            </h2>
            <p className="text-gray-600 mb-4">
              Como paciente, usted se compromete a:
            </p>
            <ul className="list-disc list-inside text-gray-600 mb-6">
              <li>Proporcionar información médica precisa y completa</li>
              <li>Seguir las instrucciones de tratamiento prescritas</li>
              <li>Asistir a las citas programadas o cancelar con anticipación</li>
              <li>Realizar los pagos según los términos acordados</li>
              <li>Mantener una comunicación respetuosa con el personal</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Política de Citas
            </h2>
            <p className="text-gray-600 mb-6">
              Las citas deben ser canceladas con al menos 24 horas de anticipación. Las cancelaciones tardías o no presentarse pueden resultar en cargos adicionales.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Política de Pagos
            </h2>
            <p className="text-gray-600 mb-6">
              Los pagos son requeridos al momento del servicio, a menos que se hayan hecho arreglos previos. Aceptamos efectivo, tarjetas de crédito/débito y planes de financiamiento aprobados.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Limitación de Responsabilidad
            </h2>
            <p className="text-gray-600 mb-6">
              Urban Sonríe se compromete a brindar atención dental de alta calidad. Sin embargo, los resultados de los tratamientos pueden variar según las condiciones individuales del paciente.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Confidencialidad
            </h2>
            <p className="text-gray-600 mb-6">
              Toda la información médica y personal se maneja de acuerdo con las leyes de privacidad aplicables y nuestra política de privacidad.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Modificaciones
            </h2>
            <p className="text-gray-600 mb-6">
              Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios serán efectivos inmediatamente después de su publicación en nuestro sitio web.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Contacto
            </h2>
            <p className="text-gray-600 mb-6">
              Si tiene preguntas sobre estos términos y condiciones, puede contactarnos:
            </p>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-gray-700">
                <strong>Urban Sonríe Plaza Tlalne</strong><br />
                Email: info@urbansonrie.com<br />
            Teléfono: +52 55 4971 3883<br />
                Dirección: Av Sor Juana Inés de La Cruz 280, Piso 1 Local I02, San Lorenzo, 54033 Tlalnepantla, Méx., Mexico
              </p>
            </div>

            <p className="text-gray-500 text-sm mt-8">
              Última actualización: Marzo 2024
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}