import './Home.css' 
import {Link} from 'react-router'
function Home() {
  const phone = "917993043029";

  return (
    <div className="website">

      
      <nav className="navbar">
        <a href="#home" className="logo">
          RUCHI <span>HOMES</span>
          <small>LADIES HOSTEL</small>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <Link to="/rooms">Rooms</Link>
          <Link to="/facilities">Facilities</Link>
          <a href="#contact">Contact</a>
        </div>

        <a
          className="nav-button"
          href={`https://wa.me/${phone}`}
          target="_blank"
          rel="noreferrer"
        >
          Enquire Now
        </a>
      </nav>

      
      <section className="hero" id="home">
        <div className="hero-overlay">
          <div className="hero-content">
            <p className="gold-text">
              WELCOME TO RUCHI HOMES
            </p>

            <h1>
              Your Comfort.
              <br />
              <span>Your Second Home.</span>
            </h1>

            <p className="hero-description">
              Experience comfortable living, a welcoming
              atmosphere and modern facilities at our
              ladies hostel in Perungudi, Chennai.
            </p>

            <div className="hero-buttons">
              <Link to="/rooms" className="gold-button">
                Explore Rooms →
              </Link>

              <a href="#contact" className="outline-button">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="about section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"
            alt="Elegant hostel interior"
          />
        </div>

        <div className="about-content">
          <p className="section-label">ABOUT OUR HOSTEL</p>
          <h2>
            Feel at Home,
            <span> Even When Away.</span>
          </h2>

          <p>
            Welcome to Ruchi Homes Ladies Hostel,
            your comfortable living destination in
            Perungudi, Chennai.
          </p>

          <p>
            We offer convenient shared accommodation
            with essential facilities, a welcoming
            environment and a focus on comfortable
            everyday living.
          </p>

          <div className="about-location">
            <span><a href="https://www.google.com/maps/place/Ruchi+Homes+Ladies+Hostel/@12.9504273,80.2421063,17z/data=!3m1!4b1!4m6!3m5!1s0x3a525d05181d6ac3:0x3921987da15e8524!8m2!3d12.9504221!4d80.2446812!16s%2Fg%2F11kj1ktgl3?hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D">📍 Perungudi, Chennai</a></span>
          </div>
        </div>
      </section>
  
      <section className="contact section" id="contact">
        <p className="section-label">GET IN TOUCH</p>
        <h2>Find Your New Home Today.</h2>
        <p>
          Have questions about rooms or availability?
          Contact Ruchi Homes today.
        </p>

        <div className="contact-details">
          <p> Perungudi, Chennai, Tamil Nadu</p>
          <p>📞 +91 79930 43029</p>
          <p><a href="https://www.google.com/maps/place/Ruchi+Homes+Ladies+Hostel/@12.9504273,80.2421063,17z/data=!3m1!4b1!4m6!3m5!1s0x3a525d05181d6ac3:0x3921987da15e8524!8m2!3d12.9504221!4d80.2446812!16s%2Fg%2F11kj1ktgl3?hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D">📍 location</a></p>
        </div>

        <a
          className="gold-button"
          href={`https://wa.me/${phone}?text=${encodeURIComponent(
            "Hello Ruchi Homes, I would like to know about room availability and pricing."
          )}`}
          target="_blank"
          rel="noreferrer"
        >
          Chat on WhatsApp →
        </a>
      </section>

      
      <footer>
        <a href="#home" className="footer-logo">
          RUCHI HOMES
        </a>
        <p>Comfort • Care • Community</p>
        <p>© 2026 Ruchi Homes Ladies Hostel. All rights reserved.</p>
      </footer>
      

    </div>
  );
}

export default Home