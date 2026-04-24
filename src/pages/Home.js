import "./Home.css";

function Home() {
  return (
    <div className="home">

      {/* Hero */}
      <section className="hero">
        <div className="hero-tag">✨ Available for Opportunities</div>
        <h1 className="hero-name">Hi, I'm <span>Niyati Prattipati</span> 👋</h1>
        <p className="hero-role">Full Stack Developer · AI Engineer · Student</p>
      </section>

      {/* About */}
      <section className="section">
        <div className="section-label">About Me</div>
        <div className="about-text">
          <p>
            Hi! I'm <strong>Niyati</strong>, a passionate developer and student at
            <strong> Mahindra University</strong>. I love building web applications and
            solving real-world problems through code.
          </p>
          <p>
            I'm currently exploring full-stack development and always looking for new
            challenges and opportunities to grow.
          </p>
        </div>
      </section>

      {/* Research Interests */}
      <section className="section">
        <div className="section-label">Research Interests</div>
        <div className="interests-grid">
          {["Web Development", "Machine Learning", "Cloud Computing", "Open Source"].map((item, i) => (
            <div className="interest-chip" key={i}>{item}</div>
          ))}
        </div>
      </section>

      {/* Personal Details */}
      <section className="section">
        <div className="section-label">Personal Details</div>
        <div className="details-grid">
          <div className="detail-row"><span className="detail-key">📛 Name</span><span className="detail-val">Niyati Prattipati</span></div>
          <div className="detail-row"><span className="detail-key">📞 Phone</span><span className="detail-val">+91 98492 51992</span></div>
          <div className="detail-row"><span className="detail-key">📧 Personal Email</span><span className="detail-val">niyati.prattipati28@gmail.com</span></div>
          <div className="detail-row"><span className="detail-key">🎓 College Email</span><span className="detail-val">se23ucse128@mahindrauniversity.edu.in</span></div>
        </div>
      </section>

      {/* Skills */}
      <section className="section">
        <div className="section-label">Skills</div>
        <div className="skills-grid">
          {["React", "JavaScript", "HTML & CSS", "Python", "Git & GitHub", "Node.js", "C++"].map((skill, i) => (
            <div className="skill-tag" key={i}>{skill}</div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Home;