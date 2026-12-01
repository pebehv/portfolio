import { Code, Database, Globe, Zap } from "lucide-react";

export function About() {
  const highlights = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Front-End Avanzado",
      description: "Desarrollo con Angular, React y TypeScript, cuidando el rendimiento, la usabilidad y la calidad de interfaz."
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Back-End Y Bases de Datos",
      description: "Diseño de APIs y servicios con Node.js, NestJS, PHP (Laravel) y Python (Django), trabajando con PostgreSQL, MySQL y MongoDB."
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Full Stack y DevOps",
      description: "Ciclo completo de desarrollo y despliegue con Docker y AWS, además de desarrollo móvil multiplataforma con Flutter."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Sistemas y Calidad",
      description: "Experiencia en comunicación en tiempo real (WebRTC, Socket.IO), código limpio y aprendizaje continuo aplicado a proyectos reales."
    }
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl text-[#6B7BF0] mb-6">Sobre Mí</h2>
          <p className="text-lg text-[#9BA8F5] max-w-6xl mx-auto leading-relaxed">
            Soy desarrolladora Full Stack y actualmente estoy en etapa de tesis de Licenciatura en Computación en la UCV, con +5 años de experiencia construyendo aplicaciones web, sistemas en tiempo real y soluciones escalables. Me enfoco en unir interfaces claras y mantenibles con arquitecturas sólidas en el servidor y despliegues confiables.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-[#4B1782] to-[#8E32BC] p-6 rounded-lg hover:scale-105 transition-transform duration-300"
            >
              <div className="text-[#9BA8F5] mb-4">
                {highlight.icon}
              </div>
              <h3 className="text-white mb-3">
                {highlight.title}
              </h3>
              <p className="text-[#9BA8F5] text-sm leading-relaxed">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-[#4B1782] to-[#8E32BC] p-8 rounded-xl">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl text-[#6B7BF0] mb-6">Enfoque y Aplicación Académica</h3>
            <p className="text-white leading-relaxed">
              Integro mi trayectoria profesional con el rigor técnico de la Licenciatura en Computación en la UCV. Además de desarrollar mi tesis —una app móvil en Flutter y Django para enseñar Alemán Coloniero bajo Programación Extrema—, he construido múltiples soluciones académicas multiplataforma que abarcan desde aplicaciones web desplegadas en AWS (como CiensPay) hasta sistemas de escritorio con Electron, Angular y Django. Mi objetivo es siempre entregar software limpio, escalable y enfocado en necesidades reales.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}