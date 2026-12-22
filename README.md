# portfolio
Personal multi-section portfolio page built with semantic HTML featuring About, Skills, Projects, and Contact sections.
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Ankit Singh - Software Developer Portfolio">
  <title>Ankit Singh | Developer Portfolio</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>

<header class="navbar">
  <a href="#home" class="logo">AS<span>.</span></a>

  <nav>
    <a href="#home">Home</a>
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </nav>

  <a href="#contact" class="nav-btn">Let's Talk ↗</a>
</header>

<main>
<section class="hero" id="home">
  <div class="hero-content">
    <span class="availability">● Available for Opportunities</span>
    <p class="intro">HELLO, I'M</p>
    <h1>Ankit Singh<span>.</span></h1>
    <h2>Software Developer &amp; <br>Computer Science Student</h2>
    <p class="hero-description">
      I build modern digital experiences through clean code,
      creative ideas and problem-solving.
    </p>
    <div class="hero-buttons">
      <a href="#projects" class="primary-btn">Explore My Work ↗</a>
      <a href="#contact" class="secondary-btn">Contact Me</a>
    </div>
  </div>

  <div class="hero-card">
    <div class="card-symbol">&lt;/&gt;</div>
    <p>BUILDING THE FUTURE</p>
    <h3>Code. Create.<br>Innovate.</h3>
    <span>Turning ideas into reality.</span>
  </div>
</section>

<section class="section" id="about">
  <p class="section-label">01 / ABOUT ME</p>
  <h2>Who I Am<span>.</span></h2>
  <p class="section-description">
    I'm Ankit Singh, a B.Tech Computer Science student
    passionate about software development and technology.
    I enjoy creating projects, learning new technologies
    and solving real-world problems.
  </p>
</section>

<section class="section" id="skills">
  <p class="section-label">02 / MY EXPERTISE</p>
  <h2>Skills &amp; Technologies<span>.</span></h2>
  <div class="skills-grid" id="skillsGrid"></div>
</section>

<section class="section" id="projects">
  <p class="section-label">03 / MY WORK</p>
  <h2>Featured Projects<span>.</span></h2>
  <p class="section-description">
    A selection of projects built through creativity and code.
  </p>
  <div class="projects-grid" id="projectsGrid"></div>
</section>

<section class="section" id="education">
  <p class="section-label">04 / EDUCATION</p>
  <h2>My Journey<span>.</span></h2>
  <div class="timeline">
    <div class="timeline-item">
      <span>B.Tech</span>
      <h3>Computer Science &amp; Engineering</h3>
      <p>Student | Academic Journey</p>
    </div>
  </div>
</section>

<section class="section contact-section" id="contact">
  <p class="section-label">05 / GET IN TOUCH</p>
  <h2>Let's Build Something<br><span>Great Together.</span></h2>
  <p class="section-description">
    Have an idea or an opportunity? Let's connect.
  </p>
  <a class="primary-btn" id="emailButton" href="mailto:your-email@example.com">
    Send Me an Email ↗
  </a>
  <div class="social-links">
    <a id="githubLink" href="https://github.com/" target="_blank">GitHub ↗</a>
    <a id="linkedinLink" href="https://linkedin.com/" target="_blank">LinkedIn ↗</a>
  </div>
</section>
</main>

<footer>
  <p>© <span id="year"></span> Ankit Singh. All Rights Reserved.</p>
  <a href="#home">Back to Top ↑</a>
</footer>

</body>
</html>
