import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidad | Urban Sonríe',
  description: 'Política de privacidad de Urban Sonríe. Conoce cómo protegemos y manejamos tu información personal.',
};

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Política de Privacidad
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              En Urban Sonríe, nos comprometemos a proteger la privacidad y seguridad de la información personal de nuestros pacientes y visitantes del sitio web.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Información que Recopilamos
            </h2>
            <p className="text-gray-600 mb-4">
              Recopilamos información que usted nos proporciona directamente, como:
            </p>
            <ul className="list-disc list-inside text-gray-600 mb-6">
              <li>Información de contacto (nombre, email, teléfono)</li>
              <li>Información médica y dental relevante</li>
              <li>Historial de tratamientos y citas</li>
              <li>Información de facturación y seguros</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Cómo Utilizamos su Información
            </h2>
            <p className="text-gray-600 mb-4">
              Utilizamos su información personal para:
            </p>
            <ul className="list-disc list-inside text-gray-600 mb-6">
              <li>Brindar servicios dentales y atención médica</li>
              <li>Programar y confirmar citas</li>
              <li>Procesar pagos y facturación</li>
              <li>Comunicarnos sobre tratamientos y servicios</li>
              <li>Cumplir con requisitos legales y regulatorios</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Protección de la Información
            </h2>
            <p className="text-gray-600 mb-6">
              Implementamos medidas de seguridad técnicas, administrativas y físicas apropiadas para proteger su información personal contra acceso no autorizado, alteración, divulgación o destrucción.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Compartir Información
            </h2>
            <p className="text-gray-600 mb-6">
              No vendemos, alquilamos o compartimos su información personal con terceros, excepto cuando sea necesario para brindar servicios médicos, cumplir con la ley, o con su consentimiento explícito.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Sus Derechos
            </h2>
            <p className="text-gray-600 mb-4">
              Usted tiene derecho a:
            </p>
            <ul className="list-disc list-inside text-gray-600 mb-6">
              <li>Acceder a su información personal</li>
              <li>Solicitar correcciones a información inexacta</li>
              <li>Solicitar la eliminación de su información</li>
              <li>Retirar su consentimiento en cualquier momento</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Contacto
            </h2>
            <p className="text-gray-600 mb-6">
              Si tiene preguntas sobre esta política de privacidad o sobre el manejo de su información personal, puede contactarnos en:
            </p>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-gray-700">
                <strong>Urban Sonríe Plaza Tlalne</strong><br />
                Email: privacidad@urbansonrie.com<br />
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