# BrightPath Academy Website

A complete, professional multi-page school website built with HTML, CSS, and vanilla JavaScript.

## 🎓 About

BrightPath Academy is a premier educational institution website showcasing:
- Early Childhood through Senior High School programmes
- Academic excellence with 98% WASSCE pass rate
- Modern facilities and dedicated faculty
- STEM, Arts & Sports programmes

## 📁 Project Structure

```
brightpath-academy/
│
├── index.html           # Home page with hero, stats, testimonials
├── about.html           # School history, mission, values, team
├── programmes.html      # Detailed programme descriptions
├── admissions.html      # Admissions info with enquiry form
├── contact.html         # Contact form and school details
├── style.css            # Shared stylesheet with responsive design
├── main.js              # Shared JavaScript for interactivity
└── README.md            # This file
```

## ✨ Features

### Design
- **Brand Colors:** Navy (#0b1f3a), Gold (#c9a84c), Cream (#faf7f2)
- **Typography:** Playfair Display (headings) + DM Sans (body)
- **Fully Responsive:** Mobile, tablet, and desktop optimized
- **Smooth Animations:** Intersection Observer API for fade-in effects

### Interactive Elements
- Sticky navigation with mobile menu
- Active page highlighting in navigation
- Animated statistics counter on homepage
- Form validation with success messages
- Smooth scroll behavior
- Professional contact and admissions forms

### Pages Overview

#### 1. **Home (index.html)**
- Hero section with call-to-action buttons
- Animated statistics card (98% pass rate, 1,400+ students, etc.)
- About preview with three core pillars
- Six programme cards
- Parent/alumni testimonials
- Admissions call-to-action banner

#### 2. **About (about.html)**
- School history and milestones (founded 2006)
- Mission and vision statements
- Six core values
- Leadership team profiles
- "Why Choose BrightPath" section

#### 3. **Programmes (programmes.html)**
- Early Childhood (Ages 2-5)
- Primary School (P1-P6)
- Junior High School (JHS 1-3)
- Senior High School (SHS 1-3) with 3 tracks
- STEM Club (robotics, coding, innovation)
- Arts & Sports programmes

#### 4. **Admissions (admissions.html)**
- Admissions process (4 steps)
- Requirements and important dates
- **Working enquiry form** with validation:
  - Student's Full Name
  - Parent/Guardian Name
  - Email & Phone
  - Child's Age
  - Programme dropdown
  - Additional message
- FAQ section

#### 5. **Contact (contact.html)**
- Quick contact info cards
- **Working contact form** with validation:
  - Name, Email, Subject, Message
- School details card with full contact info
- Google Maps placeholder (ready for iframe)
- Directions by car and public transport

## 🚀 Deployment

### Option 1: Netlify (Recommended - Easiest)

1. **Drag & Drop:**
   - Go to [netlify.com](https://www.netlify.com/)
   - Drag the entire project folder to Netlify Drop
   - Your site is live instantly!

2. **Via Git:**
   ```bash
   # Initialize git repository
   git init
   git add .
   git commit -m "Initial commit"
   
   # Push to GitHub and connect to Netlify
   ```

### Option 2: GitHub Pages

1. Create a new repository on GitHub
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/brightpath-academy.git
   git push -u origin main
   ```
3. Enable GitHub Pages in repository settings

### Option 3: Any Static Host

Upload all files to any static hosting service:
- Vercel
- Cloudflare Pages
- AWS S3
- Firebase Hosting

## 📝 Customization Guide

### Adding Google Maps

Replace the map placeholder in `contact.html` (around line 170) with:

```html
<iframe 
  src="YOUR_GOOGLE_MAPS_EMBED_URL"
  width="100%" 
  height="450" 
  style="border:0; border-radius: 12px;" 
  allowfullscreen="" 
  loading="lazy"
  referrerpolicy="no-referrer-when-downgrade">
</iframe>
```

To get your embed URL:
1. Go to Google Maps
2. Search for your location
3. Click "Share" → "Embed a map"
4. Copy the iframe code

### Updating Contact Information

Edit these values in all HTML files (footer sections):
- Address: "East Legon, Accra, Ghana"
- Phone: "+233 30 123 4567"
- Email: "info@brightpathacademy.edu.gh"

### Changing Colors

Edit CSS variables in `style.css` (lines 10-14):
```css
--navy: #0b1f3a;
--gold: #c9a84c;
--cream: #faf7f2;
```

### Form Submission

Currently, forms show success messages without backend integration. To connect to a backend:

1. **Edit `main.js`** (lines 135-180 for admissions, 185-230 for contact)
2. Replace `console.log(data)` with actual API call:

```javascript
// Example with Fetch API
fetch('YOUR_API_ENDPOINT', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
})
.then(response => response.json())
.then(result => {
    // Show success message
})
.catch(error => {
    // Handle error
});
```

**Popular form services:**
- Formspree
- Netlify Forms
- EmailJS
- Web3Forms

## 🛠️ Technologies Used

- **HTML5:** Semantic markup
- **CSS3:** Custom properties, Grid, Flexbox, animations
- **JavaScript (ES6+):** Vanilla JS, no dependencies
  - Intersection Observer API
  - Form validation
  - Dynamic interactions

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This is a custom-built website template. Feel free to modify and use for your educational institution.

## 👨‍💻 Support

For questions or customization requests, contact the development team.

---

**Built with ❤️ for educational excellence**

*BrightPath Academy - Shaping Tomorrow's Leaders Today*
