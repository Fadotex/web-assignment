<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Join SRC Sports Academy - Registration Form">
    <title>Register - SRC Sports Academy</title>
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
        <section class="page-hero register-hero">
            <div class="page-hero-overlay">
                <h1>Join the Academy</h1>
                <p>Start Your Sporting Journey Today</p>
            </div>
        </section>

        <section class="form-section">
            <form id="registration-form" class="registration-form">
                <div class="form-group">
                    <label for="reg-full-name">Full Name <span class="required">*</span></label>
                    <input type="text" id="reg-full-name" name="reg-full-name" placeholder="Enter your full name" required aria-label="Full name" aria-describedby="reg-full-name-error">
                    <span id="reg-full-name-error" class="error-message"></span>
                </div>

                <div class="form-group">
                    <label for="reg-student-id">Student ID <span class="required">*</span></label>
                    <input type="text" id="reg-student-id" name="reg-student-id" placeholder="e.g., PUIT/24210109" required aria-label="Student ID" aria-describedby="reg-student-id-error">
                    <span id="reg-student-id-error" class="error-message"></span>
                </div>

                <div class="form-group">
                    <label for="reg-email">Email Address <span class="required">*</span></label>
                    <input type="email" id="reg-email" name="reg-email" placeholder="your@email.com" required aria-label="Email address" aria-describedby="reg-email-error">
                    <span id="reg-email-error" class="error-message"></span>
                </div>

                <div class="form-group">
                    <label for="reg-phone">Phone Number</label>
                    <input type="tel" id="reg-phone" name="reg-phone" placeholder="+233 XX XXX XXXX" aria-label="Phone number">
                </div>

                <div class="form-group">
                    <label for="reg-sport">Sport of Interest <span class="required">*</span></label>
                    <select id="reg-sport" name="reg-sport" required aria-label="Sport of interest" aria-describedby="reg-sport-error">
                        <option value="">-- Select a sport --</option>
                        <option value="football">Football</option>
                        <option value="rugby">Rugby</option>
                        <option value="ballet">Ballet</option>
                        <option value="table-tennis">Table Tennis</option>
                        <option value="handball">Handball</option>
                        <option value="gymnastics">Gymnastics</option>
                        <option value="wrestling">Wrestling</option>
                        <option value="taekwondo">Taekwondo</option>
                        <option value="judo">Judo</option>
                        <option value="volleyball">Volleyball</option>
                    </select>
                    <span id="reg-sport-error" class="error-message"></span>
                </div>

                <fieldset class="form-fieldset">
                    <legend>Experience Level <span class="required">*</span></legend>
                    <div class="radio-group">
                        <label>
                            <input type="radio" name="reg-experience" value="beginner" required aria-label="Beginner level"> Beginner
                        </label>
                        <label>
                            <input type="radio" name="reg-experience" value="intermediate" aria-label="Intermediate level"> Intermediate
                        </label>
                        <label>
                            <input type="radio" name="reg-experience" value="advanced" aria-label="Advanced level"> Advanced
                        </label>
                    </div>
                    <span id="reg-experience-error" class="error-message"></span>
                </fieldset>

                <div class="form-group">
                    <label class="checkbox-label">
                        <input type="checkbox" id="reg-newsletter" name="reg-newsletter" aria-label="Subscribe to newsletter">
                        Subscribe to our newsletter for updates and special offers
                    </label>
                </div>

                <div class="form-group">
                    <label for="reg-captcha-answer">CAPTCHA: What is 5 + 8? <span class="required">*</span></label>
                    <input type="text" id="reg-captcha-answer" name="reg-captcha-answer" placeholder="Enter your answer" required aria-label="CAPTCHA answer" aria-describedby="reg-captcha-error">
                    <span id="reg-captcha-error" class="error-message"></span>
                </div>

                <button type="submit" class="btn btn-primary btn-full">Complete Registration</button>
            </form>

            <div id="registration-success" class="success-message" role="alert" style="display: none;">
                <h2>Registration Successful! 🎉</h2>
                <p>Welcome to SRC Sports Academy!</p>
                <p><strong>Registration Details:</strong></p>
                <div id="registration-details-display"></div>
                <p>A confirmation email has been sent to your address. You'll receive further information about class schedules, fees, and next steps shortly.</p>
                <p>If you have any questions, please don't hesitate to contact our team at contact@srcacademy.edu.gh</p>
                <a href="index.html" class="btn btn-primary">Return to Home</a>
            </div>
        </section>

        <section class="registration-info">
            <h2>Why Join SRC Sports Academy?</h2>
            <div class="info-cards">
                <article class="info-card">
                    <h3>Expert Coaching</h3>
                    <p>Learn from certified coaches with years of professional experience in your chosen sport.</p>
                </article>
                <article class="info-card">
                    <h3>State-of-the-art Facilities</h3>
                    <p>Train using modern equipment and professional-grade facilities designed for optimal performance.</p>
                </article>
                <article class="info-card">
                    <h3>Community</h3>
                    <p>Join a supportive community of athletes dedicated to personal growth and excellence.</p>
                </article>
                <article class="info-card">
                    <h3>All Skill Levels</h3>
                    <p>Whether you're a beginner or advanced athlete, we have programs tailored to your level.</p>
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