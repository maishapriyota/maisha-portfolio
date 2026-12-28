
import EcoGoDemo from "./EcoGoDemo";
import "./App.css";

const experiences = [
  {
    number: "01",
    category: "Research",
    title: "Bio-Impedance Research Group",
    place: "Research Assistant",
    description:
      "Worked with machine learning and clinical data in a bio-impedance research environment, exploring computational methods in applied research.",
    tags: ["Machine Learning", "Clinical Data", "Research"],
  },
  {
    number: "02",
    category: "Leadership",
    title: "Circular Economy Makerspace",
    place: "Engineers Without Borders",
    description:
      "Led a €10,000 European Commission-funded circular economy makerspace initiative and presented the work to policymakers in Brussels.",
    tags: ["Project Leadership", "Circular Economy", "EU Funding"],
  },
  {
    number: "03",
    category: "Teaching",
    title: "Undergraduate Teaching Assistant",
    place: "University of Pécs",
    description:
      "Supported more than 100 students in Physics and System Theory, making complex concepts easier to understand.",
    tags: ["Physics", "System Theory", "Communication"],
  },
  {
    number: "04",
    category: "Competition",
    title: "Simonyi International Hackathon 2023",
    place: "First Place",
    description:
      "Collaborated in an international innovation competition and secured first place.",
    tags: ["Problem Solving", "Teamwork", "Innovation"],
  },
  {
    number: "05",
    category: "International",
    title: "European Student Assembly",
    place: "European Parliament, Strasbourg",
    description:
      "Selected for the fully funded European Student Assembly, engaging with international perspectives and policy discussions.",
    tags: ["Collaboration", "Policy", "Communication"],
  },
  {
    number: "06",
    category: "Community",
    title: "Assistant Head Girl",
    place: "Viqarunnisa Noon School and College",
    description:
      "Selected from approximately 2,000 students for a student leadership role.",
    tags: ["Leadership", "Responsibility"],
  },
];

const education = [
  {
    period: "2026 — 2028",
    institution: "University of Münster",
    degree: "MSc Information Systems",
    detail:
      "Specialisation in Data Science. Exploring data-driven systems, analytical methods and information technology.",
    status: "Current",
  },
  {
    period: "2025 — 2026",
    institution: "Université de Technologie de Compiègne",
    degree: "European Mobility Master's Studies",
    detail:
      "Sustainable Systems Engineering studies, including Scientific Machine Learning, Experimental Data Analysis, Stochastic Modelling and Scientific Computing Tools.",
    status: "Mobility studies",
  },
  {
    period: "2021 — 2025",
    institution: "University of Pécs",
    degree: "BSc Computer Science Engineering",
    detail:
      "CGPA 4.7/5.0, top 1% of the class, academic honours and Student Excellence Award.",
    status: "Completed",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  return (
    <div className="portfolio">
      <header className="site-header">
        <a className="brand" href="#home">MM<span>.</span></a>

        <nav className="main-nav">
          <a href="#story">My story</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="header-link" href="#contact">
          Let's connect ↗
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <span className="eyebrow">COMPUTER SCIENCE · DATA · RESEARCH</span>

            <h1>
              From classroom
              <br />
              <span>to impact.</span>
            </h1>

            <p className="hero-lead">
              I'm Maisha Muhsana — a computer science graduate and
              Information Systems master's student interested in using
              technology, data and research to solve meaningful problems.
            </p>

            <div className="hero-actions">
              <a className="button button-dark" href="#projects">
                Explore my work ↓
              </a>
              <a className="text-link" href="#story">
                Discover my journey ↗
              </a>
            </div>

            <div className="hero-location">
              <span className="location-dot" />
              Münster, Germany · Originally from Bangladesh
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-monogram">M.</div>

            <div className="hero-note note-top">
              <span>CURIOUS BY NATURE</span>
              <strong>Always learning.</strong>
            </div>

            <div className="hero-note note-bottom">
              <span>FOCUSED ON</span>
              <strong>Real-world impact.</strong>
            </div>

            <span className="hero-art-caption">
              LEARN · BUILD · INVESTIGATE · CONTRIBUTE
            </span>
          </div>
        </section>

        <section className="metrics-strip">
          <div><strong>4.7/5.0</strong><span>Undergraduate CGPA</span></div>
          <div><strong>Top 1%</strong><span>Class ranking</span></div>
          <div><strong>4.6/5</strong><span>EcoGo satisfaction</span></div>
          <div><strong>€10,000</strong><span>Makerspace initiative</span></div>
          <div><strong>100+</strong><span>Students supported</span></div>
        </section>

        <section className="story-section section-pad" id="story">
          <div className="story-intro">
            <span className="eyebrow">THE STORY SO FAR</span>
            <h2>Learning was <em>the beginning.</em></h2>
          </div>

          <div className="story-copy">
            <p>
              My journey began in Bangladesh with a curiosity about how
              technology works and how it can make a difference. Studying
              Computer Science Engineering in Hungary gave me the foundation
              to turn that curiosity into practical skills.
            </p>
            <p>
              Since then, I have explored sustainable systems in France,
              continued into Data Science in Germany, contributed to research,
              built a sustainability platform, supported students and led
              community-focused initiatives.
            </p>
            <p>
              Each experience has shaped the same question: how can we use
              technology and evidence to understand complex challenges and
              create something useful?
            </p>
          </div>
        </section>

        <section className="journey-section section-pad">
          <SectionHeading
            eyebrow="A CROSS-BORDER JOURNEY"
            title="Four places. One evolving perspective."
            description="Every new academic and cultural environment added another layer to how I learn, collaborate and approach problems."
          />

          <div className="journey-line">
            <article className="journey-stop">
              <span className="journey-number">01</span>
              <span className="journey-country">BANGLADESH</span>
              <h3>Where it began</h3>
              <p>Early leadership, curiosity and the foundations of my education.</p>
            </article>
            <article className="journey-stop">
              <span className="journey-number">02</span>
              <span className="journey-country">HUNGARY</span>
              <h3>Where I built</h3>
              <p>Computer Science Engineering, research and student projects.</p>
            </article>
            <article className="journey-stop">
              <span className="journey-number">03</span>
              <span className="journey-country">FRANCE</span>
              <h3>Where I broadened</h3>
              <p>European mobility studies in Sustainable Systems Engineering.</p>
            </article>
            <article className="journey-stop">
              <span className="journey-number">04</span>
              <span className="journey-country">GERMANY</span>
              <h3>Where I continue</h3>
              <p>Master's studies in Information Systems and Data Science.</p>
            </article>
          </div>
        </section>

        <section className="education-section section-pad" id="education">
          <SectionHeading
            eyebrow="01 / ACADEMIC FOUNDATIONS"
            title="A foundation built across disciplines."
            description="Computer science gave me the tools. Sustainable systems and data science expanded the questions I want to explore."
          />

          <div className="education-list">
            {education.map((item) => (
              <article className="education-item" key={item.institution}>
                <span className="education-period">{item.period}</span>
                <div className="education-main">
                  <h3>{item.institution}</h3>
                  <h4>{item.degree}</h4>
                  <p>{item.detail}</p>
                </div>
                <span className="education-status">{item.status}</span>
              </article>
            ))}
          </div>

          <div className="academic-awards">
            <span className="eyebrow">RECOGNITION</span>
            <p>
              Stipendium Hungaricum Scholarship · Student Excellence Award ·
              Academic Honours · Valedictorian Speaker
            </p>
          </div>
        </section>

        <section className="projects-section section-pad" id="projects">
          <SectionHeading
            eyebrow="02 / BUILDING AND APPLYING"
            title="Ideas should become something people can use."
            description="I enjoy moving from a problem or observation to a working product, testing it and learning from the people who use it."
          />

          <article className="featured-project">
            <div className="featured-project-copy">
              <span className="project-index">FEATURED PROJECT · 01</span>
              <h3>EcoGo</h3>
              <p className="project-subtitle">
                Making environmental impact easier to understand.
              </p>
              <p>
                EcoGo is a sustainability platform developed as my
                undergraduate thesis. It was designed to help users explore
                the environmental impact of products and make more informed
                everyday choices.
              </p>

              <div className="tag-list">
                <span>React Native</span>
                <span>React.js</span>
                <span>Supabase</span>
                <span>Sustainability</span>
              </div>

              <div className="project-result">
                <strong>4.6/5</strong>
                <span>User satisfaction in real-world validation</span>
              </div>
            </div>

            <div className="featured-project-visual">
              <div className="project-visual-label">FROM CONCEPT TO PRODUCT</div>
              <div className="project-visual-shape">
                <span>Eco</span><strong>Go.</strong>
                <span className="project-leaf">✳</span>
              </div>
              <p>Technology for more conscious choices.</p>
            </div>
          </article>

          <div className="ecogo-live-heading">
            <span className="eyebrow">INTERACTIVE PROJECT WALKTHROUGH</span>
            <h3>Don't just read about it. Explore it.</h3>
            <p>
              Try the EcoGo experience. Explore the dashboard, search for
              products, discover milestones and see the impact screens.
            </p>
          </div>

          <EcoGoDemo />

          <div className="original-app-section">
            <div className="original-app-heading">
              <div>
                <span className="eyebrow">THE ORIGINAL APPLICATION</span>
                <h3>And here's what I actually built.</h3>
              </div>
              <p>
                A look at the original EcoGo mobile application, showing its
                summary dashboard, product search, milestones and impact
                experience.
              </p>
            </div>

            <figure className="original-app-image">
              <img
                src="/images/ecogo-original.webp"
                alt="Original EcoGo mobile application screens"
                loading="lazy"
              />
              <figcaption>
                Original EcoGo interface — undergraduate thesis project.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="experience-section section-pad" id="experience">
          <SectionHeading
            eyebrow="03 / EXPERIENCE BEYOND THE CLASSROOM"
            title="Learning by contributing."
            description="Research, leadership, teaching and collaboration have helped me apply what I learn in different environments."
          />

          <div className="experience-grid">
            {experiences.map((item) => (
              <article className="experience-card" key={item.number}>
                <div className="experience-card-top">
                  <span>{item.number}</span>
                  <span>{item.category}</span>
                </div>
                <h3>{item.title}</h3>
                <h4>{item.place}</h4>
                <p>{item.description}</p>
                <div className="tag-list">
                  {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="more-section section-pad">
          <SectionHeading
            eyebrow="04 / CURIOSITY IN ACTION"
            title="Experiences that shaped me."
            description="Some milestones don't fit into one job title. They still form an important part of how I think, learn and work with others."
          />

          <div className="more-grid">
            <article>
              <span className="more-number">01</span>
              <h3>Law & Technology</h3>
              <p>
                Pécs Summer School, July 2022. A 5 ECTS programme exploring
                GDPR, AI and cybersecurity, including representing my country
                and participating in a local television interview.
              </p>
            </article>
            <article>
              <span className="more-number">02</span>
              <h3>Robotics & academic competitions</h3>
              <p>
                Runner-up in the National Robotics Olympiad and Regional
                Champion in the National Merit Search.
              </p>
            </article>
            <article>
              <span className="more-number">03</span>
              <h3>Communication & representation</h3>
              <p>
                From valedictorian speaker to international student
                representation, I value opportunities to communicate ideas
                and bring people together.
              </p>
            </article>
          </div>
        </section>

        <section className="future-section section-pad">
          <span className="eyebrow">05 / WHAT COMES NEXT</span>
          <h2>Curious about <em>what we can discover.</em></h2>
          <p>
            I want to keep working where computing, data, scientific questions
            and collaboration meet. CERN represents an opportunity to learn
            from ambitious research environments and contribute my
            interdisciplinary perspective.
          </p>
          <a className="button button-light" href="#contact">
            Let's start a conversation ↗
          </a>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div>
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>Let's make something meaningful.</h2>
          <p>
            Interested in research, technology or collaboration?
            I'd be happy to connect.
          </p>
        </div>

        <div className="footer-actions">
          <a className="button button-dark" href="mailto:mmaimuna@uni-muenster.de">
            Email me ↗
          </a>
          <a className="text-link" href="#home">Back to top ↑</a>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Maisha Maimuna</span>
          <span>From Classroom to Impact</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
