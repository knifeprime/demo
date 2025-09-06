"use client"

import { useEffect } from "react"
import Image from "next/image"

export default function Portfolio() {
  useEffect(() => {
    // Import and execute portfolio scripts
    import("../lib/portfolio-scripts.js")
  }, [])

  return (
    <div className="portfolio-container">
      <nav className="navbar">
        <a href="#home" className="logo">
          Portfolio
        </a>
        <ul>
          <li className="active">
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#videos">Videos</a>
          </li>
          <li>
            <a href="#code">Code</a>
          </li>
          <li>
            <a href="#services">Services</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>

      {/* Custom scroll indicator */}
      <div className="scroll-indicator">
        <div className="scroll-progress"></div>
      </div>

      {/* Custom scroll wheel navigation */}
      <div className="custom-scroll-wheel">
        <div className="scroll-dot" data-section="home"></div>
        <div className="scroll-dot" data-section="about"></div>
        <div className="scroll-dot" data-section="projects"></div>
        <div className="scroll-dot" data-section="videos"></div>
        <div className="scroll-dot" data-section="code"></div>
        <div className="scroll-dot" data-section="services"></div>
        <div className="scroll-dot" data-section="contact"></div>
      </div>

      {/* Background animation elements */}
      <div className="scroll-bg-animation"></div>
      <div className="scroll-wave"></div>
      <div className="scroll-glow"></div>

      <div className="bars-animation">
        <div className="bar" style={{ "--i": 6 } as any}></div>
        <div className="bar" style={{ "--i": 5 } as any}></div>
        <div className="bar" style={{ "--i": 4 } as any}></div>
        <div className="bar" style={{ "--i": 3 } as any}></div>
        <div className="bar" style={{ "--i": 2 } as any}></div>
        <div className="bar" style={{ "--i": 1 } as any}></div>
      </div>

      <section className="home" id="home">
        <div className="home-info">
          <h1>Oluwanifemi Oladimeji</h1>
          <h2>
            I&apos;m a
            <span style={{ "--i": 1 } as any} data-text="Frontend Developer">
              Frontend Developer
            </span>
            <span style={{ "--i": 2 } as any} data-text="Video Editor">
              Video Editor
            </span>
            <span style={{ "--i": 3 } as any} data-text="Graphic Designer">
              Graphic Designer
            </span>
            <span style={{ "--i": 4 } as any} data-text="3D Animator">
              3D Animator
            </span>
          </h2>
          <p>
            Passionate creative professional specializing in modern web development, stunning visual designs, and
            immersive digital experiences. I bring ideas to life through code, creativity, and cutting-edge technology.
          </p>
          <div className="btn-sci">
            <a href="#" className="btn">
              Download CV
            </a>
            <div className="sci">
              <a href="https://github.com/">
                <i className="bx bxl-github"></i>
              </a>
              <a href="#">
                <i className="bx bxl-linkedin"></i>
              </a>
              <a href="#">
                <i className="bx bxl-instagram"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="home-img">
          <div className="img-box">
            <div className="img-item">
              <Image
                src="/images/profile-new.png"
                alt="Oluwanifemi Oladimeji"
                width={400}
                height={400}
                className="profile-image"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-content">
          <h2 className="section-title">
            About <span>Me</span>
          </h2>
          <div className="about-info">
            <div className="about-text">
              <h3>Creative Developer & Designer</h3>
              <p>
                With a passion for creating exceptional digital experiences, I combine technical expertise with creative
                vision. My journey spans across frontend development, video editing, graphic design, and 3D animation.
              </p>
              <p>
                I believe in the power of clean code, beautiful design, and seamless user experiences. Every project is
                an opportunity to push boundaries and create something extraordinary.
              </p>
              <div className="skills">
                <div className="skill-item">
                  <span>HTML/CSS</span>
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ "--width": "90%" } as any}></div>
                  </div>
                </div>
                <div className="skill-item">
                  <span>JavaScript</span>
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ "--width": "85%" } as any}></div>
                  </div>
                </div>
                <div className="skill-item">
                  <span>Video Editing</span>
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ "--width": "95%" } as any}></div>
                  </div>
                </div>
                <div className="skill-item">
                  <span>3D Animation</span>
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ "--width": "80%" } as any}></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-stats">
              <div className="stat-item">
                <h3>50+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat-item">
                <h3>3+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat-item">
                <h3>100%</h3>
                <p>Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="projects" id="projects">
        <div className="projects-content">
          <h2 className="section-title">
            My <span>Projects</span>
          </h2>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-image">
                <Image src="/images/church-website.jpg" alt="Church Website" width={400} height={250} />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href="https://knifeprime.github.io/Leading-people-assembly.com/" className="project-link">
                      <i className="bx bx-link-external"></i>
                    </a>
                    <a href="https://github.com/knifeprime/Leading-people-assembly.com" className="project-link">
                      <i className="bx bxl-github"></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h3>Church Website - God&apos;s Love Evangelical (Leading People&apos;s Assembly)</h3>
                <p>
                  A modern, responsive website built to serve as the digital home for God&apos;s Love Evangelical. The
                  site provides visitors with easy access to sermons, upcoming events, service schedules, and ministry
                  information. Designed with a clean and welcoming interface, it highlights the church&apos;s mission,
                  showcases community activities, and offers simple navigation for both new and existing members.
                </p>
                <div className="project-tech">
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>JavaScript</span>
                </div>
              </div>
            </div>

            <div className="project-card">
              <div className="project-image">
                <Image src="/placeholder.svg?height=250&width=400" alt="E-commerce Platform" width={400} height={250} />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href="#" className="project-link">
                      <i className="bx bx-link-external"></i>
                    </a>
                    <a href="#" className="project-link">
                      <i className="bx bxl-github"></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h3>E-commerce Platform</h3>
                <p>
                  Full-stack e-commerce solution with modern UI, secure payment integration, and comprehensive admin
                  dashboard for inventory management.
                </p>
                <div className="project-tech">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>MongoDB</span>
                </div>
              </div>
            </div>

            <div className="project-card">
              <div className="project-image">
                <Image src="/placeholder.svg?height=250&width=400" alt="Portfolio Website" width={400} height={250} />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href="#" className="project-link">
                      <i className="bx bx-link-external"></i>
                    </a>
                    <a href="#" className="project-link">
                      <i className="bx bxl-github"></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h3>Creative Portfolio Website</h3>
                <p>
                  Interactive portfolio website with smooth animations, responsive design, and dynamic content
                  management system.
                </p>
                <div className="project-tech">
                  <span>Next.js</span>
                  <span>Tailwind CSS</span>
                  <span>Framer Motion</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="videos" id="videos">
        <div className="videos-content">
          <h2 className="section-title">
            Video <span>Editing</span>
          </h2>
          <div className="videos-grid">
            <div className="video-card">
              <div className="video-thumbnail">
                <Image src="/images/video-work-1.jpg" alt="Church Event Promo Video" width={400} height={250} />
                <div className="video-overlay">
                  <div className="play-button">
                    <i className="bx bx-play"></i>
                  </div>
                </div>
              </div>
              <div className="video-info">
                <h3>Church Event Promo Video</h3>
                <p>
                  Dynamic promotional video for church events featuring multiple participants, smooth transitions, and
                  engaging visual effects. Created using professional editing techniques with color grading and motion
                  graphics.
                </p>
                <div className="video-tech">
                  <span>CapCut</span>
                  <span>Color Grading</span>
                  <span>Motion Graphics</span>
                </div>
              </div>
            </div>

            <div className="video-card">
              <div className="video-thumbnail">
                <Image src="/images/video-work-2.jpg" alt="Evangelical Presentation" width={400} height={250} />
                <div className="video-overlay">
                  <div className="play-button">
                    <i className="bx bx-play"></i>
                  </div>
                </div>
              </div>
              <div className="video-info">
                <h3>Evangelical Presentation</h3>
                <p>
                  Professional presentation video with clean typography overlays, smooth camera work, and engaging
                  visual storytelling for religious content.
                </p>
                <div className="video-tech">
                  <span>CapCut</span>
                  <span>D-ID</span>
                  <span>Typography</span>
                </div>
              </div>
            </div>

            <div className="video-card">
              <div className="video-thumbnail">
                <Image src="/images/video-work-3.jpg" alt="Motivational Content" width={400} height={250} />
                <div className="video-overlay">
                  <div className="play-button">
                    <i className="bx bx-play"></i>
                  </div>
                </div>
              </div>
              <div className="video-info">
                <h3>Motivational Content</h3>
                <p>
                  Inspirational video content with dynamic text animations, atmospheric backgrounds, and compelling
                  visual narrative designed to engage and motivate viewers.
                </p>
                <div className="video-tech">
                  <span>CapCut</span>
                  <span>Text Animation</span>
                  <span>Visual Effects</span>
                </div>
              </div>
            </div>

            <div className="video-card">
              <div className="video-thumbnail">
                <Image src="/social-media-video-editing.jpg" alt="Social Media Content" width={400} height={250} />
                <div className="video-overlay">
                  <div className="play-button">
                    <i className="bx bx-play"></i>
                  </div>
                </div>
              </div>
              <div className="video-info">
                <h3>Social Media Content</h3>
                <p>
                  Engaging short-form content optimized for social media platforms with trendy transitions, eye-catching
                  graphics, and viral-worthy editing techniques.
                </p>
                <div className="video-tech">
                  <span>CapCut</span>
                  <span>Social Media</span>
                  <span>Trending Effects</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="code" id="code">
        <div className="code-content">
          <h2 className="section-title">
            Code <span>Projects</span>
          </h2>
          <div className="code-grid">
            <div className="code-card">
              <div className="code-preview">
                <Image src="/images/church-website.jpg" alt="Church Website Code" width={400} height={250} />
                <div className="code-overlay">
                  <div className="code-links">
                    <a href="https://knifeprime.github.io/Leading-people-assembly.com/" className="code-link">
                      <i className="bx bx-link-external"></i>
                    </a>
                    <a href="https://github.com/knifeprime/Leading-people-assembly.com" className="code-link">
                      <i className="bx bxl-github"></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className="code-info">
                <h3>God&apos;s Love Evangelical Church</h3>
                <p>
                  Responsive church website with modern design, event management, sermon archives, and contact forms.
                  Built with clean HTML5, CSS3, and vanilla JavaScript for optimal performance.
                </p>
                <div className="code-tech">
                  <span>HTML5</span>
                  <span>CSS3</span>
                  <span>JavaScript</span>
                  <span>Responsive Design</span>
                </div>
              </div>
            </div>

            <div className="code-card">
              <div className="code-preview">
                <Image src="/react-dashboard-interface.jpg" alt="React Dashboard" width={400} height={250} />
                <div className="code-overlay">
                  <div className="code-links">
                    <a href="#" className="code-link">
                      <i className="bx bx-link-external"></i>
                    </a>
                    <a href="#" className="code-link">
                      <i className="bx bxl-github"></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className="code-info">
                <h3>React Admin Dashboard</h3>
                <p>
                  Modern admin dashboard built with React and TypeScript, featuring data visualization, user management,
                  and real-time analytics with responsive design.
                </p>
                <div className="code-tech">
                  <span>React</span>
                  <span>TypeScript</span>
                  <span>Chart.js</span>
                  <span>Tailwind CSS</span>
                </div>
              </div>
            </div>

            <div className="code-card">
              <div className="code-preview">
                <Image src="/nextjs-ecommerce-website.jpg" alt="Next.js E-commerce" width={400} height={250} />
                <div className="code-overlay">
                  <div className="code-links">
                    <a href="#" className="code-link">
                      <i className="bx bx-link-external"></i>
                    </a>
                    <a href="#" className="code-link">
                      <i className="bx bxl-github"></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className="code-info">
                <h3>Next.js E-commerce Platform</h3>
                <p>
                  Full-stack e-commerce solution with Next.js, featuring product catalog, shopping cart, payment
                  integration, and admin panel for inventory management.
                </p>
                <div className="code-tech">
                  <span>Next.js</span>
                  <span>MongoDB</span>
                  <span>Stripe API</span>
                  <span>Node.js</span>
                </div>
              </div>
            </div>

            <div className="code-card">
              <div className="code-preview">
                <Image src="/portfolio-website-code.jpg" alt="Portfolio Website" width={400} height={250} />
                <div className="code-overlay">
                  <div className="code-links">
                    <a href="#" className="code-link">
                      <i className="bx bx-link-external"></i>
                    </a>
                    <a href="#" className="code-link">
                      <i className="bx bxl-github"></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className="code-info">
                <h3>Interactive Portfolio Website</h3>
                <p>
                  This very portfolio website featuring smooth animations, custom cursor effects, scroll indicators, and
                  responsive design built with modern web technologies.
                </p>
                <div className="code-tech">
                  <span>Next.js</span>
                  <span>CSS Animations</span>
                  <span>JavaScript</span>
                  <span>Responsive</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services" id="services">
        <div className="services-content">
          <h2 className="section-title">
            My <span>Services</span>
          </h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="bx bx-code-alt"></i>
              </div>
              <h3>Frontend Development</h3>
              <p>
                Creating responsive, interactive websites using modern technologies and best practices for optimal user
                experience.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <i className="bx bx-video"></i>
              </div>
              <h3>Video Editing</h3>
              <p>
                Professional video editing services including motion graphics, color correction, and post-production
                effects.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <i className="bx bx-palette"></i>
              </div>
              <h3>Graphic Design</h3>
              <p>Creative visual design solutions for branding, marketing materials, and digital media applications.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <i className="bx bx-cube"></i>
              </div>
              <h3>3D Animation</h3>
              <p>Stunning 3D animations and modeling for entertainment, advertising, and interactive media projects.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-content">
          <h2 className="section-title">
            Get In <span>Touch</span>
          </h2>
          <div className="contact-info">
            <div className="contact-text">
              <h3>Let&apos;s Work Together</h3>
              <p>
                Ready to bring your ideas to life? I&apos;m always excited to work on new projects and collaborate with
                creative minds.
              </p>
              <div className="contact-details">
                <div className="contact-item">
                  <i className="bx bx-envelope"></i>
                  <span>oluwanifemi@example.com</span>
                </div>
                <div className="contact-item">
                  <i className="bx bx-phone"></i>
                  <span>+234 123 456 7890</span>
                </div>
                <div className="contact-item">
                  <i className="bx bx-location-plus"></i>
                  <span>Lagos, Nigeria</span>
                </div>
              </div>
            </div>
            <div className="contact-form">
              <form>
                <div className="form-group">
                  <input type="text" placeholder="Your Name" required />
                  <input type="email" placeholder="Your Email" required />
                </div>
                <input type="text" placeholder="Subject" required />
                <textarea placeholder="Your Message" rows={6} required></textarea>
                <button type="submit" className="btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2024 Oluwanifemi Oladimeji. All rights reserved.</p>
          <div className="footer-social">
            <a href="#">
              <i className="bx bxl-github"></i>
            </a>
            <a href="#">
              <i className="bx bxl-linkedin"></i>
            </a>
            <a href="#">
              <i className="bx bxl-instagram"></i>
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
