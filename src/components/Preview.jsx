export default function Preview({
  name, tagline, about, skills,
  p1Title, p1Desc, p2Title, p2Desc
}) {
  return (
    <main className="preview-area">

      <header id="home">
        <h1>{name}</h1>
        <p>{tagline}</p>
      </header>

      <section id="about">
        <h2>About Me</h2>
        <p>{about}</p>

        <div>
          {Array.isArray(skills) &&
            skills.map((skill, i) => (
              <span key={i} className="skill-badge">{skill}</span>
            ))}
        </div>
      </section>

      <section id="projects">
        <h2>Projects</h2>

        <div className="project-grid">
          <div className="project-card">
            <h3>{p1Title}</h3>
            <p>{p1Desc}</p>
          </div>

          <div className="project-card">
            <h3>{p2Title}</h3>
            <p>{p2Desc}</p>
          </div>
        </div>
      </section>

      <footer>
        © 2026 {name || "PortfolioPro"}
      </footer>

    </main>
  );
}