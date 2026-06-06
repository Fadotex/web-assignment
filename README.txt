<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Contact SRC Sports Academy - Get in Touch">
    <title>Contact Us - SRC Sports Academy</title>
    <link rel="stylesheet" href="css/style.css">
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet">
</head>
<body>
    <header>
        <nav aria-label="Main navigation">
            <div class="nav-container">
                <div class="logo">SRC Sports Academy</div>
                <button class="hamburger" id="hamburger" aria-expanded="false" aria-controls="nav-links">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <ul id="nav-links" class="nav-links">
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about.html">About</a></li>
                    <li><a href="sports.html">Sports</a></li>
                    <li><a href="events.html">Events</a></li>
                    <li><a href="blog.html">Blog</a></li>
                    <li><a href="register.html">Register</a></li>
                    <li><a href="book.html" class="cta-button">Book Now</a></li>
                    <li><a href="contact.html">Contact</a></li>
                </ul>
                <div class="nav-extras">
                    <input type="text" id="search-input" class="search-bar" placeholder="Search...">
                    <div class="social-icons">
                        <a href="#" title="Facebook" aria-label="Facebook">f</a>
                        <a href="#" title="Instagram" aria-label="Instagram">📷</a>
                        <a href="#" title="Twitter" aria-label="Twitter">𝕏</a>
                        <a href="#" title="YouTube" aria-label="YouTube">▶</a>
                    </div>
                </div>
            </div>
        </nav>
    </header>

    <main>
        <section class="page-hero contact-hero">
            <div class="page-hero-overlay">
                <h1>Contact Us</h1>
                <p>Get in Touch with SRC Sports Academy</p>
            </div>
        </section>

        <section class="contact-info-section">
            <h2>Contact Information</h2>
            <div class="contact-info-cards">
                <article class="contact-info-card">
                    <h3>📍 Location</h3>
                    <p>Pentecost University Sports Complex</p>
                    <p>Sowutuom, Accra</p>
                    <p>Ghana</p>
                </article>
                <article class="contact-info-card">
                    <h3>📧 Email</h3>
                    <p><a href="mailto:info@srcacademy.edu.gh">info@srcacademy.edu.gh</a></p>
                    <p><a href="mailto:coaching@srcacademy.edu.gh">coaching@srcacademy.edu.gh</a></p>
                </article>
                <article class="contact-info-card">
                    <h3>📞 Phone</h3>
                    <p>Main Office: +233 (0) 555 123 456</p>
                    <p>Coaching: +233 (0) 555 123 457</p>
                </article>
            </div>
        </section>

        <section class="map-section">
            <h2>Find Us On Map</h2>
            <div class="map-container">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3971.2154524903396!2d-0.18799032345819286!3d5.5649300332177255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9a1e1e1e1e1e1%3A0x1e1e1e1e1e1e1e1e!2sPentecost%20University!5e0!3m2!1sen!2sgh!4v1234567890" width="100%" height="400" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            </div>
        </section>

        <section class="form-section">
            <h2>Send us a Message</h2>
            <form id="contact-form" class="contact-form">
                <div class="form-group">
                    <label for="contact-name">Your Name <span class="required">*</span></label>
                    <input type="text" id="contact-name" name="contact-name" placeholder="Enter your name" required aria-label="Your name" aria-describedby="contact-name-error">
                    <span id="contact-name-error" class="error-message"></span>
                </div>

                <div class="form-group">
                    <label for="contact-email">Email Address <span class="required">*</span></label>
                    <input type="email" id="contact-email" name="contact-email" placeholder="your@email.com" required aria-label="Email address" aria-describedby="contact-email-error">
                    <span id="contact-email-error" class="error-message"></span>
                </div>

                <div class="form-group">
                    <label for="contact-subject">Subject <span class="required">*</span></label>
                    <input type="text" id="contact-subject" name="contact-subject" placeholder="What is this about?" required aria-label="Message subject" aria-describedby="contact-subject-error">
                    <span id="contact-subject-error" class="error-message"></span>
                </div>

                <div class="form-group">
                    <label for="contact-message">Message <span class="required">*</span></label>
                    <textarea id="contact-message" name="contact-message" placeholder="Please share your message or inquiry" rows="6" required aria-label="Your message" aria-describedby="contact-message-error"></textarea>
                    <span id="contact-message-error" class="error-message"></span>
                </div>

                <button type="submit" class="btn btn-primary btn-full">Send Message</button>
            </form>

            <div id="contact-success" class="success-message" role="alert" style="display: none;">
                <h2>Message Sent Successfully!</h2>
                <p>Thank you for contacting SRC Sports Academy. We appreciate your inquiry and will get back to you as soon as possible.</p>
                <p>Our team typically responds to messages within 24-48 hours during business days.</p>
                <a href="index.html" class="btn btn-primary">Return to Home</a>
            </div>
        </section>

        <section class="faq-section">
            <h2>Frequently Asked Questions</h2>
            <div class="faq-cards">
                <article class="faq-card">
                    <h3>What are the academy's operating hours?</h3>
                    <p>The academy operates Monday through Sunday, 6:00 AM to 8:00 PM. Specific program times vary by sport. Check our events page or contact us for detailed schedules.</p>
                </article>
                <article class="faq-card">
                    <h3>Do I need to be a student to join?</h3>
                    <p>While the academy is primarily for Pentecost University students, we welcome community members. Please contact us to inquire about community membership options.</p>
                </article>
                <article class="faq-card">
                    <h3>What is the cost of membership?</h3>
                    <p>Membership fees vary depending on the sport and program type. Contact our office for current pricing or visit the register page for more information.</p>
                </article>
                <article class="faq-card">
                    <h3>Are there beginner programs?</h3>
                    <p>Yes! We have programs for all skill levels. Whether you're a complete beginner or advanced athlete, we have something for you.</p>
                </article>
                <article class="faq-card">
                    <h3>Can I try before committing?</h3>
                    <p>Absolutely! We offer trial sessions for most sports. Book a trial training session through our "Book Online" page or contact our coaching team.</p>
                </article>
                <article class="faq-card">
                    <h3>Do you offer group training?</h3>
                    <p>Yes, we offer both individual and group training sessions. Contact us to discuss custom group training packages for your team.</p>
                </article>
            </div>
        </section>
    </main>

    <footer>
        <div class="footer-container">
            <div class="footer-section">
                <h4>SRC Sports Academy</h4>
                <p>Championing excellence in sports and community development</p>
            </div>
            <div class="footer-section">
                <h4>Quick Links</h4>
                <ul>
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about.html">About</a></li>
                    <li><a href="sports.html">Sports</a></li>
                    <li><a href="events.html">Events</a></li>
                </ul>
            </div>
            <div class="footer-section">
                <h4>More</h4>
                <ul>
                    <li><a href="blog.html">Blog</a></li>
                    <li><a href="register.html">Register</a></li>
                    <li><a href="book.html">Book Now</a></li>
                    <li><a href="contact.html">Contact</a></li>
                </ul>
            </div>
            <div class="footer-section">
                <h4>Follow Us</h4>
                <div class="social-icons">
                    <a href="#" aria-label="Facebook">f</a>
                    <a href="#" aria-label="Instagram">📷</a>
                    <a href="#" aria-label="Twitter">𝕏</a>
                    <a href="#" aria-label="YouTube">▶</a>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 SRC Sports Academy, Pentecost University. All rights reserved.</p>
            <p id="visitor-count">Visitors: 0</p>
        </div>
    </footer>

    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="js/main.js"></script>
</body>
</html>