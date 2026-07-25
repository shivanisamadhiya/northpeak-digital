import "./App.css";

function App() {
  return (
    <div className="container">
      <nav className="navbar">
  <h2>NorthPeak Digital</h2>

  <ul>
    <li><a href="#home">Home</a></li>
    <li><a href="#services">Services</a></li>
    <li><a href="#pricing">Pricing</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
</nav>
      <header className="hero" id="home">
        <h1>NorthPeak Digital</h1>
        <p>
          We build modern websites that help businesses grow faster.
        </p>
        <button
  onClick={() =>
    document
      .querySelector(".contact")
      .scrollIntoView({ behavior: "smooth" })
  }
>
  Get Free Consultation
</button>
      </header>

<section className="about">
  <h2>About Us</h2>

  <p>
    NorthPeak Digital is a creative digital agency helping startups
    and businesses build powerful websites, improve online presence,
    and increase customer engagement through modern technology.
  </p>
</section>

<section className="why-us">
  <h2>Why Choose Us?</h2>

  <div className="cards">
    <div className="card">
      <h3>Fast Delivery</h3>
      <p>Projects delivered on time without compromising quality.</p>
    </div>

    <div className="card">
      <h3>Experienced Team</h3>
      <p>Professional developers and designers with industry experience.</p>
    </div>

    <div className="card">
      <h3>24/7 Support</h3>
      <p>Dedicated customer support whenever you need assistance.</p>
    </div>
  </div>
</section>

      <section className="services" id="services">
        <h2>Our Services</h2>

        <div className="cards">
          <div className="card">Web Development</div>
          <div className="card">UI/UX Design</div>
          <div className="card">SEO</div>
          <div className="card">Digital Marketing</div>
          <div className="card">Shopify Development</div>
          <div className="card">Branding</div>
        </div>
      </section>

      <section className="pricing" id="pricing">
        <h2>Pricing</h2>

        <div className="cards">
          <div className="card">
            <h3>Starter</h3>
            <p>₹9,999</p>
          </div>

          <div className="card">
            <h3>Professional</h3>
            <p>₹24,999</p>
          </div>

          <div className="card">
            <h3>Enterprise</h3>
            <p>Custom Quote</p>
          </div>
        </div>
      </section>




<section className="testimonials">
  <h2>What Our Clients Say</h2>

  <div className="cards">
    <div className="card">
      <h3>John Smith</h3>
      <p>
        "NorthPeak Digital transformed our business with a fast,
        modern website. Highly recommended!"
      </p>
    </div>

    <div className="card">
      <h3>Sarah Johnson</h3>
      <p>
        "Professional team, great communication, and amazing
        results."
      </p>
    </div>

    <div className="card">
      <h3>Michael Brown</h3>
      <p>
        "Our sales increased after launching our new website."
      </p>
    </div>
  </div>
</section>

<section className="results">
  <h2>Our Results</h2>

  <div className="cards">
    <div className="card">
      <h3>250+</h3>
      <p>Projects Delivered</p>
    </div>

    <div className="card">
      <h3>98%</h3>
      <p>Client Satisfaction</p>
    </div>

    <div className="card">
      <h3>120+</h3>
      <p>Happy Clients</p>
    </div>

    <div className="card">
      <h3>24/7</h3>
      <p>Support</p>
    </div>
  </div>
</section>
      <section className="faq" id="faq">
        <h2>Frequently Asked Questions</h2>

     <div className="card">
         <h3>How long does a website take?</h3>
         <p>Most projects are completed within 1–3 weeks depending on the requirements.</p>
     </div>

  <div className="card">
    <h3>Do you provide SEO?</h3>
    <p>Yes, we provide technical SEO and on-page optimization for all websites.</p>
  </div>

  <div className="card">
    <h3>Do you offer support after launch?</h3>
    <p>Yes, we provide ongoing maintenance and support plans.</p>
  </div>
</section>

      <section className="contact" id="contact">
        <h2>Contact Us</h2>

        
          <form
  onSubmit={(e) => {
    e.preventDefault();

    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const message = e.target.message.value.trim();

    if (!name || !email || !message) {
      alert("Please fill all fields.");
      return;
    }

    alert("Thank you! Your message has been submitted.");
    e.target.reset();
  }}
>
  <input
    type="text"
    name="name"
    placeholder="Your Name"
    required
  />

  <input
    type="email"
    name="email"
    placeholder="Email Address"
    required
  />

  <textarea
    name="message"
    placeholder="Your Message"
    required
  ></textarea>

  <button type="submit">Send Message</button>
</form>
        
      </section>

      <footer className="footer">
  <div className="footer-content">
    <h2>NorthPeak Digital</h2>

    <p>
      We create modern websites, Shopify stores and digital
      experiences that help businesses grow.
    </p>

    <div className="footer-links">
      <a href="#home">Home</a>
      <a href="#services">Services</a>
      <a href="#pricing">Pricing</a>
      <a href="#contact">Contact</a>
    </div>

    <p className="copyright">
      © 2026 NorthPeak Digital. All Rights Reserved.
    </p>

    <p className="credit">
      Built for Digital Heroes Training Task
    </p>
  </div>
</footer>
      
    </div>
  );
}

export default App;