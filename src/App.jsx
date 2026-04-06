import { useState, useEffect } from "react";
import "./App.css";
import BuilderPanel from "./components/BuilderPanel";
import Preview from "./components/Preview";

export default function App() {
  const [name, setName] = useState("Your Name");
  const [tagline, setTagline] = useState("Web Developer | Student");
  const [about, setAbout] = useState("Write your story here...");
  const [skills, setSkills] = useState([]);
  const [p1Title, setP1Title] = useState("Project 1");
  const [p1Desc, setP1Desc] = useState("Description...");
  const [p2Title, setP2Title] = useState("Project 2");
  const [p2Desc, setP2Desc] = useState("Description...");
  const [theme, setTheme] = useState("dark");
  const [accent, setAccent] = useState("#818cf8");

  // ✅ APPLY DARK MODE TO WHOLE BODY
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <div style={{ "--primary": accent }}>
      
      {/* NAVBAR */}
      <nav>
        <h2>PortfolioPro.</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
        </ul>
      </nav>

      <div className="app-container">

        <BuilderPanel
          setName={setName}
          setTagline={setTagline}
          setAbout={setAbout}
          setSkills={setSkills}
          setP1Title={setP1Title}
          setP1Desc={setP1Desc}
          setP2Title={setP2Title}
          setP2Desc={setP2Desc}
          setTheme={setTheme}
          setAccent={setAccent}
        />

        <Preview
          name={name}
          tagline={tagline}
          about={about}
          skills={skills}
          p1Title={p1Title}
          p1Desc={p1Desc}
          p2Title={p2Title}
          p2Desc={p2Desc}
        />

      </div>
    </div>
  );
}