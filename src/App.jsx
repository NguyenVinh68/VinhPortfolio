import { useState, useEffect } from "react";
import {
  ArrowDown,
  ArrowRight,
  Mail,
  Menu,
  X,
} from "lucide-react";
import "./App.css";

function App() {
  const [language, setLanguage] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  
useEffect(() => {
  const elements = document.querySelectorAll(
    ".hero-content, .hero-visual, .section-heading, .about-intro, .fact-card, .skill-card, .timeline-item, .experience-card, .github-panel, .contact-inner"
  );

  // Tôn trọng cài đặt giảm chuyển động của trình duyệt
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Nếu không hỗ trợ animation thì hiển thị nội dung bình thường
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((element) => {
      element.classList.add("is-visible");
    });
    return;
  }

  // Khởi tạo trạng thái animation
  elements.forEach((element) => {
    element.classList.add("reveal");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  elements.forEach((element) => {
    observer.observe(element);
  });

  return () => observer.disconnect();
}, []);

  const content = {
    en: {
      nav: ["About", "Projects", "Contact"],
      greeting: "HELLO, I'M",
      name: "Nguyễn Quang Vinh",
      role: "Aspiring Web Developer",
      description:
        "I'm an IT student passionate about building useful digital experiences. Currently learning, exploring, and turning ideas into real projects.",
      primary: "Explore my work",
      secondary: "Get in touch",
      location: "Based in Hanoi, Vietnam",
      status: "Open to internship opportunities",
      scroll: "SCROLL TO EXPLORE",
    },
    vi: {
      nav: ["Giới thiệu", "Dự án", "Liên hệ"],
      greeting: "XIN CHÀO, TÔI LÀ",
      name: "Nguyễn Quang Vinh",
      role: "Web Developer tương lai",
      description:
        "Tôi là sinh viên Công nghệ thông tin yêu thích xây dựng những sản phẩm số hữu ích. Hiện tại, tôi đang học hỏi, khám phá và biến ý tưởng thành các dự án thực tế.",
      primary: "Khám phá dự án",
      secondary: "Liên hệ với tôi",
      location: "Hiện đang ở Hà Nội, Việt Nam",
      status: "Sẵn sàng tìm kiếm cơ hội thực tập",
      scroll: "CUỘN ĐỂ KHÁM PHÁ",
    },
  };

  const text = content[language];

const navLinks = [
  { label: language === "en" ? "About" : "Giới thiệu", href: "#about" },
  { label: language === "en" ? "Skills" : "Kỹ năng", href: "#skills" },
  { label: language === "en" ? "Experience" : "Kinh nghiệm", href: "#experience" },
  { label: language === "en" ? "Contact" : "Liên hệ", href: "#contact" },
];

  return (
    <main>
      <header className="site-header">
        <nav className="navbar container">
                    <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button
              className="language-toggle"
              onClick={() => setLanguage(language === "en" ? "vi" : "en")}
              aria-label="Switch language"
            >
              {language === "en" ? "VI" : "EN"}
            </button>

            <a className="nav-contact" href="mailto:vinhn1224@gmail.com">
              {text.secondary}
              <ArrowUpRightIcon />
            </a>

            <button
              className="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      <section className="hero container" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="availability-dot" />
            {text.status}
          </div>

          <p className="eyebrow">{text.greeting}</p>

          <h1>
            {text.name}
            <span className="hero-period">.</span>
          </h1>

          <h2>{text.role}</h2>

          <p className="hero-description">{text.description}</p>

          <div className="hero-buttons">
            <a href="#projects" className="button button-primary">
              {text.primary}
              <ArrowRight size={18} />
            </a>

            <a href="mailto:vinhn1224@gmail.com" className="button button-outline">
              <Mail size={18} />
              {text.secondary}
            </a>
          </div>

          <div className="hero-socials">
  <a
    href="https://github.com/NguyenVinh68"
    target="_blank"
    rel="noreferrer"
    aria-label="GitHub"
  >
    GitHub ↗
  </a>

  <a
    href="https://www.linkedin.com/in/nguyen-vinh-093087452/"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn"
  >
    LinkedIn ↗
  </a>

  <span className="social-divider" />
  <span>{text.location}</span>
</div>
        </div>

        <div className="hero-visual" aria-label="Profile photo">
  <div className="hero-photo-frame">
    <img
      src="/images/profile.jpg"
      alt="Portrait of Nguyễn Quang Vinh"
      className="hero-photo"
    />
  </div>
</div>

        <a href="#about" className="scroll-indicator">
          <span>{text.scroll}</span>
          <ArrowDown size={15} />
        </a>
      </section>

      {/* ABOUT */}
      <section className="content-section container" id="about">
        <div className="section-heading">
          <span className="section-number">01 / ABOUT</span>
          <h2>{language === "en" ? "A little about me." : "Đôi nét về bản thân."}</h2>
        </div>

        <div className="about-grid">
          <div className="about-intro">
            <p>
              {language === "en"
                ? "I am a fourth-year Information Technology student at Hanoi University of Business and Technology."
                : "Tôi là sinh viên năm 4 ngành Công nghệ thông tin tại Trường Đại học Kinh doanh và Công nghệ Hà Nội."}
            </p>
            <p>
              {language === "en"
                ? "I have practiced programming with PHP, MySQL, Java and Firebase through learning and personal projects. I am working toward a career in Web Development and Software Engineering."
                : "Tôi đã thực hành lập trình với PHP, MySQL, Java và Firebase thông qua quá trình học tập và các dự án cá nhân. Tôi định hướng phát triển trong lĩnh vực Web Development và Software Engineering."}
            </p>
            <p>
              {language === "en"
                ? "I value continuous learning, problem-solving and building useful software products."
                : "Tôi coi trọng việc học hỏi liên tục, tư duy giải quyết vấn đề và xây dựng các sản phẩm phần mềm hữu ích."}
            </p>
          </div>

          <div className="about-facts">
            <div className="fact-card">
              <span className="fact-label">
                {language === "en" ? "EDUCATION" : "HỌC VẤN"}
              </span>
              <strong>Information Technology</strong>
              <span>Hanoi University of Business and Technology</span>
            </div>
            <div className="fact-card">
              <span className="fact-label">GPA</span>
              <strong>3.51 / 4.0</strong>
              <span>{language === "en" ? "Academic performance" : "Kết quả học tập"}</span>
            </div>
            <div className="fact-card">
              <span className="fact-label">
                {language === "en" ? "CAREER FOCUS" : "ĐỊNH HƯỚNG"}
              </span>
              <strong>Web Development</strong>
              <span>Software Engineering</span>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="content-section section-soft" id="skills">
        <div className="container">
          <div className="section-heading">
            <span className="section-number">02 / SKILLS</span>
            <h2>{language === "en" ? "Tools & technologies." : "Công nghệ & kỹ năng."}</h2>
            <p>
              {language === "en"
                ? "Technologies I have practiced and explored during my learning journey."
                : "Các công nghệ tôi đã thực hành và tìm hiểu trong quá trình học tập."}
            </p>
          </div>

          <div className="skills-grid">
            <div className="skill-card">
              <span className="skill-index">01</span>
              <h3>{language === "en" ? "Programming languages" : "Ngôn ngữ lập trình"}</h3>
              <div className="skill-tags">
                {["Java", "PHP", "JavaScript", "HTML5", "CSS3"].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <span className="skill-index">02</span>
              <h3>Web Development</h3>
              <div className="skill-tags">
                {["PHP", "MySQL", "HTML / CSS", "Responsive Web Design", "JavaScript"].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <span className="skill-index">03</span>
              <h3>Mobile Development</h3>
              <div className="skill-tags">
                {["Android", "Java", "XML Layout", "Android Studio"].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <span className="skill-index">04</span>
              <h3>{language === "en" ? "Database & services" : "Cơ sở dữ liệu & dịch vụ"}</h3>
              <div className="skill-tags">
                {["MySQL", "Firebase Authentication", "Cloud Firestore"].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <span className="skill-index">05</span>
              <h3>{language === "en" ? "Tools" : "Công cụ"}</h3>
              <div className="skill-tags">
                {["Git", "GitHub", "VS Code", "Android Studio", "AI coding tools"].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <span className="skill-index">06</span>
              <h3>{language === "en" ? "Languages" : "Ngoại ngữ"}</h3>
              <div className="language-skill">
                <strong>{language === "en" ? "Vietnamese" : "Tiếng Việt"}</strong>
                <span>{language === "en" ? "Native" : "Ngôn ngữ sử dụng chính"}</span>
              </div>
              <div className="language-skill">
                <strong>{language === "en" ? "English" : "Tiếng Anh"}</strong>
                <span>
                  {language === "en"
                    ? "Basic communication · Technical reading · Preparing for TOEIC"
                    : "Giao tiếp cơ bản · Đọc tài liệu kỹ thuật · Đang ôn luyện TOEIC"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="content-section container" id="education">
        <div className="section-heading">
          <span className="section-number">03 / EDUCATION</span>
          <h2>{language === "en" ? "My education." : "Hành trình học tập."}</h2>
        </div>

        <div className="timeline-item">
          <div className="timeline-date">2023 — 2027</div>
          <div className="timeline-content">
            <h3>Hanoi University of Business and Technology</h3>
            <p>{language === "en" ? "Information Technology" : "Chuyên ngành Công nghệ thông tin"}</p>
            <span className="timeline-note">
              {language === "en" ? "Expected graduation: 2027" : "Dự kiến tốt nghiệp: 2027"}
              {" · GPA: 3.51/4.0"}
            </span>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="content-section section-soft" id="experience">
        <div className="container">
          <div className="section-heading">
            <span className="section-number">04 / EXPERIENCE</span>
            <h2>{language === "en" ? "Work experience." : "Kinh nghiệm làm việc."}</h2>
          </div>

          <div className="experience-card">
            <div className="experience-top">
              <div>
                <h3>KOI Thé</h3>
                <p>{language === "en" ? "Part-time Store Staff" : "Nhân viên cửa hàng bán thời gian"}</p>
              </div>
              <span className="experience-date">
                {language === "en" ? "2023 — Present" : "2023 — Hiện tại"}
              </span>
            </div>

            <ul>
              <li>
                {language === "en"
                  ? "Served and supported customers in a fast-paced working environment."
                  : "Phục vụ và hỗ trợ khách hàng trong môi trường làm việc có nhịp độ cao."}
              </li>
              <li>
                {language === "en"
                  ? "Collaborated with colleagues to maintain daily store operations."
                  : "Phối hợp với đồng nghiệp để duy trì hoạt động cửa hàng."}
              </li>
              <li>
                {language === "en"
                  ? "Developed communication, teamwork and time-management skills."
                  : "Rèn luyện kỹ năng giao tiếp, làm việc nhóm và quản lý thời gian."}
              </li>
              <li>
                {language === "en"
                  ? "Balanced work and study while maintaining academic performance."
                  : "Cân bằng công việc với học tập và duy trì kết quả học tập."}
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* GITHUB */}
      <section className="content-section container" id="github">
        <div className="section-heading">
          <span className="section-number">05 / DEVELOPMENT</span>
          <h2>{language === "en" ? "Growing through practice." : "Phát triển qua thực hành."}</h2>
        </div>

        <div className="github-panel">
          <div>
            <span className="fact-label">GITHUB PROFILE</span>
            <h3>NguyenVinh68</h3>
            <p>
              {language === "en"
                ? "I use Git and GitHub to manage source code and gradually improve project documentation, README files and technical notes."
                : "Tôi sử dụng Git và GitHub để quản lý mã nguồn, từng bước hoàn thiện README, tài liệu kỹ thuật và hướng dẫn sử dụng dự án."}
            </p>
          </div>
          <a
            className="button button-primary"
            href="https://github.com/NguyenVinh68"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="container contact-inner">
          <span className="section-number">06 / CONTACT</span>
          <h2>
            {language === "en"
              ? "Let's connect."
              : "Kết nối với tôi."}
          </h2>
          <p>
            {language === "en"
              ? "Interested in working together or discussing an opportunity? Feel free to reach out."
              : "Nếu bạn muốn trao đổi về công việc hoặc cơ hội hợp tác, hãy liên hệ với tôi."}
          </p>
          <a className="button button-primary" href="mailto:vinhn1224@gmail.com">
            <Mail size={18} />
            vinhn1224@gmail.com
          </a>

          <div className="contact-details">
            <a href="tel:0971474071">0971 474 071</a>
            <a
              href="https://www.linkedin.com/in/nguyen-vinh-093087452/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowRight size={14} />
            </a>
            <a
              href="https://github.com/NguyenVinh68"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <span>© 2026 Nguyễn Quang Vinh</span>
          <span>{language === "en" ? "Designed & built with purpose." : "Thiết kế và phát triển với mục tiêu rõ ràng."}</span>
        </div>
      </footer>
    </main>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight size={15} className="arrow-up-right" />;
}

export default App;
