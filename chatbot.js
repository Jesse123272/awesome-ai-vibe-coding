/* ================================
   BrightPath Academy - Chatbot
   ================================ */

(function () {
  'use strict';

  // ── Knowledge Base ────────────────────────────────────────────────────────
  const KB = {
    greetings: {
      patterns: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy', 'greetings'],
      responses: [
        "Hello! 👋 Welcome to BrightPath Academy. I'm Bright, your virtual assistant. How can I help you today?",
        "Hi there! 😊 Welcome to BrightPath Academy. I'm here to help with any questions about admissions, programmes, fees, or anything else!",
        "Good day! 🌟 Welcome to BrightPath Academy. What can I help you with today?"
      ]
    },

    admissions: {
      patterns: ['admission', 'apply', 'application', 'enroll', 'enrol', 'register', 'join', 'intake', 'how to apply', 'how do i apply'],
      response: `📋 <strong>Admissions at BrightPath Academy</strong><br><br>
Here's our simple 4-step process:<br>
1️⃣ <strong>Submit Enquiry</strong> – Fill out our online enquiry form<br>
2️⃣ <strong>Campus Tour</strong> – Schedule a visit to see our facilities<br>
3️⃣ <strong>Assessment</strong> – Age-appropriate assessment for your child<br>
4️⃣ <strong>Enrolment</strong> – Complete registration and secure your place<br><br>
📅 <strong>Applications open:</strong> January 2026<br>
📅 <strong>Deadline:</strong> June 30, 2026<br>
📅 <strong>Academic year begins:</strong> September 2026<br><br>
<a href="admissions.html" class="chat-link">→ Start Your Application</a>`
    },

    programmes: {
      patterns: ['programme', 'program', 'course', 'class', 'curriculum', 'subject', 'study', 'offer', 'what do you teach'],
      response: `📚 <strong>Our Programmes</strong><br><br>
We offer 6 comprehensive programmes:<br><br>
🧸 <strong>Early Childhood</strong> – Ages 2–5 (Play-based learning)<br>
📖 <strong>Primary School</strong> – Primary 1–6<br>
🎓 <strong>Junior High School</strong> – JHS 1–3 (BECE prep)<br>
🏆 <strong>Senior High School</strong> – SHS 1–3 (WASSCE prep)<br>
🤖 <strong>STEM Club</strong> – Robotics, coding & science<br>
🎨 <strong>Arts & Sports</strong> – Music, drama, football & more<br><br>
<a href="programmes.html" class="chat-link">→ Explore All Programmes</a>`
    },

    earlyChildhood: {
      patterns: ['early childhood', 'kindergarten', 'nursery', 'toddler', 'preschool', 'playgroup', 'age 2', 'age 3', 'age 4', 'age 5'],
      response: `🧸 <strong>Early Childhood (Ages 2–5)</strong><br><br>
Our play-based programme nurtures young minds through:<br>
✓ Phonics & early literacy<br>
✓ Numbers, shapes & patterns<br>
✓ Creative arts & music<br>
✓ Social & emotional development<br>
✓ Outdoor play & motor skills<br><br>
Small class sizes ensure every child gets individual attention in our bright, colorful classrooms.<br><br>
<a href="programmes.html#early-childhood" class="chat-link">→ Learn More</a>`
    },

    primary: {
      patterns: ['primary', 'primary school', 'primary 1', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'elementary'],
      response: `📖 <strong>Primary School (P1–P6)</strong><br><br>
Our primary programme builds strong foundations in:<br>
✓ English, Mathematics & Science<br>
✓ Social Studies & Ghanaian culture<br>
✓ ICT & digital literacy<br>
✓ French & Creative Arts<br>
✓ Physical Education<br><br>
<strong>Max class size:</strong> 25 students for personalised attention.<br><br>
<a href="programmes.html#primary" class="chat-link">→ Learn More</a>`
    },

    jhs: {
      patterns: ['jhs', 'junior high', 'bece', 'basic education certificate', 'jhs 1', 'jhs 2', 'jhs 3', 'form 1', 'form 2', 'form 3'],
      response: `🎓 <strong>Junior High School (JHS 1–3)</strong><br><br>
We prepare students thoroughly for the BECE:<br>
✓ Subject-specialist teachers<br>
✓ Regular mock examinations<br>
✓ After-school study sessions<br>
✓ Career guidance & SHS placement support<br>
✓ <strong>95%+ BECE aggregate pass rate</strong><br><br>
<a href="programmes.html#jhs" class="chat-link">→ Learn More</a>`
    },

    shs: {
      patterns: ['shs', 'senior high', 'wassce', 'west africa', 'shs 1', 'shs 2', 'shs 3', 'sixth form', 'a level', 'science track', 'business track', 'arts track'],
      response: `🏆 <strong>Senior High School (SHS 1–3)</strong><br><br>
We offer three specialised tracks:<br>
🔬 <strong>Science</strong> – Physics, Chemistry, Biology, Elective Maths<br>
💼 <strong>Business</strong> – Accounting, Economics, Management<br>
📖 <strong>General Arts</strong> – Literature, History, Geography, Government<br><br>
🏅 <strong>98% WASSCE pass rate</strong> over the past 5 years<br>
🎓 Graduates admitted to top Ghanaian & international universities<br><br>
<a href="programmes.html#shs" class="chat-link">→ Learn More</a>`
    },

    stem: {
      patterns: ['stem', 'robotics', 'coding', 'programming', 'technology', 'science club', 'innovation', 'computer', 'tech', 'robot'],
      response: `🤖 <strong>STEM Club & Innovation</strong><br><br>
Our STEM Club meets <strong>twice weekly</strong> and covers:<br>
✓ Python & Scratch programming<br>
✓ Robotics design & competition<br>
✓ Science experiments & lab work<br>
✓ 3D printing & engineering projects<br>
✓ Innovation & entrepreneurship<br><br>
Open to students from <strong>Primary 4 through SHS 3</strong>.<br><br>
<a href="programmes.html#stem" class="chat-link">→ Learn More</a>`
    },

    arts: {
      patterns: ['arts', 'sports', 'music', 'drama', 'football', 'soccer', 'basketball', 'athletics', 'dance', 'painting', 'creative', 'choir', 'theatre'],
      response: `🎨 <strong>Arts & Sports Programmes</strong><br><br>
<strong>Creative Arts:</strong><br>
🎵 Music – Choir, piano, drums, guitar<br>
🎭 Drama – Theatre, speech & debate<br>
🖼️ Visual Arts – Painting, sculpture, crafts<br>
💃 Dance – Ghanaian & contemporary<br><br>
<strong>Sports:</strong><br>
⚽ Football (boys & girls teams)<br>
🏃 Track & Field<br>
🏀 Basketball & 🏐 Volleyball<br><br>
<a href="programmes.html#arts-sports" class="chat-link">→ Learn More</a>`
    },

    fees: {
      patterns: ['fee', 'fees', 'cost', 'tuition', 'price', 'how much', 'charges', 'payment', 'scholarship', 'financial aid', 'bursary', 'afford'],
      response: `💳 <strong>Fees & Financial Support</strong><br><br>
For detailed and up-to-date fee information, please contact our admissions office directly — fees vary by programme level.<br><br>
📞 <strong>Call:</strong> +233 53 060 0127<br>
✉️ <strong>Email:</strong> asirifin146@gmail.com<br><br>
💡 <strong>We also offer:</strong><br>
🎓 Merit-based scholarships for exceptional students<br>
🤝 Need-based financial aid for qualifying families<br><br>
<a href="admissions.html" class="chat-link">→ Apply & Enquire</a>`
    },

    contact: {
      patterns: ['contact', 'phone', 'call', 'email', 'reach', 'speak', 'whatsapp', 'message', 'talk', 'number', 'get in touch'],
      response: `📞 <strong>Contact BrightPath Academy</strong><br><br>
📍 <strong>Location:</strong> East Legon, Accra, Ghana<br>
📌 <strong>GPS:</strong> GA-033-4567<br>
📞 <strong>Phone:</strong> <a href="tel:+233530600127" class="chat-link">+233 53 060 0127</a><br>
✉️ <strong>Email:</strong> <a href="mailto:asirifin146@gmail.com" class="chat-link">asirifin146@gmail.com</a><br>
💬 <strong>WhatsApp:</strong> <a href="https://wa.me/233530600127" target="_blank" class="chat-link">Chat with us</a><br><br>
🕒 <strong>Office Hours:</strong> Mon–Fri, 7:00 AM – 4:00 PM<br><br>
<a href="contact.html" class="chat-link">→ Contact Page</a>`
    },

    location: {
      patterns: ['location', 'address', 'where', 'direction', 'gps', 'map', 'find', 'how to get', 'navigate', 'east legon', 'accra'],
      response: `📍 <strong>Our Location</strong><br><br>
We're situated in <strong>East Legon, Accra, Ghana</strong>.<br><br>
📌 <strong>GPS Address:</strong> GA-033-4567<br><br>
🗺️ <strong>Get Directions:</strong><br>
<a href="https://maps.google.com/?q=East+Legon+Accra+Ghana" target="_blank" class="chat-link">→ Open in Google Maps</a><br>
<a href="https://waze.com/ul?q=East+Legon+Accra+Ghana" target="_blank" class="chat-link">→ Open in Waze</a><br><br>
<a href="contact.html" class="chat-link">→ View Full Directions</a>`
    },

    hours: {
      patterns: ['hour', 'hours', 'open', 'close', 'time', 'when', 'office', 'school day', 'school time', 'schedule'],
      response: `🕒 <strong>School Hours</strong><br><br>
🏫 <strong>School Day:</strong> Mon–Fri, 7:00 AM – 3:30 PM<br>
🗃️ <strong>Admin Office:</strong> Mon–Fri, 7:00 AM – 4:00 PM<br>
📞 <strong>Phone support:</strong> Mon–Fri, 8:00 AM – 4:00 PM<br><br>
We are closed on weekends and Ghanaian public holidays.<br><br>
For urgent enquiries outside office hours, please use WhatsApp.`
    },

    about: {
      patterns: ['about', 'history', 'founded', 'established', 'how old', 'background', 'story', 'mission', 'vision', 'values', 'principal', 'head'],
      response: `🏫 <strong>About BrightPath Academy</strong><br><br>
Founded in <strong>2006</strong>, BrightPath Academy has grown into one of Ghana's most respected educational institutions.<br><br>
📊 <strong>By the numbers:</strong><br>
👨‍🎓 1,400+ students<br>
👩‍🏫 85+ dedicated staff<br>
🏆 98% WASSCE pass rate<br>
🎓 20 years of excellence<br><br>
<strong>Our Mission:</strong> To nurture academic brilliance, character, and creativity in every student.<br><br>
<a href="about.html" class="chat-link">→ Learn Our Full Story</a>`
    },

    documents: {
      patterns: ['document', 'requirement', 'required', 'need', 'bring', 'birth certificate', 'report', 'passport', 'photo', 'immunization'],
      response: `📄 <strong>Required Documents for Admission</strong><br><br>
Please prepare the following:<br>
✓ Completed application form<br>
✓ Child's birth certificate (original + copy)<br>
✓ Recent passport-size photographs (3 copies)<br>
✓ Previous school reports (if applicable)<br>
✓ Parent/Guardian ID<br>
✓ Immunization records<br><br>
<a href="admissions.html" class="chat-link">→ Go to Admissions</a>`
    },

    tour: {
      patterns: ['tour', 'visit', 'campus', 'see the school', 'come see', 'facility', 'facilities', 'lab', 'library', 'field'],
      response: `🏫 <strong>Book a Campus Tour</strong><br><br>
We'd love to show you around BrightPath Academy!<br><br>
Our campus features:<br>
🔬 Science & computer laboratories<br>
📚 Well-stocked library<br>
⚽ Sports fields & courts<br>
🎨 Creative arts studios<br>
🤖 STEM innovation centre<br><br>
To schedule a tour, contact us:<br>
📞 <a href="tel:+233530600127" class="chat-link">+233 53 060 0127</a><br>
💬 <a href="https://wa.me/233530600127" target="_blank" class="chat-link">WhatsApp us</a><br><br>
<a href="contact.html" class="chat-link">→ Contact Page</a>`
    },

    thanks: {
      patterns: ['thank', 'thanks', 'thank you', 'appreciate', 'helpful', 'great', 'awesome', 'perfect', 'excellent'],
      responses: [
        "You're very welcome! 😊 Is there anything else I can help you with?",
        "Happy to help! 🌟 Feel free to ask if you have more questions.",
        "My pleasure! 🎓 Don't hesitate to reach out if you need anything else."
      ]
    },

    bye: {
      patterns: ['bye', 'goodbye', 'see you', 'later', 'ciao', 'take care', 'farewell'],
      responses: [
        "Goodbye! 👋 Thank you for your interest in BrightPath Academy. Hope to see you soon!",
        "Take care! 😊 We look forward to welcoming you to BrightPath Academy.",
        "Farewell! 🌟 Feel free to come back anytime. Have a wonderful day!"
      ]
    }
  };

  // ── Quick Reply Suggestions ───────────────────────────────────────────────
  const QUICK_REPLIES = [
    { label: '📋 Admissions',      text: 'How do I apply for admission?' },
    { label: '📚 Programmes',      text: 'What programmes do you offer?' },
    { label: '💳 Fees',            text: 'What are the school fees?' },
    { label: '📍 Location',        text: 'Where is the school located?' },
    { label: '🕒 School Hours',    text: 'What are your school hours?' },
    { label: '🏫 Campus Tour',     text: 'I would like to book a campus tour' },
    { label: '📄 Documents',       text: 'What documents do I need for admission?' },
    { label: '📞 Contact',         text: 'How can I contact the school?' }
  ];

  // ── Helper: pick random item from array ──────────────────────────────────
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // ── Match user input against knowledge base ───────────────────────────────
  function getResponse(input) {
    const lower = input.toLowerCase().trim();

    // Iterate over KB keys in priority order
    const order = [
      'greetings', 'bye', 'thanks',
      'earlyChildhood', 'primary', 'jhs', 'shs', 'stem', 'arts',
      'admissions', 'programmes', 'fees', 'documents', 'tour',
      'contact', 'location', 'hours', 'about'
    ];

    for (const key of order) {
      const entry = KB[key];
      const matched = entry.patterns.some(p => lower.includes(p));
      if (matched) {
        // Multi-response entries
        if (entry.responses) return pick(entry.responses);
        return entry.response;
      }
    }

    // Fallback
    return `I'm not sure about that, but I'd love to help! 😊<br><br>
You can reach our team directly:<br>
📞 <a href="tel:+233530600127" class="chat-link">+233 53 060 0127</a><br>
💬 <a href="https://wa.me/233530600127" target="_blank" class="chat-link">WhatsApp us</a><br>
✉️ <a href="mailto:asirifin146@gmail.com" class="chat-link">asirifin146@gmail.com</a><br><br>
Or try one of the quick reply buttons below! 👇`;
  }

  // ── DOM References ────────────────────────────────────────────────────────
  let chatWindow, messagesContainer, inputField, sendBtn, toggleBtn, badge;
  let isOpen = false;
  let hasGreeted = false;
  let messageCount = 0;

  // ── Create & inject the chatbot HTML ─────────────────────────────────────
  function buildHTML() {
    const wrapper = document.createElement('div');
    wrapper.id = 'bp-chatbot';
    wrapper.setAttribute('role', 'complementary');
    wrapper.setAttribute('aria-label', 'BrightPath Academy virtual assistant');
    wrapper.innerHTML = `
      <!-- Toggle Button -->
      <button id="bp-chat-toggle" aria-label="Open chat assistant" title="Chat with Bright">
        <span class="bp-chat-icon bp-icon-open" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </span>
        <span class="bp-chat-icon bp-icon-close" aria-hidden="true" style="display:none;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </span>
        <span id="bp-chat-badge" aria-label="New messages">1</span>
      </button>

      <!-- Chat Window -->
      <div id="bp-chat-window" role="dialog" aria-modal="false" aria-label="Chat with Bright" style="display:none;">

        <!-- Header -->
        <div class="bp-chat-header">
          <div class="bp-chat-header-info">
            <div class="bp-chat-avatar" aria-hidden="true">
              <svg viewBox="0 0 36 36" fill="none">
                <circle cx="18" cy="18" r="18" fill="#c9a84c"/>
                <text x="18" y="24" text-anchor="middle" font-size="16" font-weight="bold" fill="#0b1f3a" font-family="serif">B</text>
              </svg>
            </div>
            <div>
              <div class="bp-chat-name">Bright</div>
              <div class="bp-chat-status"><span class="bp-dot" aria-hidden="true"></span>Online now</div>
            </div>
          </div>
          <button class="bp-chat-close-btn" id="bp-chat-close" aria-label="Close chat">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <!-- Messages -->
        <div id="bp-messages" role="log" aria-live="polite" aria-label="Chat messages"></div>

        <!-- Quick Replies -->
        <div id="bp-quick-replies" aria-label="Quick reply suggestions"></div>

        <!-- Input Area -->
        <div class="bp-chat-input-area">
          <input
            id="bp-chat-input"
            type="text"
            placeholder="Type your question…"
            aria-label="Type your message"
            autocomplete="off"
            maxlength="300"
          />
          <button id="bp-chat-send" aria-label="Send message">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          </button>
        </div>

      </div>
    `;
    document.body.appendChild(wrapper);
  }

  // ── Append a message bubble ───────────────────────────────────────────────
  function addMessage(html, sender /* 'bot' | 'user' */) {
    messageCount++;
    const msg = document.createElement('div');
    msg.className = `bp-msg bp-msg-${sender}`;
    msg.setAttribute('aria-label', sender === 'bot' ? 'Bright says' : 'You said');

    if (sender === 'bot') {
      msg.innerHTML = `
        <div class="bp-msg-avatar" aria-hidden="true">
          <svg viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="18" r="18" fill="#c9a84c"/>
            <text x="18" y="24" text-anchor="middle" font-size="16" font-weight="bold" fill="#0b1f3a" font-family="serif">B</text>
          </svg>
        </div>
        <div class="bp-msg-bubble">${html}</div>`;
    } else {
      msg.innerHTML = `<div class="bp-msg-bubble">${html}</div>`;
    }

    messagesContainer.appendChild(msg);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  // ── Show typing indicator then reply ─────────────────────────────────────
  function botReply(html, delay) {
    // Typing bubble
    const typing = document.createElement('div');
    typing.className = 'bp-msg bp-msg-bot bp-typing-row';
    typing.setAttribute('aria-hidden', 'true');
    typing.innerHTML = `
      <div class="bp-msg-avatar">
        <svg viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="18" fill="#c9a84c"/>
          <text x="18" y="24" text-anchor="middle" font-size="16" font-weight="bold" fill="#0b1f3a" font-family="serif">B</text>
        </svg>
      </div>
      <div class="bp-msg-bubble bp-typing">
        <span></span><span></span><span></span>
      </div>`;
    messagesContainer.appendChild(typing);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    setTimeout(() => {
      typing.remove();
      addMessage(html, 'bot');
      renderQuickReplies();
    }, delay || 900);
  }

  // ── Render quick reply chips ───────────────────────────────────────────────
  function renderQuickReplies() {
    const container = document.getElementById('bp-quick-replies');
    if (!container) return;
    container.innerHTML = '';
    QUICK_REPLIES.forEach(qr => {
      const btn = document.createElement('button');
      btn.className = 'bp-qr-btn';
      btn.textContent = qr.label;
      btn.setAttribute('aria-label', qr.text);
      btn.addEventListener('click', () => {
        addMessage(qr.text, 'user');
        container.innerHTML = '';
        botReply(getResponse(qr.text));
      });
      container.appendChild(btn);
    });
  }

  // ── Handle user send ──────────────────────────────────────────────────────
  function handleSend() {
    const text = inputField.value.trim();
    if (!text) return;
    inputField.value = '';
    document.getElementById('bp-quick-replies').innerHTML = '';
    addMessage(text, 'user');
    botReply(getResponse(text));
  }

  // ── Toggle open / close ───────────────────────────────────────────────────
  function toggleChat() {
    isOpen = !isOpen;

    chatWindow.style.display = isOpen ? 'flex' : 'none';
    chatWindow.setAttribute('aria-hidden', String(!isOpen));

    // Swap icons
    toggleBtn.querySelector('.bp-icon-open').style.display = isOpen ? 'none' : 'block';
    toggleBtn.querySelector('.bp-icon-close').style.display = isOpen ? 'block' : 'none';
    toggleBtn.setAttribute('aria-label', isOpen ? 'Close chat assistant' : 'Open chat assistant');

    // Hide badge when opened
    if (isOpen) {
      badge.style.display = 'none';
      // Greet on first open
      if (!hasGreeted) {
        hasGreeted = true;
        setTimeout(() => {
          addMessage(pick(KB.greetings.responses), 'bot');
          renderQuickReplies();
        }, 400);
      }
      inputField.focus();
    }
  }

  // ── Initialise ────────────────────────────────────────────────────────────
  function init() {
    buildHTML();

    chatWindow       = document.getElementById('bp-chat-window');
    messagesContainer = document.getElementById('bp-messages');
    inputField       = document.getElementById('bp-chat-input');
    sendBtn          = document.getElementById('bp-chat-send');
    toggleBtn        = document.getElementById('bp-chat-toggle');
    badge            = document.getElementById('bp-chat-badge');

    // Events
    toggleBtn.addEventListener('click', toggleChat);
    document.getElementById('bp-chat-close').addEventListener('click', toggleChat);
    sendBtn.addEventListener('click', handleSend);
    inputField.addEventListener('keydown', e => {
      if (e.key === 'Enter') handleSend();
    });

    // Close on outside click
    document.addEventListener('click', e => {
      if (isOpen && !e.target.closest('#bp-chatbot')) toggleChat();
    });

    // Show badge after 3 s
    setTimeout(() => {
      if (!isOpen) badge.style.display = 'flex';
    }, 3000);
  }

  // Boot after DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
