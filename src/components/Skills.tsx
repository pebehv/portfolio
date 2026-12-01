export function Skills() {
  const skillCategories = [
    {
      title: "Front-End, UI & Apps",
      skills: [
        { name: "Angular", icon: "🅰️" },
        { name: "React", icon: "⚛️" },
        { name: "TypeScript", icon: "📘" },
        { name: "JavaScript", icon: "🟨" },
        { name: "HTML5 / SCSS", icon: "🎨" },
        { name: "Tailwind CSS", icon: "💨" },
        { name: "PrimeNG", icon: "🧩" },
        { name: "Next.js", icon: "▲" },
        { name: "Flutter", icon: "📱" },
        { name: "Electron", icon: "🖥️" }
      ]
    },
    {
      title: "Back-End & Tiempo Real",
      skills: [
        { name: "Node.js", icon: "🟢" },
        { name: "NestJS", icon: "🛡️" },
        { name: "Express.js", icon: "🚀" },
        { name: "Python", icon: "🐍" },
        { name: "Django", icon: "🐍" },
        { name: "Laravel", icon: "🔴" },
        { name: "PHP", icon: "📊" },
        { name: "REST APIs", icon: "🔗" },
        { name: "WebRTC", icon: "📹" },
        { name: "Socket.IO", icon: "🔌" },
        { name: "Microservicios", icon: "🧩" },
        { name: "Kafka", icon: "⚡" }
      ]
    },
    {
      title: "Bases de Datos",
      skills: [
        { name: "PostgreSQL", icon: "🐘" },
        { name: "MySQL", icon: "🗃️" },
        { name: "MongoDB", icon: "🍃" },
        { name: "SQL", icon: "📋" },
        { name: "SQLite", icon: "🗄️" },
        { name: "DBeaver", icon: "🦫" }
      ]
    },
    {
      title: "Cloud, DevOps & Herramientas",
      skills: [
        { name: "AWS (EC2, S3)", icon: "☁️" },
        { name: "Docker", icon: "🐳" },
        { name: "Git", icon: "🌱" },
        { name: "GitHub / Bitbucket", icon: "🗂️" },
        { name: "Linux", icon: "🐧" },
        { name: "Figma", icon: "🎨" },
        { name: "Firebase", icon: "🔥" },
        { name: "Postman", icon: "📬" },
        { name: "Laragon", icon: "🧰" },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-b from-[#191433] to-[#4B1782]/20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl text-[#6B7BF0] mb-6">Habilidades Técnicas</h2>
          <p className="text-lg text-[#9BA8F5] max-w-3xl mx-auto">
            Un conjunto diverso de tecnologías y herramientas que me permiten 
            construir soluciones completas y escalables.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-gradient-to-br from-[#4B1782]/50 to-[#8E32BC]/30 p-6 rounded-xl backdrop-blur-sm border border-[#6B7BF0]/20"
            >
              <h3 className="text-xl text-[#6B7BF0] mb-6 text-center">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm"
                    style={{
                      backgroundColor: "rgba(25, 20, 51, 0.65)",
                      border: "1px solid rgba(107, 123, 240, 0.3)",
                      color: "#D4D9FF"
                    }}
                  >
                    <span aria-hidden="true">{skill.icon}</span>
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-[#4B1782] to-[#8E32BC] px-8 py-4 rounded-full">
            <span className="text-[#9BA8F5]">Siempre aprendiendo nuevas tecnologías</span>
            <span className="text-2xl">📚</span>
          </div>
        </div>
      </div>
    </section>
  );
}