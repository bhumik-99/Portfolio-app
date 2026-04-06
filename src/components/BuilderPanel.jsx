export default function BuilderPanel({
  setName, setTagline, setAbout, setSkills,
  setP1Title, setP1Desc, setP2Title, setP2Desc,
  setTheme, setAccent
}) {

  const handleSkills = (value) => {
    const arr = value.split(",").map(s => s.trim()).filter(Boolean);
    setSkills(arr);
  };

  return (
    <aside className="builder-panel">

      <h3>Identity</h3>
      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Tagline" onChange={(e) => setTagline(e.target.value)} />

      <h3>About</h3>
      <textarea onChange={(e) => setAbout(e.target.value)} />

      <input
        placeholder="Skills (comma separated)"
        onChange={(e) => handleSkills(e.target.value)}
      />

      <h3>Projects</h3>

      <input placeholder="Project 1 Title" onChange={(e) => setP1Title(e.target.value)} />
      <input placeholder="Project 1 Desc" onChange={(e) => setP1Desc(e.target.value)} />

      <input placeholder="Project 2 Title" onChange={(e) => setP2Title(e.target.value)} />
      <input placeholder="Project 2 Desc" onChange={(e) => setP2Desc(e.target.value)} />

      <h3>Settings</h3>

      <div className="btn-row">
        <button onClick={() => setTheme("light")}>Light</button>
        <button onClick={() => setTheme("dark")}>Dark</button>
      </div>

      <input type="color" onChange={(e) => setAccent(e.target.value)} />

    </aside>
  );
}