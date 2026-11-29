/*!
 * Portfolio AI chatbot widget (drop-in, no dependencies)
 * Add before </body>:   <script src="chatbot.js" defer></script>
 * Optional config (put BEFORE the script tag):
 *   <script>window.BW_CHAT = { api: '/api/chat', chips: ['Skills','Projects'] };</script>
 */
(function () {
  'use strict';
  if (window.__bwChat) return;
  window.__bwChat = true;

  var CFG = {
    api: '/api/chat',
    title: 'Ask Biswajit\u2019s AI',
    sub: 'AI assistant \u00b7 usually replies in seconds',
    greeting: 'Hi, I\u2019m Biswajit\u2019s AI assistant. Ask me about his skills, projects, internship, or how to get in touch.',
    placeholder: 'Type your question\u2026',
    chips: ['Who is Biswajit?', 'Skills & tech stack', 'Show me his projects', 'Which role fits him?', 'How can I contact him?'],
    cv: 'cv.pdf',
    github: 'https://github.com/Biswajitpa',
    phone: '8658846620',
    avatar: '',      // Biswajit's photo for the header / chat button, e.g. 'assets/me.jpg' (empty = built-in human logo)
    botAvatar: '',   // optional image for the AI bot's chat profile (empty = built-in robot icon)
    userAvatar: ''   // optional image for the visitor's chat profile (empty = built-in person icon)
  };
  var user = window.BW_CHAT || {};
  for (var k in user) if (Object.prototype.hasOwnProperty.call(user, k)) CFG[k] = user[k];

  /* ---------- smart offline answers (used whenever /api/chat is unreachable) ---------- */
  var G = CFG.github;
  var EMAIL = 'pattanaikbiswajit07@gmail.com';
  var LI = 'https://www.linkedin.com/in/biswajit-pattanaik-3586b82b3';
  var KB = [
    { id: 'greet', k: ['hi', 'hii', 'hey', 'heyy', 'hello', 'hlo', 'hola', 'namaste', 'yo', 'good morning', 'good evening'],
      a: 'Hello! \ud83d\udc4b I can tell you about Biswajit\u2019s **projects, skills, education, internship, goals** or how to **contact** him. What would you like to know?' },
    { id: 'how', k: ['how are you', 'how r u', 'whats up', 'sup'], a: 'I\u2019m doing great, thanks for asking! \ud83d\ude0a Ask me anything about Biswajit\u2019s work.' },
    { id: 'thanks', k: ['thanks', 'thank you', 'thx', 'tysm', 'great', 'awesome', 'nice', 'cool', 'ok thanks'], a: 'You\u2019re welcome! Anything else you\u2019d like to know about Biswajit?' },
    { id: 'bye', k: ['bye', 'goodbye', 'see you', 'cya'], a: 'Bye! Thanks for visiting Biswajit\u2019s portfolio. \ud83d\udc4b' },
    { id: 'bot', k: ['who are you', 'who r u', 'who are u', 'are you ai', 'are you a bot', 'are you human', 'chatgpt', 'claude', 'your name', 'bot'],
      a: 'I\u2019m the AI assistant on Biswajit\u2019s portfolio. I answer questions about his projects, skills and background.' },
    { id: 'help', k: ['help', 'what can you do', 'options', 'menu', 'topics', 'what can i ask'],
      a: 'You can ask me about:\n- **Projects** (Vehicle Black Box, RYDEX, ResumeGenie, Rail Track AI, Vingo, MultiCart\u2026)\n- **Skills** & tech stack\n- **Education** & CGPA\n- **Internship** at East Coast Railway\n- **Courses** & achievements\n- **Career goals** & best-fit roles\n- **Contact**, CV & GitHub' },
    { id: 'about', k: ['background', 'bio', 'biography', 'story', 'journey', 'about him', 'about biswajit', 'tell me about him', 'know about him', 'who is biswajit', 'who is he', 'about', 'introduce', 'intro', 'himself', 'summary', 'profile', 'biswajit', 'overview', 'describe'],
      a: 'Biswajit Pattanaik is a final-year **ECE student** and aspiring **software / AI engineer**. What sets him apart is that he builds across **hardware and software**: full-stack apps, Generative AI tools, computer vision and IoT systems.',
      m: 'He is at **CUTM, Bhubaneswar** (CGPA about 8.23), interned at **East Coast Railway** (June\u2013July 2026) and won **IEEE Tech Spark 2.0** with an AI Vehicle Black Box. He is open to internships and entry-level roles. Ask about his projects or skills.' },
    { id: 'name', k: ['his name', 'full name', 'what is his name', 'whats his name', 'name of biswajit', 'called', 'pattanaik', 'pattanayak'], a: 'His name is **Biswajit Pattanaik**.' },
    { id: 'edu', k: ['college name', 'university name', 'which college', 'what college', 'which university', 'name of college', 'name of university', 'institute', 'education', 'educational', 'degree', 'college', 'university', 'cgpa', 'btech', 'b.tech', 'study', 'studying', 'graduation', 'graduate', 'cutm', 'centurion', 'academic', 'academics', 'qualification', 'year', 'student', 'branch', 'ece', 'electronics', 'school', 'class 10', 'class 12'],
      a: 'Biswajit\u2019s education:\n- **B.Tech in Electronics and Communication Engineering (ECE)**, 4th year, **Centurion University (CUTM), Bhubaneswar**. Expected graduation **2027**, CGPA about **8.23**\n- **Class 12:** Royal College of Science and Technology, Bhubaneswar (CHSE Odisha)\n- **Class 10:** Saraswati Sishu Vidya Mandir, Jatani (Odisha Board)',
      m: 'His ECE base is why he mixes software and AI with embedded hardware, like the Vehicle Black Box that won IEEE Tech Spark 2.0. Want to see his projects?' },
    { id: 'skills', k: ['skills', 'skill', 'tech', 'technology', 'technologies', 'stack', 'languages', 'language', 'tools', 'expertise', 'good at', 'programming', 'know', 'proficient', 'strengths', 'python', 'cpp', 'c++'],
      a: '**Languages:** C++, Python, JavaScript, TypeScript, Java, C, SQL\n**Web:** React, Next.js, Node.js, Express, Flask, Tailwind, REST APIs, Socket.IO\n**Database:** MongoDB, SQL\n**AI/ML:** TensorFlow, Keras, TFLite, OpenCV, CNNs, Grad-CAM\n**GenAI:** Groq/Llama, Gemini, LangChain, LangGraph, RAG, agents\n**Cloud/DevOps:** AWS, Docker, CI/CD, Terraform (learning)\n**Embedded:** ESP32, STM32, Raspberry Pi, KiCad',
      m: 'He has used or explored these at different levels, not all at expert level. **Strongest hands-on areas:** full-stack projects, computer vision and IoT prototypes. **Auth:** JWT, Google OAuth, OTP. Ask about one area for more.' },
    { id: 'web', k: ['web', 'frontend', 'front-end', 'backend', 'back-end', 'fullstack', 'full-stack', 'react', 'next', 'nextjs', 'node', 'express', 'flask', 'javascript', 'typescript', 'tailwind', 'html', 'css', 'website'],
      a: 'Web stack: **React, Next.js, Node.js, Express.js, Flask, TypeScript, Tailwind CSS, Vite**, REST APIs and **Socket.IO** for real-time features. Projects built with it: **RYDEX, Vingo, CartSphere/MultiCart** and **Virtual Courses (MERN)**.' },
    { id: 'ai', k: ['ai', 'ml', 'machine', 'learning', 'artificial', 'genai', 'llm', 'rag', 'langchain', 'tensorflow', 'keras', 'cnn', 'deep', 'neural', 'vision', 'computer vision', 'model', 'groq', 'gemini', 'prompt', 'classification', 'gradcam', 'grad-cam', 'embedding', 'embeddings', 'vector', 'agent', 'agents'],
      a: 'AI/ML: **TensorFlow, Keras, Scikit-learn, CNNs, transfer learning, OpenCV, TensorFlow Lite, Grad-CAM**. Generative AI: **Groq/Llama, Gemini, prompt engineering, LangChain, LangGraph, RAG, AI agents**. Projects: **Vehicle Black Box, ResumeGenie AI, Rail Track Fault Detection, Dental Appointment AI, AgriVision AI, Pneumonia.AI**.' },
    { id: 'iot', k: ['iot', 'embedded', 'esp32', 'arduino', 'stm32', 'raspberry', 'sensor', 'sensors', 'hardware', 'robotics', 'robot', 'mqtt', 'microcontroller', 'microcontrollers', 'pcb', 'kicad', 'electronics', 'buck', 'axion'],
      a: 'IoT, embedded & electronics: **ESP32, ESP32-S3, STM32, Raspberry Pi, Arduino**, sensors (DHT11, PIR, MQ2, LDR), UART/I2C/SPI, **MQTT**, and **KiCad PCB design**. Projects: **Vehicle Black Box** (built prototype), **Smart Room Automation**, plus concept-stage **ESP32 CSI presence detection**, **buck converter PCB (12V\u21925V)** and **Axion six-axis robot controller**.' },
    { id: 'dsa', k: ['dsa', 'algorithm', 'algorithms', 'leetcode', 'coding', 'data structures', 'competitive', 'problem solving', 'dsu', 'graph'],
      a: 'He is strengthening **DSA in C++**: arrays, strings, searching/sorting, stacks, queues, linked lists, recursion, trees, graphs (DFS/BFS, DSU), dynamic programming, knapsack and Kadane\u2019s algorithm, with time and space complexity analysis. He practises on LeetCode.' },
    { id: 'java', k: ['java', 'spring', 'springboot', 'oop'],
      a: '**Java:** he is interested in OOP and backend development and is learning **Spring Boot** and the Java ecosystem.' },
    { id: 'sql', k: ['sql', 'query', 'queries', 'acid', 'commit', 'rollback', 'rdbms', 'joins'],
      a: '**SQL:** he is strengthening fundamentals to intermediate level (queries, joins, transactions, ACID, commit/rollback) alongside **MongoDB**, which he has used in his full-stack projects.' },
    { id: 'auth', k: ['auth', 'authentication', 'login', 'jwt', 'oauth', 'google login', 'otp', 'security', 'cookie', 'cookies'],
      a: 'Authentication: **JWT sessions, Google OAuth, OTP verification** and **role-based access control**. Used in projects like **RYDEX, Virtual Courses, MultiCart** and **Vingo**.' },
    { id: 'csi', k: ['csi', 'wifi', 'wi-fi', 'presence', 'channel state', 'human detection', 'motion detection'],
      a: '**ESP32 Wi-Fi CSI Human Presence Detection** explores detecting people indoors from Wi-Fi signal measurements on a low-cost ESP32. It is a concept / work in progress; it still needs data collection, calibration and comparison with PIR sensors.' },
    { id: 'db', k: ['database', 'databases', 'mongodb', 'mongo', 'db'],
      a: 'Database: **MongoDB** (schemas, CRUD, data modelling) and **SQL** fundamentals, plus concepts like caching, replication and data consistency. He uses Cloudinary for media storage in some projects.' },
    { id: 'sd', k: ['system design', 'architecture', 'scalability', 'load balancing', 'caching', 'microservices', 'distributed', 'queue', 'queues', 'rate limiting', 'rate limit', 'message queue', 'replication', 'hld', 'lld', 'cap theorem', 'kafka', 'redis'],
      a: 'System design topics he studies: **client-server architecture, API design, caching, database replication, load balancing, rate limiting, message queues, CAP theorem, HLD/LLD and distributed systems fundamentals**.' },
    { id: 'net', k: ['networking', 'network', 'cisco', 'packet tracer', 'dns', 'routing', 'nat'],
      a: 'Networking: **Cisco Packet Tracer, IP addressing, routing, DNS, NAT**. Project: **AI-Assisted Campus Network Monitoring**. His railway internship also covered data communication and RailNet.' },
    { id: 'devops', k: ['devops', 'aws', 'terraform', 'docker', 'ci/cd', 'cicd', 'route 53', 'cloudfront', 'ecs', 'dynamodb', 'nat gateway', 'cloud', 'kubernetes'],
      a: '**Cloud & DevOps (actively learning):** AWS architecture (Route 53, CloudFront, Internet/NAT Gateway, ECS, DynamoDB), **Docker, CI/CD, Terraform**. Projects are deployed on **Vercel, Render and Streamlit**. Hands-on level is project/learning level; Kubernetes and microservices are conceptual.' },
    { id: 'projects', k: ['projects', 'project', 'built', 'build', 'made', 'work', 'works', 'portfolio', 'apps', 'developed', 'created', 'applications'],
      a: 'Main projects:\n- **AI Vehicle Black Box** (IoT + AI, IEEE Tech Spark 2.0 winner)\n- **RYDEX** (ride-hailing platform)\n- **ResumeGenie AI** (GenAI career tool)\n- **Rail Track Fault Detection AI** (computer vision)\n- **Vingo** (food delivery)\n- **CartSphere / MultiCart** (multi-vendor e-commerce)\n- **Dental Appointment AI** (multi-agent LangGraph)\n- **AgriVision AI** and **Pneumonia.AI**\n- Also: Virtual Courses, DiaVision AI, Smart Room Automation, PCB and IoT concepts\nAsk about any one for details.',
      m: 'Tell me a project name, for example: **Black Box**, **RYDEX**, **ResumeGenie**, **Rail Track**, **Vingo**, **MultiCart**, **Dental**, **AgriVision**, **Pneumonia.AI**, **Virtual Courses**, **DiaVision**, **Smart Room**, **Axion** or **Network Monitoring**.' },
    { id: 'blackbox', k: ['black box', 'blackbox', 'vehicle', 'accident', 'drowsiness', 'drowsy', 'alcohol', 'tech spark', 'techspark', 'gps', 'gsm', 'raspberry pi'],
      a: '**AI/ML Powered Vehicle Black Box** won **IEEE Tech Spark 2.0**. A **Raspberry Pi** master controller works with two **ESP32** slaves, sensors, **GPS**, **GSM** alerts and a camera. **TensorFlow Lite + OpenCV** run the AI, and **Firebase** handles the cloud side.',
      m: 'It covers accident detection and driver monitoring. The model was trained on about **10,000 images** (drowsiness, road safety, alcohol-related detection). It is a prototype, and his best example of mixing **hardware, IoT, AI and cloud**.' },
    { id: 'rydex', k: ['rydex', 'ride', 'rides', 'ride-hailing', 'ride hailing', 'taxi', 'cab', 'uber', 'ola', 'mobility', 'driver', 'passenger'],
      a: '**RYDEX** is a ride-hailing platform connecting passengers and drivers: OTP and Google login, JWT sessions, ride booking, fare estimation, map and GPS integration, driver allocation, OTP ride verification, payments and driver earnings analytics. Stack: **Next.js, React, Node.js**.',
      m: 'It uses graph-based routing and shortest-path concepts for driver proximity. Planned (not built yet): demand prediction, surge pricing, fraud detection, microservices, Kafka and Kubernetes.' },
    { id: 'rg', k: ['resumegenie', 'resume genie', 'resume analyzer', 'ats', 'cover letter', 'career assistant', 'career coach'],
      a: '**ResumeGenie AI** analyses resumes, gives an ATS-style match score against a job description, suggests improvements, writes tailored cover letters and offers career coaching. Built with **Python, Streamlit, Groq (Llama 3.3 70B) and LangChain**.',
      m: 'It shows his LLM API integration and prompt design. GitHub: Biswajitpa/ResumeGenie-AI. Future ideas: resume version management, application tracking, skill-gap analysis.' },
    { id: 'rail', k: ['rail', 'railway', 'track', 'tracks', 'fault', 'defect', 'crack', 'flaking', 'squat', 'efficientnet', 'bharatiya'],
      a: '**Bharatiya Rail Track Fault Detection AI** finds track defects (**cracks, flakings, squats**) from images with an **EfficientNet** model, rates severity (low/medium/high), shows **Grad-CAM** heatmaps and creates PDF reports. Streamlit app, demo hosted on **Render**. Reported accuracy about **91.56%** (self-reported, still to be verified).',
      m: 'It also has an analytics dashboard and a chatbot. Dataset: **3,439 training, 983 validation, 481 test images**. It grew out of his railway internship. It is a learning project, not a replacement for qualified inspection.' },
    { id: 'vingo', k: ['vingo', 'food', 'delivery', 'restaurant', 'zomato', 'swiggy'],
      a: '**Vingo** is a real-time food delivery platform for customers, shop owners and delivery partners, with Socket.IO live updates and Razorpay payments. Stack: **React, Vite, Node.js, Express, MongoDB, Socket.IO, Tailwind**.' },
    { id: 'mc', k: ['multicart', 'cartsphere', 'ecommerce', 'e-commerce', 'marketplace', 'vendor', 'shopping', 'multi-vendor'],
      a: '**CartSphere / MultiCart** is a multi-vendor e-commerce platform: vendor registration and approval, product approval, GST info, checkout and payments, Cash on Delivery and return-policy settings, admin moderation and sales dashboards. Stack: **Next.js, TypeScript, Tailwind, MongoDB, Razorpay, Cloudinary**.' },
    { id: 'vc', k: ['virtual courses', 'courses platform', 'online learning', 'lms', 'elearning'],
      a: '**Virtual Courses Platform** is an online-learning (LMS) web app on the **MERN** stack with Google sign-in, OTP verification, Cloudinary media, Razorpay payments and Gemini API integration.' },
    { id: 'dental', k: ['dental', 'dentist', 'appointment', 'appointments', 'langgraph', 'dental care', 'booking agent', 'supervisor', 'agent architecture'],
      a: '**Dental Appointment AI** is a multi-agent **LangGraph + LangChain** system with **Pydantic** validation and Pandas/CSV data. Agents: **supervisor, booking, information, cancellation and rescheduling**. Real calendar booking needs a connected system, which is future work.' },
    { id: 'agri', k: ['agrivision', 'agri', 'agriculture', 'farm', 'farming', 'crop', 'smart agriculture', 'leaf', 'yield'],
      a: '**AgriVision AI** combines crop disease detection from leaf images, crop recommendation, yield prediction and an AI farming assistant (Groq-hosted Llama), with charts and PDF/CSV reports. Stack: **Python, Streamlit, Scikit-learn, TensorFlow/Keras, Plotly**. Models still need validation on independent data.' },
    { id: 'pneu', k: ['pneumonia', 'xray', 'x-ray', 'chest', 'medical', 'healthcare', 'diabetic', 'retinopathy', 'diavision', 'retina'],
      a: '**Pneumonia.AI** classifies chest X-rays with a **ResNet50** model, shows **Grad-CAM** heatmaps, uses **Gemini 2.5 Flash** for explanations and creates PDF reports (Flask). **DiaVision AI** does diabetic retinopathy analysis with EfficientNet, Grad-CAM and PDF reports. Both are experimental and **not clinically validated**.' },
    { id: 'room', k: ['smart room', 'room automation', 'smart parking', 'parking', 'dht11', 'pir', 'mq2'],
      a: '**Smart Room Automation** uses an **ESP32** with PIR, DHT11, MQ2, sound and LDR sensors plus an I2C LCD and OLED display. He also has a **Smart Parking** IoT idea.' },
    { id: 'robot', k: ['axion', 'six-axis', 'robot arm', 'servo', 'buck converter', 'lm2596', 'agriculture robot', 'esp32-s3'],
      a: 'Hardware concepts: **KiCad 12V\u21925V buck converter** (LM2596S-5.0), **Axion** six-axis robot controller (STM32F103C8T6, servos, IMUs, CAN, NRF24L01), a four-layer **ESP32-S3 IoT PCB** and a **smart agriculture robot** idea. They are design/concept-stage; fabrication and validation are not claimed.' },
    { id: 'nm', k: ['network monitoring', 'intelligent network', 'campus network', 'monitoring'],
      a: '**AI-Assisted Campus Network Monitoring** models a university campus in **Cisco Packet Tracer** (academic blocks, admin/exam systems, hostels, data-centre servers, Wi-Fi access points). AI anomaly detection is planned work.' },
    { id: 'intern', k: ['internship', 'intern', 'east coast railway', 'ecor', 'signal', 'telecommunication', 'telecom', 'railways', 'railnet', 'linux'],
      a: 'Biswajit interned at **East Coast Railway (Signal & Telecommunications)** in **June\u2013July 2026** (about one month). He gained exposure to **networking and data communication, Linux, railway data exchange, wireless communication, RailNet** and division control, and how AI can support railway monitoring.',
      m: 'That experience inspired his **Rail Track Fault Detection** project. For details of his specific tasks, please ask him directly.' },
    { id: 'cert', k: ['certificate', 'certifications', 'certification', 'courses', 'course', 'courses taken', 'training', 'ibm', 'nptel', 'simplilearn', 'cttc', 'forage', 'deloitte', 'powerbi', 'power bi'],
      a: 'Learning history includes **IBM SkillsBuild (AI), GenAI Studio with Google Cloud, AWS Cloud Practitioner Essentials, Simplilearn SkillUp (DSA, Full-Stack, DevOps on AWS), NPTEL Intro to IoT (IIT Kharagpur), CTTC Bhubaneswar (C and PLC), Deloitte Data Analytics (Forage)** and more. Check his CV for the exact certificates.' },
    { id: 'ach', k: ['achievement', 'achievements', 'award', 'awards', 'won', 'win', 'winner', 'ieee', 'competition', 'hackathon', 'accomplishment', 'recognition'],
      a: 'He **won IEEE Tech Spark 2.0** with the **AI/ML Powered Vehicle Black Box**. Check his CV for the full list.' },
    { id: 'exp', k: ['experience', 'experienced', 'employed', 'company', 'job experience', 'worked'],
      a: 'Biswajit has a one-month **internship at East Coast Railway (Signal & Telecommunications)**, plus hands-on **project experience** in AI, full-stack and IoT. He is looking for internship and entry-level roles.' },
    { id: 'goal', k: ['goal', 'goals', 'career', 'future', 'looking', 'hire', 'hiring', 'available', 'availability', 'opportunity', 'opportunities', 'recruit', 'recruiter', 'role', 'roles', 'job', 'open to', 'plan', 'plans', 'ambition', 'fit'],
      a: 'Biswajit is aiming for **Software Developer** roles first, with **AI / GenAI** as a strong second track and **Cloud / DevOps** as a supporting skill. His ECE background also fits **firmware, IoT and embedded** roles. He is **open to internships and entry-level opportunities**, including startups.',
      m: 'Best projects by role: **Software** \u2192 RYDEX, MultiCart, Vingo. **AI/GenAI** \u2192 ResumeGenie, Rail Track AI. **Embedded/IoT** \u2192 Vehicle Black Box, Smart Room. Which role are you hiring for?' },
    { id: 'why', k: ['why', 'special', 'unique', 'different', 'strong', 'should i hire', 'advantage', 'stand out'],
      a: 'He **builds complete projects across hardware and software**. His Vehicle Black Box (IEEE Tech Spark 2.0 winner) joins Raspberry Pi, ESP32, GPS/GSM, TensorFlow Lite and Firebase, and his web projects cover auth, payments and real-time features. Are you hiring for software, AI or embedded?' },
    { id: 'contact', k: ['contact', 'email', 'mail', 'reach', 'linkedin', 'connect', 'message', 'social', 'get in touch', 'talk', 'phone', 'call', 'phone number', 'mobile', 'whatsapp', 'contact number'],
      a: 'You can reach Biswajit here:\n- **Phone:** ' + CFG.phone + '\n- **Email:** ' + EMAIL + '\n- **LinkedIn:** ' + LI + '\n- **GitHub:** ' + G },
    { id: 'cv', k: ['cv', 'resume', 'r\u00e9sum\u00e9', 'download'], a: 'You can download his CV here: ' + CFG.cv + ' (also linked on the portfolio).' },
    { id: 'gh', k: ['github', 'git', 'repo', 'repository', 'repositories', 'source', 'code'], a: 'His GitHub: ' + G },
    { id: 'loc', k: ['where', 'location', 'city', 'based', 'live', 'lives', 'odisha', 'bhubaneswar', 'india', 'place'], a: 'Biswajit is based in **Odisha, India** (studying in Bhubaneswar).' },
    { id: 'best', k: ['best project', 'favourite', 'favorite', 'strongest', 'top project', 'proud', 'most complex', 'flagship'],
      a: 'It depends on the role. For **hardware + AI**: the **Vehicle Black Box** (IEEE Tech Spark 2.0 winner). For **full-stack**: **RYDEX**. For **GenAI**: **ResumeGenie AI**. For **computer vision**: **Rail Track Fault Detection**. Which area interests you?' },
    { id: 'regno', k: ['registration', 'registration number', 'regd', 'reg no', 'regd no', 'roll number', 'roll no', 'enrollment', 'enrolment', 'student id', 'university id'],
      a: 'His CUTM university **registration number** is **230301130003**.' },
    { id: 'personal', k: ['age', 'old', 'birthday', 'married', 'hobby', 'hobbies', 'family', 'girlfriend', 'salary', 'religion', 'backlog', 'attendance', 'interview', 'interviews', 'percentage', 'marks', 'aadhaar', 'aadhar', 'pan card', 'passport', 'address', 'home address'],
      a: 'I only share his professional portfolio details, so I can\u2019t help with personal or ID information like that. Ask me about his projects, skills, education or goals, or email him for anything else.' }
  ];
  (function () {                                   // specific topics win ties over broad ones
    var broad = { about: 1, edu: 1, skills: 1, projects: 1, goal: 1, why: 1, exp: 1 };
    KB = KB.filter(function (e) { return !broad[e.id]; }).concat(KB.filter(function (e) { return broad[e.id]; }));
  })();
  var byId = {}; KB.forEach(function (e) { byId[e.id] = e; });
  var STOP = 'his her he him she the a an of about me tell give show please pls plz some on and can you i want to know need is are what whats wat r u do does did how who which any there this that it in for with'.split(' ');
  var VAGUE = 'details detail more explain elaborate continue info information further'.split(' ');
  var lastId = '';

  /* follow-up suggestion chips shown after each answer */
  var FOLLOW = {
    def: ['Show me his projects', 'Skills & tech stack', 'Which role fits him?'],
    about: ['Show me his projects', 'Education', 'How can I contact him?'],
    edu: ['Show me his projects', 'Internship', 'Skills & tech stack'],
    skills: ['Show me his projects', 'DSA & SQL', 'Cloud & DevOps'],
    projects: ['Vehicle Black Box', 'RYDEX', 'ResumeGenie AI'],
    blackbox: ['Rail Track AI', 'Smart Room Automation', 'Which role fits him?'],
    rydex: ['MultiCart', 'Vingo', 'Authentication'],
    rg: ['Dental Appointment AI', 'AI skills', 'Which role fits him?'],
    rail: ['His internship', 'Vehicle Black Box', 'Pneumonia.AI'],
    goal: ['Best project for AI roles', 'Show me his projects', 'How can I contact him?'],
    why: ['Vehicle Black Box', 'Which role fits him?', 'How can I contact him?'],
    intern: ['Rail Track AI', 'Skills & tech stack', 'How can I contact him?'],
    contact: ['Download CV', 'GitHub', 'Show me his projects'],
    best: ['Vehicle Black Box', 'RYDEX', 'ResumeGenie AI']
  };

  function norm(s) { return s.toLowerCase().replace(/(.)\1{2,}/g, '$1').replace(/[^a-z0-9+#.\-\s]/g, ' ').replace(/\.+(\s|$)/g, ' ').replace(/\s+/g, ' ').trim(); }
  function lev(a, b) {
    var m = a.length, n = b.length, i, j, d = [];
    for (i = 0; i <= m; i++) { d[i] = [i]; }
    for (j = 1; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  function tokScore(t, k) {                      // typo-tolerant word match
    if (t === k) return 2;
    if (k.length >= 4 && t.length >= 4) {
      var sh = Math.min(t.length, k.length), lg = Math.max(t.length, k.length);
      if ((t.indexOf(k) === 0 || k.indexOf(t) === 0) && (sh >= 5 || sh / lg >= 0.7)) return 2;
      if (lev(t, k) <= (k.length > 6 ? 2 : 1)) return 1.5;
    }
    return 0;
  }
  function bestEntry(q) {                        // best matching knowledge-base entry (or null)
    var n = norm(q), best = null, bs = 0;
    var core = n.split(' ').filter(function (t) { return t && STOP.indexOf(t) < 0 && VAGUE.indexOf(t) < 0; });
    KB.forEach(function (e) {
      var s = 0;
      e.k.forEach(function (k) { if (k.indexOf(' ') >= 0 && n.indexOf(k) >= 0) s += 3; });
      core.forEach(function (t) {
        var top = 0;
        e.k.forEach(function (k) { if (k.indexOf(' ') < 0) top = Math.max(top, tokScore(t, k)); });
        s += top;
      });
      if (s > bs) { bs = s; best = e; }
    });
    return best;
  }
  function offlineReply(q) {
    var toks = norm(q).split(' ').filter(Boolean);
    var core = toks.filter(function (t) { return STOP.indexOf(t) < 0; });
    var vague = toks.some(function (t) { return VAGUE.indexOf(t) >= 0; }) &&
                core.every(function (t) { return VAGUE.indexOf(t) >= 0; });
    if (vague) { var le = byId[lastId]; return (le && le.m) || byId.projects.m; }   // "details" / "tell me more"
    var best = bestEntry(q);
    if (best) {
      var again = best.id === lastId && best.m;  // asked the same thing twice: give the extra detail
      lastId = best.id;
      return again ? best.m : best.a;
    }
    return 'I may not have that detail, but I can help with Biswajit\u2019s **projects, skills, education, internship, goals** and **contact** info. Which one would you like?';
  }

  /* ---------- styles ---------- */
  var css = [
    '#bwc,#bwc *{box-sizing:border-box;letter-spacing:normal;word-spacing:normal;text-transform:none;text-shadow:none;font-style:normal}',
    '#bwc,#bwc *{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}',
    '#bwc{text-align:left;--a:#00f260;--b:#0575e6;--bg:#070b11;--fg:#e6edf3;--mut:#7d8a98;--line:rgba(255,255,255,.09);position:fixed;z-index:9000;right:0;bottom:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--fg)}',
    '#bwc button{font:inherit;color:inherit}',
    '#bwcFab{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));width:58px;height:58px;border-radius:50%;border:0;cursor:pointer;display:grid;place-items:center;',
    '  background:transparent;box-shadow:0 10px 34px rgba(0,242,96,.32),0 0 0 1px rgba(255,255,255,.04),0 4px 14px rgba(0,0,0,.55);transition:transform .25s cubic-bezier(.2,.9,.3,1.4),opacity .2s;-webkit-tap-highlight-color:transparent;animation:bwcFloat 3.6s ease-in-out infinite}',
    '#bwcFab:hover{transform:scale(1.1) rotate(-4deg);animation-play-state:paused}#bwcFab:focus-visible{outline:3px solid #fff;outline-offset:3px}',
    '#bwcFab{padding:3px}#bwcFab svg,#bwcFab img{position:relative;z-index:1;width:100%;height:100%;display:block;border-radius:50%;object-fit:cover;background:#0b1a2b}',
    '#bwcFab::before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,#0575e6,#00f260,#7b5cff,#0575e6);animation:bwcSpin 5s linear infinite;z-index:0}',
    '@keyframes bwcSpin{to{transform:rotate(360deg)}}@keyframes bwcFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}',
    '.bwcEye{transform-box:fill-box;transform-origin:center;animation:bwcBlink 4.5s infinite}',
    '@keyframes bwcBlink{0%,92%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}',
    '.bwcSpark{transform-box:fill-box;transform-origin:center;animation:bwcTw 2.2s ease-in-out infinite}',
    '@keyframes bwcTw{0%,100%{transform:scale(1) rotate(0);opacity:1}50%{transform:scale(.55) rotate(45deg);opacity:.6}}',
    '.bwcAv::before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,#0575e6,#00f260,#7b5cff,#0575e6);animation:bwcSpin 6s linear infinite}',
    '.bwcAv svg,.bwcAv img{position:relative;z-index:1}.bwcAv i{z-index:2}',
    '.bwcDot{position:absolute;right:1px;bottom:1px;width:14px;height:14px;border-radius:50%;background:var(--a);border:2.5px solid #070b11;box-shadow:0 0 8px var(--a)}',
    '#bwcFab::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid var(--a);animation:bwcPulse 2.4s ease-out infinite}',
    '@keyframes bwcPulse{from{transform:scale(1);opacity:.7}to{transform:scale(1.55);opacity:0}}',
    '#bwc.open #bwcFab{opacity:0;pointer-events:none;transform:scale(.6)}',
    '#bwcTip{position:fixed;right:max(86px,calc(env(safe-area-inset-right) + 86px));bottom:max(30px,calc(env(safe-area-inset-bottom) + 30px));background:var(--bg);border:1px solid var(--line);color:var(--fg);font-size:13px;padding:8px 12px;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.45);opacity:0;transform:translateX(8px);transition:.3s;pointer-events:none;white-space:nowrap}',
    '#bwcTip.show{opacity:1;transform:none}',
    '#bwcPanel{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));width:min(390px,calc(100vw - 36px));height:min(600px,calc(100vh - 36px));height:min(600px,calc(100dvh - 36px));',
    '  display:flex;flex-direction:column;background:var(--bg);border:1px solid var(--line);border-radius:18px;overflow:hidden;',
    '  box-shadow:0 30px 80px rgba(0,0,0,.65),0 0 0 1px rgba(0,0,0,.6),0 0 50px rgba(0,242,96,.07);',
    '  opacity:0;transform:translateY(16px) scale(.97);transform-origin:100% 100%;visibility:hidden;transition:opacity .22s,transform .22s,visibility .22s}',
    '#bwc.open #bwcPanel{opacity:1;transform:none;visibility:visible}',
    '.bwcHead{flex:none;display:flex;align-items:center;gap:12px;padding:12px 14px;padding-top:max(12px,env(safe-area-inset-top));background:linear-gradient(180deg,#111923,#0b1118);border-bottom:1px solid var(--line)}',
    '.bwcAv{width:42px;height:42px;border-radius:50%;padding:2px;background:linear-gradient(135deg,var(--b),var(--a));flex:none;position:relative}',
    '.bwcAv svg,.bwcAv img{width:100%;height:100%;display:block;border-radius:50%;object-fit:cover;background:#0b1a2b}',
    '.bwcAv i{position:absolute;right:-1px;bottom:-1px;width:11px;height:11px;border-radius:50%;background:var(--a);border:2px solid #0b1118}',
    '.bwcT{flex:1;min-width:0}.bwcT b{display:block;font-size:15px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.bwcT span{display:block;font-size:11.5px;color:var(--mut);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.bwcX{flex:none;width:40px;height:40px;border:0;border-radius:10px;background:transparent;cursor:pointer;display:grid;place-items:center;color:var(--mut);-webkit-tap-highlight-color:transparent}',
    '.bwcX:hover{background:rgba(255,255,255,.07);color:#fff}.bwcX:focus-visible{outline:2px solid var(--a)}',
    '.bwcX svg{width:20px;height:20px;stroke:currentColor;stroke-width:2;fill:none;stroke-linecap:round}',
    '#bwcMsgs{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:14px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth}',
    '.bwcR{display:flex;align-items:flex-end;gap:8px;max-width:92%;animation:bwcIn .25s ease both}',
    '.bwcR.bot{align-self:flex-start}.bwcR.me{align-self:flex-end;flex-direction:row-reverse}',
    '.bwcAvt{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;overflow:hidden}',
    '.bwcAvt svg{width:18px;height:18px}.bwcAvt img{width:100%;height:100%;object-fit:cover;display:block}',
    '.bwcAvt.bot{background:linear-gradient(135deg,var(--b),var(--a));color:#04100a}',
    '.bwcAvt.me{background:#1d2a3a;color:#9fb3c8;border:1px solid var(--line)}',
    '.bwcM{min-width:0;padding:10px 13px;border-radius:16px;font-size:14.5px;line-height:1.5;overflow-wrap:anywhere}',
    '@keyframes bwcIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
    '.bwcM.bot{background:#121b26;border:1px solid var(--line);border-bottom-left-radius:5px}',
    '.bwcM.me{background:linear-gradient(135deg,var(--b),#0a8f9c);color:#fff;border-bottom-right-radius:5px;white-space:pre-wrap}',
    '.bwcM a{color:#5ec8ff;text-decoration:underline;text-underline-offset:2px}.bwcM b{color:#fff}',
    '.bwcM code{background:rgba(255,255,255,.09);padding:1px 5px;border-radius:5px;font-size:.9em}',
    '.bwcM ul,.bwcM ol{margin:.3em 0;padding-left:1.2em}.bwcM p{margin:0}.bwcM p+p,.bwcM p+ul,.bwcM ul+p,.bwcM p+ol,.bwcM ol+p{margin-top:.5em}',
    '.bwcTyp{display:flex;gap:4px;padding:13px 15px}.bwcTyp i{width:7px;height:7px;border-radius:50%;background:var(--mut);animation:bwcDot 1.2s infinite}',
    '.bwcTyp i:nth-child(2){animation-delay:.15s}.bwcTyp i:nth-child(3){animation-delay:.3s}',
    '@keyframes bwcDot{0%,60%,100%{transform:none;opacity:.4}30%{transform:translateY(-4px);opacity:1}}',
    '#bwcChips{flex:none;display:flex;flex-wrap:wrap;gap:8px;padding:0 14px 10px}',
    '#bwcChips button{border:1px solid rgba(0,242,96,.35);background:rgba(0,242,96,.06);color:#c9ffe0;border-radius:99px;padding:8px 13px;font-size:13px;cursor:pointer;min-height:36px;-webkit-tap-highlight-color:transparent;transition:.15s}',
    '#bwcChips button:hover{background:rgba(0,242,96,.16)}',
    '#bwcForm{flex:none;display:flex;align-items:flex-end;gap:8px;padding:10px 12px;padding-bottom:max(10px,env(safe-area-inset-bottom));border-top:1px solid var(--line);background:#0b1118}',
    '#bwcIn{flex:1;min-width:0;resize:none;border:1px solid var(--line);background:#0f1620;color:var(--fg);border-radius:14px;padding:11px 13px;font-size:16px;line-height:1.35;font-family:inherit;max-height:110px;outline:none;-webkit-appearance:none}',
    '#bwcIn:focus{border-color:rgba(0,242,96,.55);box-shadow:0 0 0 3px rgba(0,242,96,.12)}#bwcIn::placeholder{color:#5d6b79}',
    '#bwcSend{flex:none;width:44px;height:44px;border:0;border-radius:50%;cursor:pointer;display:grid;place-items:center;background:linear-gradient(135deg,var(--b),var(--a));-webkit-tap-highlight-color:transparent;transition:opacity .15s,transform .15s}',
    '#bwcSend:disabled{opacity:.4;cursor:not-allowed}#bwcSend:not(:disabled):hover{transform:scale(1.06)}#bwcSend svg{width:20px;height:20px;fill:none;stroke:#04100a;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
    '.bwcFoot{flex:none;text-align:center;font-size:10.5px;color:#4d5a67;padding:0 10px 8px;background:#0b1118}',
    /* phones: full-screen sheet */
    '@media(max-width:520px){',
    '  #bwcPanel{right:0;left:0;top:0;bottom:auto;width:100%;height:100vh;height:100dvh;border-radius:0;border:0;transform:translateY(24px)}',
    '  #bwcTip{display:none}',
    '  .bwcM{font-size:15px}',
    '}',
    '@media(max-height:430px) and (orientation:landscape){#bwcPanel{width:min(420px,60vw);right:0;left:auto}.bwcFoot{display:none}#bwcChips{display:none}}',
    '@media(prefers-reduced-motion:reduce){#bwcFab,#bwcFab::before,#bwcFab::after,.bwcAv::before,.bwcEye,.bwcSpark,.bwcTyp i{animation:none}#bwcPanel,#bwcFab,.bwcM{transition:none;animation:none}}',
    'html.bwcLock{overflow:hidden}'
  ].join('\n');
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- markup ---------- */
  function avatar(id) {
    if (CFG.avatar) return '<img src="' + CFG.avatar.replace(/"/g, '') + '" alt="" width="48" height="48">';
    return '<svg viewBox="0 0 48 48" aria-hidden="true"><defs>' +
      '<linearGradient id="bwcg' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2aa0ff"/><stop offset="1" stop-color="#00f260"/></linearGradient>' +
      '<radialGradient id="bwcr' + id + '" cx=".3" cy=".25" r="1"><stop offset="0" stop-color="#1a3a5c"/><stop offset="1" stop-color="#040810"/></radialGradient></defs>' +
      '<circle cx="24" cy="24" r="24" fill="url(#bwcr' + id + ')"/>' +
      '<circle cx="24" cy="24" r="21.2" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="1"/>' +
      /* chat-bubble body */
      '<path d="M15 12h18a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4H26l-7 6v-6h-4a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="rgba(5,12,22,.85)" stroke="url(#bwcg' + id + ')" stroke-width="2" stroke-linejoin="round"/>' +
      /* eyes (blink) and smile */
      '<rect class="bwcEye" x="17.6" y="18" width="3.4" height="5.4" rx="1.7" fill="url(#bwcg' + id + ')"/>' +
      '<rect class="bwcEye" x="27" y="18" width="3.4" height="5.4" rx="1.7" fill="url(#bwcg' + id + ')"/>' +
      '<path d="M19.5 26.2c2.6 1.9 6.4 1.9 9 0" fill="none" stroke="url(#bwcg' + id + ')" stroke-width="1.6" stroke-linecap="round"/>' +
      /* circuit nodes */
      '<path d="M10 9.5h4M8.5 13v-2.2" stroke="#2aa0ff" stroke-width="1" stroke-linecap="round" opacity=".7"/><circle cx="8.5" cy="9.5" r="1.3" fill="#2aa0ff"/>' +
      /* AI sparkle */
      '<path class="bwcSpark" d="M38.5 3.5l1.5 4.2 4.2 1.5-4.2 1.5-1.5 4.2-1.5-4.2-4.2-1.5 4.2-1.5z" fill="#00f260"/></svg>';
  }
  var root = document.createElement('div');
  root.id = 'bwc';
  root.innerHTML =
    '<div id="bwcTip">Ask me anything \ud83d\udc4b</div>' +
    '<button id="bwcFab" type="button" aria-label="Open AI chat assistant" aria-haspopup="dialog" aria-expanded="false">' + avatar('f') + '<i class="bwcDot"></i></button>' +
    '<section id="bwcPanel" role="dialog" aria-modal="false" aria-label="AI chat assistant">' +
      '<header class="bwcHead"><div class="bwcAv">' + avatar('h') + '<i></i></div>' +
        '<div class="bwcT"><b></b><span></span></div>' +
        '<button class="bwcX" type="button" aria-label="Close chat"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
      '<div id="bwcMsgs" role="log" aria-live="polite"></div>' +
      '<div id="bwcChips"></div>' +
      '<form id="bwcForm" autocomplete="off">' +
        '<textarea id="bwcIn" rows="1" maxlength="500" aria-label="Your message"></textarea>' +
        '<button id="bwcSend" type="submit" aria-label="Send message" disabled><svg viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg></button>' +
      '</form>' +
      '<div class="bwcFoot">AI can make mistakes. Check important details.</div>' +
    '</section>';
  document.body.appendChild(root);

  var $ = function (s) { return root.querySelector(s); };
  var fab = $('#bwcFab'), panel = $('#bwcPanel'), msgs = $('#bwcMsgs'), chips = $('#bwcChips'),
      form = $('#bwcForm'), input = $('#bwcIn'), send = $('#bwcSend'), tip = $('#bwcTip');
  $('.bwcT b').textContent = CFG.title;
  $('.bwcT span').textContent = CFG.sub;
  input.placeholder = CFG.placeholder;

  /* ---------- helpers ---------- */
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function fmt(text) {                             // tiny safe markdown: bold, code, links, bullet and numbered lists
    var h = esc(text);
    h = h.replace(/`([^`]+)`/g, '<code>$1</code>')
         .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
         .replace(/(https?:\/\/[^\s<)]+[^\s<).,;!?])/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
    var out = [], list = null;
    h.split('\n').forEach(function (line) {
      var m = line.match(/^\s*(?:[-*\u2022]|\d+[.)])\s+(.*)/);
      var tag = /^\s*\d+[.)]\s/.test(line) ? 'ol' : 'ul';
      if (m) {
        if (list && list !== tag) { out.push('</' + list + '>'); list = null; }
        if (!list) { out.push('<' + tag + '>'); list = tag; }
        out.push('<li>' + m[1] + '</li>');
      } else {
        if (list) { out.push('</' + list + '>'); list = null; }
        line = line.replace(/^\s*#{1,6}\s+/, '');
        if (line.trim()) out.push('<p>' + line + '</p>');
      }
    });
    if (list) out.push('</' + list + '>');
    return out.join('');
  }
  function scrollDown() { msgs.scrollTop = msgs.scrollHeight; }
  var SVG_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var ICON_BOT = SVG_OPEN + '<path d="M5 6h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7l-4 3v-3H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M9 11h.01M15 11h.01M9.5 14c1.5 1 3.5 1 5 0"/></svg>';
  var ICON_USER = SVG_OPEN + '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>';
  function avtHTML(cls) {
    var src = cls === 'me' ? CFG.userAvatar : CFG.botAvatar;
    if (src) return '<img src="' + String(src).replace(/"/g, '') + '" alt="">';
    return cls === 'me' ? ICON_USER : ICON_BOT;
  }
  function row(cls, bubble) {                      // avatar + message bubble
    var r = document.createElement('div');
    r.className = 'bwcR ' + cls;
    var a = document.createElement('span');
    a.className = 'bwcAvt ' + cls;
    a.setAttribute('aria-hidden', 'true');
    a.innerHTML = avtHTML(cls);
    r.appendChild(a); r.appendChild(bubble);
    return r;
  }
  function add(role, text, save) {
    var cls = role === 'user' ? 'me' : 'bot';
    var d = document.createElement('div');
    d.className = 'bwcM ' + cls;
    if (role === 'user') d.textContent = text; else d.innerHTML = fmt(text);
    msgs.appendChild(row(cls, d));
    scrollDown();
    if (save !== false) { history.push({ role: role, content: text }); persist(); }
    return d;
  }

  /* ---------- state (kept for the browser tab only) ---------- */
  var history = [], busy = false, KEY = 'bwChatHistory';
  function persist() { try { sessionStorage.setItem(KEY, JSON.stringify(history.slice(-30))); } catch (e) {} }
  function restore() {
    try { var s = JSON.parse(sessionStorage.getItem(KEY) || '[]'); if (Array.isArray(s)) return s; } catch (e) {}
    return [];
  }

  /* ---------- open / close ---------- */
  var isOpen = false, mq = window.matchMedia('(max-width:520px)'), vv = window.visualViewport;
  function fit() {                                   // keeps the sheet above the on-screen keyboard
    if (isOpen && mq.matches && vv) { panel.style.height = vv.height + 'px'; panel.style.top = vv.offsetTop + 'px'; }
    else { panel.style.height = ''; panel.style.top = ''; }
  }
  function open() {
    if (isOpen) return; isOpen = true;
    root.classList.add('open'); fab.setAttribute('aria-expanded', 'true'); tip.classList.remove('show');
    if (mq.matches) document.documentElement.classList.add('bwcLock');
    fit(); scrollDown();
    if (!mq.matches) setTimeout(function () { input.focus(); }, 250);
  }
  function close() {
    if (!isOpen) return; isOpen = false;
    root.classList.remove('open'); fab.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('bwcLock'); fit(); fab.focus({ preventScroll: true });
  }
  fab.addEventListener('click', open);
  $('.bwcX').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen) close(); });
  if (vv) { vv.addEventListener('resize', function () { fit(); scrollDown(); }); vv.addEventListener('scroll', fit); }
  (mq.addEventListener ? mq.addEventListener.bind(mq, 'change') : mq.addListener.bind(mq))(function () {
    if (!mq.matches) document.documentElement.classList.remove('bwcLock'); else if (isOpen) document.documentElement.classList.add('bwcLock'); fit();
  });

  /* ---------- input ---------- */
  function sync() { send.disabled = busy || !input.value.trim(); input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 110) + 'px'; }
  input.addEventListener('input', sync);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : submit(); }
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); submit(); });
  function submit() { var t = input.value.trim(); if (!t || busy) return; input.value = ''; sync(); ask(t); }

  function setChips(list) {                          // (re)build the suggestion chips
    chips.innerHTML = '';
    list.forEach(function (c) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = c;
      b.addEventListener('click', function () { ask(c); }); chips.appendChild(b);
    });
    chips.style.display = list.length ? 'flex' : 'none';
  }
  setChips(CFG.chips);

  /* ---------- talk to the backend ---------- */
  function ask(text) {
    if (busy) return; busy = true; sync();
    chips.style.display = 'none';
    add('user', text);
    var tb = document.createElement('div');
    tb.className = 'bwcM bot bwcTyp'; tb.innerHTML = '<i></i><i></i><i></i>';
    var typing = row('bot', tb);
    msgs.appendChild(typing); scrollDown();

    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 30000);
    var rateLimited = false;
    fetch(CFG.api, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history.slice(-10) }), signal: ctl ? ctl.signal : undefined
    })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j && j.error || 'http ' + r.status); return j; }); })
      .then(function (j) {
        if (!j.reply) throw new Error('empty');
        var te = bestEntry(text); if (te) lastId = te.id;   // remember topic so "more" works after online answers too
        return j.reply;
      })
      .catch(function (err) {
        var msg = String(err && err.message || '');
        window.__bwLastError = msg; try { console.warn('[chatbot] /api/chat failed, using offline answers:', msg); } catch (e) {}
        if (/Too many/i.test(msg)) { rateLimited = true; return msg; }   // show rate-limit text as is
        return offlineReply(text);                       // anything else: graceful offline answer
      })
      .then(function (reply) {
        clearTimeout(timer); typing.remove(); add('assistant', reply);
        if (!rateLimited) setChips(FOLLOW[lastId] || FOLLOW.def);
      })
      .then(function () { busy = false; sync(); if (!mq.matches) input.focus(); });
  }

  /* ---------- boot ---------- */
  history = restore();
  if (history.length) { history.forEach(function (m) { add(m.role, m.content, false); }); chips.style.display = 'none'; }
  else add('assistant', CFG.greeting, false);
  setTimeout(function () { if (!isOpen && !history.length) { tip.classList.add('show'); setTimeout(function () { tip.classList.remove('show'); }, 5000); } }, 3500);
})();
