# Biswajit Pattanaik | Portfolio

Personal portfolio website of **Biswajit Pattanaik**, a final-year B.Tech Electronics & Communication Engineering (ECE) student and aspiring software / AI engineer who builds across **hardware and software**.

**Live site:** https://biswajitportfolio.vercel.app

---

## Highlights

- Responsive, dark-themed portfolio: Home, About, Projects and Contact sections
- Animated loader and smooth scroll animations
- **AI chatbot** that answers questions about Biswajit's skills, projects, education, internship and contact details
- Chatbot works even offline: a built-in knowledge base answers when the AI backend is unreachable
- Downloadable CV and links to GitHub and LinkedIn
- Deployed on Vercel with a serverless API (the API key never reaches the browser)

---

## AI Chatbot

The chat widget is a single drop-in file with no dependencies.

| Part | File | What it does |
|------|------|--------------|
| Frontend widget | `chatbot.js` | Chat UI, animated logo, follow-up suggestion chips, offline answers |
| Backend | `api/chat.js` | Vercel serverless function that calls the Groq API (Llama models) |

**How it works**

1. The visitor sends a message and the widget calls `POST /api/chat`.
2. `api/chat.js` adds Biswajit's profile as grounding and asks the Groq model for a reply.
3. If the API is down, rate-limited or not configured, `chatbot.js` falls back to its built-in knowledge base, so the chat never breaks.

**Safety and quality**

- Answers use only the profile in `api/chat.js`; it must not invent projects, awards or numbers
- Concept projects are never described as finished, and medical projects are always marked experimental
- Rate limiting (12 messages per minute per IP) and optional origin lock via `ALLOWED_ORIGIN`
- Answers are formatted as short, scannable lists

---

## Featured Projects

| Project | Area | Highlights |
|---------|------|------------|
| **AI/ML Powered Vehicle Black Box** | IoT + AI | IEEE Tech Spark 2.0 winner. Raspberry Pi + ESP32, GPS/GSM, TensorFlow Lite, Firebase |
| **RYDEX** | Full-stack | Ride-hailing platform with OTP/Google login, booking, maps, payments |
| **ResumeGenie AI** | Generative AI | ATS-style scoring, cover letters, career coaching (Groq + Llama 3.3 70B) |
| **Rail Track Fault Detection AI** | Computer vision | EfficientNet, Grad-CAM, severity levels, Streamlit demo |
| **Vingo** | Full-stack | Real-time food delivery with Socket.IO and Razorpay |
| **CartSphere / MultiCart** | Full-stack | Multi-vendor e-commerce with vendor approval and dashboards |
| **Dental Appointment AI** | AI agents | Multi-agent LangGraph workflow |
| **AgriVision AI**, **Pneumonia.AI**, **DiaVision AI** | AI/ML | Experimental, not clinically validated where medical |

> Concept-stage hardware work (KiCad buck converter, Axion robot controller, ESP32 CSI) is described as concept / design stage only.

---

## Tech Stack

**Website:** HTML, CSS, JavaScript
**Chatbot backend:** Node.js serverless function on Vercel, Groq API (Llama 3.3 70B with Llama 3.1 8B fallback)
**Biswajit's skills:** C++, Python, JavaScript/TypeScript, React, Next.js, Node.js, MongoDB, TensorFlow, LangChain/LangGraph, ESP32/STM32, KiCad, AWS and Docker basics

---

## Project Structure

```
Biswajit-Pattanaik-Portfolio/
├── api/
│   └── chat.js            # Serverless chatbot backend (Groq)
├── assets/                # Images and media
├── index.html             # Main page
├── app.js                 # Site interactions
├── animate.js             # Scroll and UI animations
├── preloader.js           # Loading screen
├── chatbot.js             # AI chat widget + offline knowledge base
├── enhance.css            # Extra styling
├── responsive.css         # Mobile and tablet layouts
└── cv.pdf                 # Downloadable CV
```

---

## Run Locally

```bash
# 1. Clone
git clone https://github.com/Biswajitpa/Biswajit-Pattanaik-Portfolio.git
cd Biswajit-Pattanaik-Portfolio

# 2. Install the Vercel CLI (needed to run the /api route locally)
npm i -g vercel

# 3. Add your key for local use
echo "GROQ_API_KEY=your_key_here" > .env

# 4. Start
vercel dev
```

You can also open `index.html` directly. The site works, and the chatbot uses its offline answers because `/api/chat` is not running.

---

## Deploy to Vercel

1. Import the repository in Vercel.
2. Go to **Project > Settings > Environment Variables** and add:

| Variable | Required | Example |
|----------|----------|---------|
| `GROQ_API_KEY` | Yes | `gsk_...` |
| `GROQ_MODEL` | No | `llama-3.3-70b-versatile` |
| `GROQ_FALLBACK_MODEL` | No | `llama-3.1-8b-instant` |
| `ALLOWED_ORIGIN` | No | `https://biswajitportfolio.vercel.app` |

3. Redeploy. Open `/api/chat` in the browser as a health check; it should show `"keyConfigured": true`.

> Never commit your API key. Keep it in Vercel environment variables or a local `.env` file.

---

## Customize the Chatbot

Add the script before `</body>` in `index.html`:

```html
<script>
  window.BW_CHAT = {
    chips: ['Who is Biswajit?', 'Skills & tech stack', 'Show me his projects'],
    avatar: 'assets/me.jpg'   // optional: use your photo instead of the logo
  };
</script>
<script src="chatbot.js" defer></script>
```

- **Change what the AI knows:** edit the `PROFILE` array in `api/chat.js`
- **Change offline answers:** edit the `KB` array in `chatbot.js`
- **Change the look:** colours are CSS variables at the top of the widget styles (`--a`, `--b`)

---

## Contact

- **Email:** pattanaikbiswajit07@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/biswajit-pattanaik-3586b82b3
- **GitHub:** https://github.com/Biswajitpa
- **Portfolio:** https://biswajitportfolio.vercel.app

Open to internships and entry-level opportunities in software development, AI/GenAI and embedded/IoT.

---

## License

All content, projects and the CV belong to Biswajit Pattanaik. You are welcome to take inspiration from the structure, but please do not copy the personal content.
