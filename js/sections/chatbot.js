document.addEventListener("DOMContentLoaded", () => {
  // Inject Chatbot HTML
  const chatbotHTML = `
    <div class="chat-widget" id="chatWidget">
      <button class="chat-button" id="chatButton" aria-label="Toggle Chat">
        <svg xmlns="http://www.w3.org/2000/svg" class="message-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
        <svg xmlns="http://www.w3.org/2000/svg" class="close-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div class="chat-window" id="chatWindow">
        <div class="chat-header">
          <div class="bot-avatar">🤖</div>
          <div class="chat-info">
            <h3>RAS Chatbot</h3>
            <span><span class="status-dot"></span>Online</span>
          </div>
        </div>

        <div class="chat-body" id="chatBody">
          <div class="message bot">
            Hello! I'm RAS, Reshma's virtual assistant. Ask me about her projects, skills, or experience!
          </div>
        </div>

        <div class="chat-footer">
          <input type="text" id="chatInput" class="chat-input" placeholder="Type a message..." autocomplete="off">
          <button id="sendBtn" class="send-btn" aria-label="Send Message">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", chatbotHTML);

  // Logic
  const chatButton = document.getElementById("chatButton");
  const chatWidget = document.getElementById("chatWidget");
  const chatInput = document.getElementById("chatInput");
  const sendBtn = document.getElementById("sendBtn");
  const chatBody = document.getElementById("chatBody");

  // Toggle Chat
  chatButton.addEventListener("click", () => {
    chatWidget.classList.toggle("open");
    if (chatWidget.classList.contains("open")) {
      setTimeout(() => chatInput.focus(), 300);
    }
  });

  // Message Handling
  function addUserMessage(text) {
    const div = document.createElement("div");
    div.className = "message user";
    div.textContent = text;
    chatBody.appendChild(div);
    scrollToBottom();
  }

  function addBotMessage(text) {
    const div = document.createElement("div");
    div.className = "message bot";
    div.innerHTML = text; // Allow links
    chatBody.appendChild(div);
    scrollToBottom();
  }

  function scrollToBottom() {
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function handleResponse(input) {
    const lowerInput = input.toLowerCase().trim();

    // Knowledge Base
    // 👩 About Reshma
    if (
      lowerInput.includes("who is reshma") ||
      lowerInput.includes("who is reshma r s")
    ) {
      return `Reshma R S is a <b>Software & Web Developer</b> and 
<br><b>Founder of DrommeLand Holidays</b>.`;
    }

    // 🛠 Technical Skills
    if (
      lowerInput.includes("technical skills") ||
      lowerInput.includes("what are reshma’s technical skills")
    ) {
      return `Her technical skills include:
<br>• <b>Frontend:</b> HTML, CSS, JavaScript, React
<br>• <b>Backend:</b> Laravel, PHP
<br>• <b>Database:</b> MySQL
<br>• <b>Desktop:</b> Electron`;
    }

    // 💻 Programming Languages
    if (
      lowerInput.includes("programming languages") ||
      lowerInput.includes("which programming languages")
    ) {
      return `She works with:
<br>• React JS
<br>• PHP
<br>• Python
<br>• SQL
<br>• JavaScript`;
    }

    // 🚀 Projects
    if (
      lowerInput.includes("what projects has reshma worked on") ||
      lowerInput.includes("show me her recent projects")
    ) {
      return `Recent Live Projects include:
<br>• <b>Electron Desktop App</b>
<br>• <b>DrommeLand Holidays</b>
<br>• <b>Portfolio Website</b>
<br>• <b>Server24 Website</b>
<br>• <b>LMCS Management System</b>
`;
    }

    if (lowerInput.includes("best project")) {
      return `Best projects is:
<br><b>Electron Desktop App</b> – A dynamic Electron-based PAYMENT RECEIPT GENERATOR platform.
<b>DrommeLand Holidays</b> – My own travel company providing complete travel solutions.
<b>Portfolio Website</b> – A dynamic React-based portfolio website. 
<b>Server24 Website</b> – A static-HTML/CSS/JS-based website.

`;
    }

    if (lowerInput.includes("what is drommeland holidays")) {
      return `<b>DrommeLand Holidays</b> is her own travel company providing complete travel solutions.`;
    }

    if (lowerInput.includes("live projects")) {
      return `Yes ✅ Several projects are <b>live and deployed</b> on her portfolio.`;
    }

    // 💻 Development Services
    if (
      lowerInput.includes("business websites") ||
      lowerInput.includes("desktop applications")
    ) {
      return `Yes ✅ She builds:
<br>• <b>Responsive Business Websites</b>
<br>• <b>Electron Desktop Applications</b>`;
    }

    // 🎓 Education
    if (
      lowerInput.includes("educational background") ||
      lowerInput.includes("what is her education") ||
      lowerInput.includes("education")
    ) {
      return `Education:
<br>• Currently pursuing <b>MCA</b>
<br>• <b>Bachelor’s in Computer Science</b>
<br>• Diploma in <b> IATA Travel And Tourism Consultant</b>
<br>• Diploma in <b>IATA Basic Air Fares & Ticketing</b> `;
    }

    if (lowerInput.includes("certifications")) {
      return `Certifications include:
<br>• React JS - All Pro Tech Labs 
<br>• Flutter- CyberEchelon Academy 
<br>• Python - Donbosco
<br>• AI- Dubai Future Foundation 
<br>• Digital Marketing -Google`;
    }

    if (lowerInput.includes("currently learning")) {
      return `She is currently improving:
<br>• Advanced JavaScript
<br>• Full-Stack Development
<br>• Modern Web Architecture`;
    }

    // 🏆 Experience
    if (
      lowerInput.includes("work experience") ||
      lowerInput.includes("roles has she worked") ||
      lowerInput.includes("industry experience")
    ) {
      return `Experience includes:
<br>• <b>Front-End Developer</b>
<br>• <b>Junior Web Developer (Intern)</b>
<br>• <b>Freelancer</b>
<br>• <b>Founder- DrommeLand Holidays</b>
<br>• <b>Administrative Assistant - Hospitality Operations </b>
`;
    }

    // 📩 Contact & Collaboration
    if (lowerInput.includes("contact reshma")) {
      return `You can contact her through:
<br> <b>Connect Section</b>
<br>• LinkedIn
<br>• GitHub`;
    }

    if (lowerInput.includes("freelance work")) {
      return `Yes ✅ She is available for <b>freelance projects</b>.`;
    }

    if (lowerInput.includes("collaborate")) {
      return `You can collaborate by sharing your project idea via the contact section.`;
    }

    // 🌟 Personality & Strength
    if (lowerInput.includes("what makes reshma different")) {
      return `She combines:
<br>• Technical Expertise
<br>• Business Experience
<br>• Creative Thinking`;
    }

    if (lowerInput.includes("strengths")) {
      return `Her strengths:
<br>• Problem Solving
<br>• UI/UX Focus
<br>• Full-Stack Development`;
    }

    if (lowerInput.includes("why should i hire reshma")) {
      return `You should hire her for:
<br>• Scalable Solutions
<br>• Clean UI
<br>• Business-Oriented Development`;
    }

    if (lowerInput.includes("problem can she solve")) {
      return `She helps businesses:
<br>• Build Digital Platforms
<br>• Automate Processes
<br>• Improve User Experience`;
    }

    if (
      lowerInput.includes("hello") ||
      lowerInput.includes("hi") ||
      lowerInput.includes("hey")
    ) {
      return "Hi there! How can I help you today?";
    }

    if (
      lowerInput.includes("who are you") ||
      lowerInput.includes("what is this")
    ) {
      return "I am RAS, an AI-powered assistant for Reshma R S's portfolio. I can tell you about her work and skills.";
    }
    if (
      lowerInput.includes("Who is Reshma R S?  ") ||
      lowerInput.includes("What does she do?") ||
      lowerInput.includes("reshma")
    ) {
      return "Reshma R S is a Software & Web Developer and Founder of DrommeLand Holidays.She specializes in React, Laravel, Python and modern web technologies.";
    }
    if (
      lowerInput.includes("reshma") ||
      lowerInput.includes("owner") ||
      lowerInput.includes("about")
    ) {
      return "Reshma R S is a passionate Software & Web Developer and the Founder of DrommeLand Holidays. She specializes in React, Laravel, and modern web technologies.";
    }

    if (lowerInput.includes("project") || lowerInput.includes("work")) {
      return `Reshma has worked on several impressive projects including:
<br>• <b>LMCS Payment Receipt Generator</b> (Electron App)
<br>• <b>DrommeLand Holidays</b> (Travel Agency Site)
<br>• <b>Server24Kollam</b> (Business Website)
<br>You can see more in the <a href='#projects'>Projects</a> section.`;
    }

    if (
      lowerInput.includes("skill") ||
      lowerInput.includes("tech") ||
      lowerInput.includes("What are Reshma’s technical skills?")
    ) {
      return `Her technical skills include:
<br>• <b>Web:</b> HTML, CSS, JavaScript, React, Laravel,Python
<br>• <b>Desktop:</b> Electron
<br>• <b>Tools:</b> Git, Figma, AWS`;
    }
    if (
      lowerInput.includes("What is her work experience?") ||
      lowerInput.includes("What roles has she worked in?") ||
      lowerInput.includes("Does she have industry experience?")
    ) {
      return `Her technical skills include:
<br>• <b>Web:</b> HTML, CSS, JavaScript, React, Laravel
<br>• <b>Desktop:</b> Electron
<br>• <b>Tools:</b> Git, Figma, AWS`;
    }

    if (
      lowerInput.includes("contact") ||
      lowerInput.includes("email") ||
      lowerInput.includes("hire")
    ) {
      return `You can contact Reshma at <b>reshma.devexpert@gmail.com</b> or connect via <a href='https://www.linkedin.com/in/reshma-r-singh' target='_blank'>LinkedIn</a>.`;
    }

    if (lowerInput.includes("experience") || lowerInput.includes("resume")) {
      return "She has experience as a Freelance Web Developer, Front-End Developer at Pettabit Technologies, and Founder of DrommeLand Holidays.";
    }

    // Default
    return `I'm not sure about that, but feel free to explore the <a href='#me'>portfolio</a> to learn more!`;
  }

  function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    addUserMessage(text);
    chatInput.value = "";

    // Simulate typing delay
    setTimeout(() => {
      const response = handleResponse(text);
      addBotMessage(response);
    }, 600);
  }

  // Events
  sendBtn.addEventListener("click", sendMessage);
  chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });
});
