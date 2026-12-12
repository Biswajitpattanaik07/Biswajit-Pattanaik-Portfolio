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
    { id: "greet", k: ["hi","hii","hey","heyy","hello","hlo","hola","namaste","yo","good morning","good evening"],
      a: "Hello! 👋 I'm Biswajit's AI assistant. You can ask me about:\n- **Projects** he has built\n- **Skills** and tech stack\n- **Education** and **internship**\n- **Career goals** and **contact** details\nWhat would you like to know?" },
    { id: "how", k: ["how are you","how r u","whats up","sup"],
      a: "I'm doing great, thanks for asking! 😊\nYou can ask me about:\n- His **projects**\n- His **skills**\n- How to **contact** him" },
    { id: "thanks", k: ["thanks","thank you","thx","tysm","great","awesome","nice","cool","ok thanks"],
      a: "You're welcome! 😊 Want to explore more?\n- **Projects**\n- **Skills**\n- **Contact** details" },
    { id: "bye", k: ["bye","goodbye","see you","cya"],
      a: "Bye! Thanks for visiting Biswajit's portfolio. 👋" },
    { id: "bot", k: ["who are you","who r u","who are u","are you ai","are you a bot","are you human","chatgpt","claude","your name","bot"],
      a: "I'm the AI assistant on Biswajit's portfolio.\n- **I can answer:** questions about his projects, skills, education and goals\n- **I can't share:** personal or private information" },
    { id: "help", k: ["help","what can you do","options","menu","topics","what can i ask"],
      a: "You can ask me about:\n- **Projects** (Vehicle Black Box, CortexAI, RYDEX, ResumeGenie, Rail Track AI, Vingo, MultiCart…)\n- **Skills** and tech stack\n- **Education** and CGPA\n- **Internship** at East Coast Railway\n- **Courses** and achievements\n- **Career goals** and best-fit roles\n- **Contact**, CV and GitHub" },
    { id: "about", k: ["background","bio","biography","story","journey","about him","about biswajit","tell me about him","know about him","who is biswajit","who is he","about","introduce","intro","himself","summary","profile","biswajit","overview","describe"],
      a: "**Biswajit Pattanaik**: final-year ECE student and aspiring software / AI engineer.\n- **Education:** B.Tech ECE, CUTM Bhubaneswar (expected 2027)\n- **Strength:** builds across hardware and software\n- **Builds:** full-stack apps, Generative AI tools, computer vision, IoT systems\n- **Achievement:** IEEE Tech Spark 2.0 winner\n- **Open to:** internships and entry-level roles",
      m: "More about him:\n- **Internship:** East Coast Railway (Signal & Telecom), June–July 2026\n- **CGPA:** about 8.23\n- **Interests:** full-stack web, AI/ML and GenAI, IoT/embedded, networking, system design\nAsk about his projects or skills for details." },
    { id: "name", k: ["his name","full name","what is his name","whats his name","name of biswajit","called","pattanaik","pattanayak"],
      a: "His name is **Biswajit Pattanaik** (some university documents spell it Pattanayak)." },
    { id: "edu", k: ["college name","university name","which college","what college","which university","name of college","name of university","institute","education","educational","degree","college","university","cgpa","btech","b.tech","study","studying","graduation","graduate","cutm","centurion","academic","academics","qualification","year","student","branch","ece","electronics","school","class 10","class 12"],
      a: "Biswajit’s education, in order:\n1. **Class 10:** Saraswati Sishu Vidya Mandir, Jatani (Odisha Board)\n2. **Class 12:** Royal College of Science and Technology, Bhubaneswar (CHSE Odisha)\n3. **B.Tech in ECE (Electronics & Communication Engineering):** Centurion University (CUTM), Bhubaneswar. Currently in 4th year, expected graduation **2027**, CGPA about **8.23**",
      m: "More about his education:\n- **ECE base:** why he mixes software and AI with embedded hardware\n- **Example:** the Vehicle Black Box that won IEEE Tech Spark 2.0\nWant to see his projects?" },
    { id: "skills", k: ["skills","skill","tech","technology","technologies","stack","languages","language","tools","expertise","good at","programming","know","proficient","strengths","python","cpp","c++","core","core skills","main skills","key skills","top skills"],
      a: "His main skills:\n- **Languages:** C++, Python, JavaScript, TypeScript, Java, C, SQL\n- **Web:** React, Next.js, Node.js, Express, Flask, Tailwind, REST APIs, Socket.IO\n- **Databases:** MongoDB, SQL\n- **AI/ML:** TensorFlow, Keras, TFLite, OpenCV, CNNs, Grad-CAM\n- **GenAI:** Groq/Llama, Gemini, LangChain, LangGraph, RAG, agents\n- **Cloud/DevOps:** AWS, Docker, CI/CD, Terraform (learning)\n- **Embedded:** ESP32, STM32, Raspberry Pi, KiCad",
      m: "Good to know:\n- **Level:** a mix of hands-on, studied and explored, not all expert level\n- **Strongest hands-on:** full-stack projects, computer vision, IoT prototypes\n- **Auth:** JWT, Google OAuth, OTP\n- **Microservices:** CortexAI uses an API gateway, Redis rate limiting and Razorpay credits across five Node.js services\nAsk about one area for more." },
    { id: "web", k: ["web","frontend","front-end","backend","back-end","fullstack","full-stack","react","next","nextjs","node","express","flask","javascript","typescript","tailwind","html","css","website"],
      a: "His web stack:\n- **Frontend:** React, Next.js, Vite, TypeScript, Tailwind CSS, Redux\n- **Backend:** Node.js, Express.js, Flask, REST APIs\n- **Real-time:** Socket.IO\n- **Projects:** CortexAI, RYDEX, Vingo, CartSphere/MultiCart, Virtual Courses (MERN)" },
    { id: "ai", k: ["ai skills","ai work","ai projects","ai and ml","ai","ml","machine","learning","artificial","genai","llm","rag","langchain","tensorflow","keras","cnn","deep","neural","vision","computer vision","model","groq","gemini","prompt","classification","gradcam","grad-cam","embedding","embeddings","vector","agent","agents"],
      a: "His AI work:\n- **AI/ML:** TensorFlow, Keras, Scikit-learn, CNNs, transfer learning, OpenCV, TFLite, Grad-CAM\n- **Generative AI:** Groq/Llama, Gemini, prompt engineering, LangChain, LangGraph, RAG, AI agents\n- **Projects:** Vehicle Black Box, CortexAI, ResumeGenie AI, Rail Track Fault Detection, Dental Appointment AI, AgriVision AI, Pneumonia.AI" },
    { id: "iot", k: ["iot","embedded","esp32","arduino","stm32","raspberry","sensor","sensors","hardware","robotics","robot","mqtt","microcontroller","microcontrollers","pcb","kicad","electronics","buck","axion"],
      a: "IoT, embedded and electronics:\n- **Boards:** ESP32, ESP32-S3, STM32, Raspberry Pi, Arduino\n- **Sensors:** DHT11, PIR, MQ2, LDR\n- **Protocols:** UART, I2C, SPI, MQTT\n- **PCB design:** KiCad\n- **Built prototypes:** Vehicle Black Box, Smart Room Automation\n- **Concept stage:** ESP32 CSI presence detection, buck converter PCB, Axion robot controller" },
    { id: "dsa", k: ["dsa","algorithm","algorithms","leetcode","coding","data structures","competitive","problem solving","dsu","graph"],
      a: "He is strengthening DSA in C++:\n- **Basics:** arrays, strings, searching, sorting\n- **Structures:** stacks, queues, linked lists, trees, graphs (DFS/BFS, DSU)\n- **Techniques:** recursion, dynamic programming, knapsack, Kadane's algorithm\n- **Also:** time and space complexity analysis\n- **Practice:** LeetCode" },
    { id: "java", k: ["java","spring","springboot","oop"],
      a: "**Java** at a glance:\n- **Interest:** OOP and backend development\n- **Learning:** Spring Boot and the Java ecosystem" },
    { id: "sql", k: ["sql","query","queries","acid","commit","rollback","rdbms","joins"],
      a: "**SQL** at a glance:\n- **Level:** strengthening fundamentals to intermediate\n- **Topics:** queries, joins, transactions, ACID, commit/rollback\n- **Also uses:** MongoDB in his full-stack projects" },
    { id: "auth", k: ["auth","authentication","login","jwt","oauth","google login","otp","security","cookie","cookies"],
      a: "Authentication he has used:\n- **JWT** sessions\n- **Google OAuth** and **Firebase** Google sign-in with a secure cookie\n- **OTP** verification\n- **Role-based access control**\n- **Projects:** RYDEX, Virtual Courses, MultiCart, Vingo, CortexAI" },
    { id: "csi", k: ["csi","wifi","wi-fi","presence","channel state","human detection","motion detection"],
      a: "**ESP32 Wi-Fi CSI Human Presence Detection** (concept / work in progress):\n- **Idea:** detect people indoors from Wi-Fi signal measurements on a low-cost ESP32\n- **Still needed:** data collection, calibration, comparison with PIR sensors" },
    { id: "db", k: ["database","databases","mongodb","mongo","db"],
      a: "Databases:\n- **MongoDB:** schemas, CRUD, data modelling (Atlas in CortexAI)\n- **SQL:** fundamentals to intermediate\n- **Redis:** rate limiting in CortexAI\n- **Concepts:** caching, replication, data consistency\n- **Media storage:** Cloudinary in some projects" },
    { id: "sd", k: ["system design","architecture","scalability","load balancing","caching","microservices","distributed","queue","queues","rate limiting","rate limit","message queue","replication","hld","lld","cap theorem","kafka","redis"],
      a: "System design topics he studies:\n- **Basics:** client-server architecture, API design\n- **Scaling:** caching, load balancing, rate limiting, message queues\n- **Data:** database replication, CAP theorem\n- **Design:** HLD / LLD, distributed systems fundamentals\n- **Hands-on:** CortexAI, with five microservices behind one API gateway and Redis rate limiting" },
    { id: "net", k: ["networking","network","cisco","packet tracer","dns","routing","nat"],
      a: "Networking:\n- **Tools:** Cisco Packet Tracer\n- **Topics:** IP addressing, routing, DNS, NAT\n- **Project:** AI-Assisted Campus Network Monitoring\n- **Internship:** data communication and RailNet exposure" },
    { id: "devops", k: ["devops","aws","terraform","docker","ci/cd","cicd","route 53","cloudfront","ecs","dynamodb","nat gateway","cloud","kubernetes"],
      a: "Cloud and DevOps (actively learning):\n- **AWS:** Route 53, CloudFront, Internet/NAT Gateway, ECS, DynamoDB\n- **Tools:** Docker, CI/CD, Terraform\n- **Deployed on:** Vercel, Render, Streamlit (CortexAI: frontend on Vercel, five services on Render, with Docker files)\n- **Level:** project/learning level; Kubernetes and microservices are conceptual beyond his own projects" },
    { id: "ai_projects", k: ["ai project","ai projects","all ai project","all ai projects","ai ml projects","ai and ml projects","ml projects","genai projects","machine learning projects","ai based projects"],
      a: "His AI / ML projects:\n- **Vehicle Black Box:** TensorFlow Lite + OpenCV for driver and accident monitoring (IEEE Tech Spark 2.0 winner)\n- **CortexAI:** multi-mode AI assistant (chat, coding, PDF, PPT, images, web search) with LangGraph agents\n- **ResumeGenie AI:** GenAI resume analysis, ATS score, cover letters (Groq, Llama 3.3 70B)\n- **Rail Track Fault Detection AI:** EfficientNet defect detection with Grad-CAM\n- **Dental Appointment AI:** multi-agent LangGraph system\n- **AgriVision AI:** crop disease detection, crop recommendation, yield prediction\n- **Pneumonia.AI** and **DiaVision AI:** explainable medical imaging (experimental, not clinically validated)\nTell me a project name for details." },
    { id: "fullstack_projects", k: ["fullstack project","fullstack projects","full-stack project","full-stack projects","full stack project","full stack projects","web project","web projects","mern projects","website projects","web app projects"],
      a: "His full-stack projects:\n- **CortexAI:** AI assistant on a React frontend and five Node.js microservices\n- **RYDEX:** ride-hailing platform (Next.js, React, Node.js)\n- **Vingo:** real-time food delivery (React, Node.js, MongoDB, Socket.IO)\n- **CartSphere / MultiCart:** multi-vendor e-commerce (Next.js, TypeScript, MongoDB)\n- **Virtual Courses:** online learning platform (MERN)\n- **Common features:** JWT, OTP or Google login, and Razorpay payments in several\nTell me a project name for details." },
    { id: "iot_projects", k: ["iot project","iot projects","embedded project","embedded projects","hardware project","hardware projects","electronics projects"],
      a: "His IoT and embedded projects:\n- **Vehicle Black Box:** Raspberry Pi + two ESP32, GPS, GSM (built prototype)\n- **Smart Room Automation:** ESP32 with PIR, DHT11, MQ2, LDR sensors\n- **Concept stage:** ESP32 Wi-Fi CSI presence detection, KiCad buck converter PCB, Axion robot controller, ESP32-S3 IoT PCB\nTell me a project name for details." },
    { id: "projects", k: ["projects","project","built","build","made","work","works","portfolio","apps","developed","created","applications"],
      a: "His main projects:\n- **AI Vehicle Black Box:** IoT + AI, IEEE Tech Spark 2.0 winner\n- **CortexAI:** multi-mode AI assistant, microservices\n- **RYDEX:** ride-hailing platform\n- **ResumeGenie AI:** GenAI career tool\n- **Rail Track Fault Detection AI:** computer vision\n- **Vingo:** food delivery\n- **CartSphere / MultiCart:** multi-vendor e-commerce\n- **Dental Appointment AI:** multi-agent LangGraph\n- **AgriVision AI** and **Pneumonia.AI**\n- **Also:** Virtual Courses, DiaVision AI, Smart Room Automation, PCB and IoT concepts\nAsk about any one for details.",
      m: "Tell me a project name:\n- **Black Box**, **CortexAI**, **RYDEX**, **ResumeGenie**, **Rail Track**\n- **Vingo**, **MultiCart**, **Dental**, **AgriVision**\n- **Pneumonia.AI**, **Virtual Courses**, **DiaVision**\n- **Smart Room**, **Axion**, **Network Monitoring**" },
    { id: "blackbox", k: ["black box","blackbox","vehicle","accident","drowsiness","drowsy","alcohol","tech spark","techspark","gps","gsm","raspberry pi"],
      a: "**AI/ML Powered Vehicle Black Box** (IEEE Tech Spark 2.0 winner):\n- **Hardware:** Raspberry Pi master + two ESP32 slaves, sensors, GPS, GSM alerts, camera\n- **AI:** TensorFlow Lite + OpenCV\n- **Cloud:** Firebase\n- **Features:** accident detection, driver monitoring, alerts",
      m: "More on the Black Box:\n- **Training data:** about 10,000 images (drowsiness, road safety, alcohol-related detection)\n- **Status:** prototype\n- **Why it matters:** mixes hardware, IoT, AI and cloud" },
    { id: "rydex", k: ["rydex","ride","rides","ride-hailing","ride hailing","taxi","cab","uber","ola","mobility","driver","passenger"],
      a: "**RYDEX**: ride-hailing platform for passengers and drivers:\n- **Login:** OTP and Google OAuth, JWT sessions\n- **Rides:** booking, fare estimation, GPS/map integration, driver allocation, OTP ride verification\n- **Money:** payments, driver earnings analytics\n- **Stack:** Next.js, React, Node.js",
      m: "More on RYDEX:\n- **Routing:** graph-based routing and shortest-path concepts for driver proximity\n- **Planned, not built:** demand prediction, surge pricing, fraud detection, microservices, Kafka, Kubernetes" },
    { id: "rg", k: ["resumegenie","resume genie","resume analyzer","ats","cover letter","career assistant","career coach"],
      a: "**ResumeGenie AI**: GenAI career assistant:\n- **Resume analysis** and improvement tips\n- **ATS-style match score** against a job description\n- **Cover letters** tailored to the job\n- **Career coaching**\n- **Stack:** Python, Streamlit, Groq (Llama 3.3 70B), LangChain",
      m: "More on ResumeGenie:\n- **Shows:** LLM API integration and prompt design\n- **GitHub:** Biswajitpa/ResumeGenie-AI\n- **Future ideas:** resume version management, application tracking, skill-gap analysis" },
    { id: "rail", k: ["rail","railway","track","tracks","fault","defect","crack","flaking","squat","efficientnet","bharatiya"],
      a: "**Bharatiya Rail Track Fault Detection AI** (computer vision):\n- **Detects:** cracks, flakings, squats from images (EfficientNet)\n- **Extras:** severity levels (low/medium/high), Grad-CAM heatmaps, PDF reports\n- **App:** Streamlit, demo hosted on Render\n- **Accuracy:** about 91.56% (self-reported, still to be verified)",
      m: "More on Rail Track AI:\n- **Dashboard:** analytics dashboard and a chatbot\n- **Dataset:** 3,439 training, 983 validation, 481 test images\n- **Origin:** grew out of his railway internship\n- **Note:** learning project, not a replacement for qualified inspection" },
    { id: "cortex", k: ["cortex","cortexai","cortex.ai","cortex ai","ai assistant app","gateway","api gateway","multi-mode","pdf ppt","image generation","tavily"],
      a: "**CortexAI**: full-stack AI assistant web app:\n- **Login:** Google sign-in (Firebase) with a secure cookie\n- **Modes:** chat, coding, PDF, PPT, image generation and web search, plus an **Auto** mode that picks the best one\n- **Frontend:** React, Vite, Redux, React Router\n- **Backend:** five Node.js + Express services (gateway, auth, chat, agent, billing)\n- **AI:** LangGraph agents with Google AI, Groq, Tavily and Cloudflare Workers AI\n- **Live:** https://cortex-ai-rose.vercel.app",
      m: "More on CortexAI:\n- **Data:** MongoDB Atlas for users and chats, Redis for rate limits\n- **Payments:** Razorpay (test mode) with Free (100 credits), Starter \u20b9199 (500 credits) and Pro \u20b9499 (1000 credits) plans\n- **Request flow:** the gateway checks the login cookie, forwards to the right service, and the agent service applies the rate limit, runs the agent, charges credits and saves the chat\n- **Deployment:** Vercel (frontend), Render (backend), Docker files for the services\n- **Learned:** connecting microservices through one gateway, fixing CORS/cookies/env variables across domains, handling and rotating secrets safely\n- **Limitations:** free hosting, so the first load can take about a minute; generated images are stored on server disk and disappear on restart; payments are test mode only\n- **GitHub:** https://github.com/Biswajitpattanaik07/Cortex-Ai" },
    { id: "vingo", k: ["vingo","food","delivery","restaurant","zomato","swiggy"],
      a: "**Vingo**: real-time food delivery platform:\n- **Users:** customers, shop owners, delivery partners\n- **Features:** order workflows, Socket.IO live updates, Razorpay payments\n- **Stack:** React, Vite, Node.js, Express, MongoDB, Socket.IO, Tailwind" },
    { id: "mc", k: ["multicart","cartsphere","ecommerce","e-commerce","marketplace","vendor","shopping","multi-vendor"],
      a: "**CartSphere / MultiCart**: multi-vendor e-commerce:\n- **Vendors:** registration, approval, GST info\n- **Store:** product approval, catalogue, checkout and payments, Cash on Delivery, return policy\n- **Admin:** moderation, sales dashboards\n- **Stack:** Next.js, TypeScript, Tailwind, MongoDB, Razorpay, Cloudinary" },
    { id: "vc", k: ["virtual courses","courses platform","online learning","lms","elearning"],
      a: "**Virtual Courses Platform**: online learning (LMS) on MERN:\n- **Login:** Google sign-in, OTP verification\n- **Media and payments:** Cloudinary, Razorpay\n- **AI:** Gemini API integration" },
    { id: "dental", k: ["dental","dentist","appointment","appointments","langgraph","dental care","booking agent","supervisor","agent architecture"],
      a: "**Dental Appointment AI**: multi-agent system:\n- **Agents:** supervisor, booking, information, cancellation, rescheduling\n- **Stack:** LangGraph, LangChain, Pydantic, Pandas/CSV\n- **Note:** real calendar booking needs a connected system (future work)" },
    { id: "agri", k: ["agrivision","agri","agriculture","farm","farming","crop","smart agriculture","leaf","yield"],
      a: "**AgriVision AI**: smart agriculture:\n- **Disease detection** from leaf images\n- **Crop recommendation** and yield prediction\n- **AI farming assistant** (Groq-hosted Llama)\n- **Reports:** charts, PDF/CSV\n- **Stack:** Python, Streamlit, Scikit-learn, TensorFlow/Keras, Plotly\n- **Note:** models still need validation on independent data" },
    { id: "pneu", k: ["pneumonia","xray","x-ray","chest","medical","healthcare","diabetic","retinopathy","diavision","retina"],
      a: "**Pneumonia.AI** and **DiaVision AI** (medical imaging):\n- **Pneumonia.AI:** ResNet50 X-ray classifier, Grad-CAM heatmaps, Gemini 2.5 Flash explanations, PDF reports (Flask)\n- **DiaVision AI:** diabetic retinopathy analysis with EfficientNet, Grad-CAM, PDF reports\n- **Important:** both are experimental and not clinically validated" },
    { id: "room", k: ["smart room","room automation","smart parking","parking","dht11","pir","mq2"],
      a: "**Smart Room Automation** (IoT):\n- **Board:** ESP32\n- **Sensors:** PIR, DHT11, MQ2, sound, LDR\n- **Display:** I2C LCD and OLED\n- **Also:** a Smart Parking IoT idea" },
    { id: "robot", k: ["axion","six-axis","robot arm","servo","buck converter","lm2596","agriculture robot","esp32-s3"],
      a: "Hardware concepts (design stage):\n- **Buck converter:** KiCad 12V→5V, LM2596S-5.0\n- **Axion:** six-axis robot controller (STM32F103C8T6, servos, IMUs, CAN, NRF24L01)\n- **ESP32-S3 IoT PCB:** four-layer board\n- **Smart agriculture robot:** idea only\n- **Note:** fabrication and validation are not claimed" },
    { id: "nm", k: ["network monitoring","intelligent network","campus network","monitoring"],
      a: "**AI-Assisted Campus Network Monitoring** (concept):\n- **Modelled in:** Cisco Packet Tracer\n- **Covers:** academic blocks, admin/exam systems, hostels, data-centre servers, Wi-Fi access points\n- **Planned:** AI anomaly detection" },
    { id: "intern", k: ["internship","intern","east coast railway","ecor","signal","telecommunication","telecom","railways","railnet","linux"],
      a: "**East Coast Railway internship** (Signal & Telecommunications):\n- **When:** June–July 2026, about one month\n- **Exposure:** networking and data communication, Linux, railway data exchange\n- **Also:** wireless communication, RailNet, division control, AI for railway monitoring",
      m: "More on the internship:\n- **Inspired:** his Rail Track Fault Detection project\n- **Details of his tasks:** please ask him directly" },
    { id: "cert", k: ["certificate","certifications","certification","courses","course","courses taken","training","ibm","nptel","simplilearn","cttc","forage","deloitte","powerbi","power bi"],
      a: "Courses and learning:\n- **AI:** IBM SkillsBuild, GenAI Studio with Google Cloud\n- **Cloud/Dev:** AWS Cloud Practitioner Essentials, Simplilearn SkillUp (DSA, Full-Stack, DevOps on AWS)\n- **IoT/Embedded:** NPTEL Intro to IoT (IIT Kharagpur), CTTC Bhubaneswar (C and PLC)\n- **Data:** Deloitte Data Analytics (Forage)\nCheck his CV for the exact certificates." },
    { id: "ach", k: ["achievement","achievements","award","awards","won","win","winner","ieee","competition","hackathon","accomplishment","recognition"],
      a: "**Achievement:**\n- **IEEE Tech Spark 2.0 winner** with the AI/ML Powered Vehicle Black Box\nCheck his CV for the full list." },
    { id: "exp", k: ["experience","experienced","employed","company","job experience","worked"],
      a: "His experience:\n- **Internship:** East Coast Railway (Signal & Telecommunications), 1 month\n- **Projects:** hands-on work in AI, full-stack and IoT\n- **Looking for:** internships and entry-level roles" },
    { id: "goal", k: ["goal","goals","career","future","looking","hire","hiring","available","availability","opportunity","opportunities","recruit","recruiter","role","roles","job","open to","plan","plans","ambition","fit"],
      a: "Career goals:\n- **Primary:** Software Developer roles\n- **Second track:** AI / GenAI\n- **Supporting:** Cloud / DevOps\n- **Also fits:** firmware, IoT and embedded roles\n- **Open to:** internships and entry-level roles, including startups",
      m: "Best projects by role:\n- **Software:** CortexAI, RYDEX, MultiCart, Vingo\n- **AI/GenAI:** CortexAI, ResumeGenie, Rail Track AI\n- **Embedded/IoT:** Vehicle Black Box, Smart Room\nWhich role are you hiring for?" },
    { id: "why", k: ["why","special","unique","different","strong","should i hire","advantage","stand out"],
      a: "What stands out:\n- **Hardware + software:** ECE background with full-stack and AI skills\n- **Proof:** Vehicle Black Box won IEEE Tech Spark 2.0\n- **Complete projects:** auth, payments, real-time features, and a live multi-service AI app (CortexAI)\nAre you hiring for software, AI or embedded?" },
    { id: "phone", k: ["phone","phone number","contact number","mobile","mobile number","whatsapp","call","call him","telephone"],
      a: "**Phone:**\n- {PHONE}\nWant his email or LinkedIn too?" },
    { id: "email", k: ["email","mail","mail id","email id","gmail","e-mail","email address"],
      a: "**Email:**\n- {EMAIL}\nWant his phone or LinkedIn too?" },
    { id: "linkedin", k: ["linkedin","linked in","linkedin profile"],
      a: "**LinkedIn:**\n- {LI}\nWant his email or GitHub too?" },
    { id: "hire", k: ["hire him","hiring him","how to hire","hire biswajit","hire","work with him","work together","recruit him","freelance"],
      a: "Interested in working with Biswajit?\n- **Open to:** internships, entry-level roles and freelance work\n- **Email:** {EMAIL}\n- **Phone:** {PHONE}\n- **LinkedIn:** {LI}\n- **CV:** {CV}\nWhich role are you hiring for: software, AI or embedded?" },
    { id: "contact", k: ["contact","reach","connect","message","social","get in touch","talk"],
      a: "You can reach Biswajit here:\n- **Phone:** {PHONE}\n- **Email:** {EMAIL}\n- **LinkedIn:** {LI}\n- **GitHub:** {GH}" },
    { id: "cv", k: ["cv","resume","résumé","download"],
      a: "Download his CV:\n- **CV file:** {CV}\n- Also linked on the portfolio" },
    { id: "gh", k: ["github","git","repo","repository","repositories","source","code"],
      a: "His GitHub:\n- {GH}" },
    { id: "loc", k: ["where","location","city","based","live","lives","odisha","bhubaneswar","india","place"],
      a: "**Location:**\n- Based in Odisha, India\n- Studying in Bhubaneswar" },
    { id: "best", k: ["best project","favourite","favorite","strongest","top project","proud","most complex","flagship"],
      a: "The best project depends on the role:\n- **Hardware + AI:** Vehicle Black Box (IEEE Tech Spark 2.0 winner)\n- **Full-stack + AI:** CortexAI\n- **Full-stack:** RYDEX\n- **GenAI:** ResumeGenie AI\n- **Computer vision:** Rail Track Fault Detection\nWhich area interests you?" },
    { id: "regno", k: ["regno", "college regno", "college reg no", "college registration", "college registration number", "college id", "college roll number", "university regno", "registration no", "registration","registration number","regd","reg no","regd no","roll number","roll no","enrollment","enrolment","student id","university id"],
      a: "**University registration number (CUTM):**\n- 230301130003" },
    { id: "personal", k: ["age","old","birthday","married","hobby","hobbies","family","girlfriend","salary","religion","backlog","attendance","interview","interviews","percentage","marks","aadhaar","aadhar","pan card","passport","address","home address"],
      a: "I only share professional portfolio details, so I can't help with personal or ID information like that.\n- Ask me about his **projects**, **skills**, **education** or **goals**\n- For anything else, **email** him" }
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
    projects: ['Vehicle Black Box', 'CortexAI', 'RYDEX', 'ResumeGenie AI'],
    blackbox: ['Rail Track AI', 'Smart Room Automation', 'Which role fits him?'],
    cortex: ['Show me his projects', 'Authentication', 'Which role fits him?'],
    rydex: ['MultiCart', 'Vingo', 'Authentication'],
    rg: ['Dental Appointment AI', 'AI skills', 'Which role fits him?'],
    rail: ['His internship', 'Vehicle Black Box', 'Pneumonia.AI'],
    goal: ['Best project for AI roles', 'Show me his projects', 'How can I contact him?'],
    why: ['Vehicle Black Box', 'Which role fits him?', 'How can I contact him?'],
    intern: ['Rail Track AI', 'Skills & tech stack', 'How can I contact him?'],
    contact: ['Download CV', 'GitHub', 'Show me his projects'],
    hire: ['Download CV', 'Show me his projects', 'Which role fits him?'],
    ai_projects: ['CortexAI', 'ResumeGenie AI', 'Rail Track AI'],
    fullstack_projects: ['CortexAI', 'RYDEX', 'Vingo'],
    iot_projects: ['Vehicle Black Box', 'Smart Room Automation', 'Which role fits him?'],
    phone: ['Email', 'LinkedIn', 'Download CV'],
    email: ['Phone number', 'LinkedIn', 'Download CV'],
    linkedin: ['Email', 'GitHub', 'Show me his projects'],
    best: ['Vehicle Black Box', 'CortexAI', 'RYDEX', 'ResumeGenie AI']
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
      if (k.length >= 5 && t.length >= 5 && lev(t, k) <= (k.length > 6 ? 2 : 1)) return 1.5;
    }
    return 0;
  }
  function scoreEntry(n, core) {                 // best knowledge-base entry for already-normalised text
    var best = null, bs = 0;
    KB.forEach(function (e) {
      var s = 0;
      e.k.forEach(function (k) { if (k.indexOf(' ') >= 0 && n.indexOf(k) >= 0) s += 3; });
      core.forEach(function (t) {
        var top = 0;
        e.k.forEach(function (k) { if (k.indexOf(' ') < 0) { var sc = tokScore(t, k); if (sc) top = Math.max(top, sc + Math.min(k.length, 12) / 100); } });   // longer, more specific keywords win ties
        s += top;
      });
      if (s > bs) { bs = s; best = e; }
    });
    return best;
  }
  var SPEC = { blackbox: 1, rydex: 1, rg: 1, rail: 1, cortex: 1, vingo: 1, mc: 1, vc: 1, dental: 1, agri: 1, pneu: 1, room: 1, robot: 1, nm: 1, csi: 1, best: 1, goal: 1, why: 1, hire: 1 };
  var CATS = [
    { id: 'iot_projects', w: ['iot', 'embedded', 'hardware', 'esp32', 'arduino', 'pcb', 'robotics', 'electronics'] },
    { id: 'fullstack_projects', w: ['fullstack', 'web', 'mern', 'react', 'nextjs', 'website', 'frontend', 'backend'] },
    { id: 'ai_projects', w: ['ai', 'ml', 'genai', 'llm', 'machine', 'deep', 'vision'] }
  ];
  function isProj(t) { return tokScore(t, 'projects') > 0 || tokScore(t, 'project') > 0; }
  function catProject(n) {                       // "all ai project", "fullstack projects" (typos allowed)
    var toks = n.replace(/full[\s-]+stack/g, 'fullstack').split(' ').filter(Boolean);
    if (!toks.some(isProj)) return null;
    for (var i = 0; i < CATS.length; i++) {
      var hit = toks.some(function (t) { return CATS[i].w.some(function (w) { return tokScore(t, w) > 0; }); });
      if (hit) return CATS[i].id;
    }
    return null;
  }
  function bestEntry(q) {
    var n = norm(q);
    var core = n.split(' ').filter(function (t) { return t && STOP.indexOf(t) < 0 && VAGUE.indexOf(t) < 0; });
    var noProj = core.filter(function (t) { return !isProj(t); });
    var b = (noProj.length && noProj.length < core.length && scoreEntry(noProj.join(' '), noProj)) || scoreEntry(n, core);
    if (b && SPEC[b.id]) return b;               // a specific project / topic was named
    var cp = catProject(n);
    return cp ? byId[cp] : b;
  }
  function fill(t) { return String(t).replace(/\{PHONE\}/g, CFG.phone).replace(/\{EMAIL\}/g, EMAIL).replace(/\{LI\}/g, LI).replace(/\{GH\}/g, G).replace(/\{CV\}/g, CFG.cv); }
  function offlineReply(q) {
    var toks = norm(q).split(' ').filter(Boolean);
    var core = toks.filter(function (t) { return STOP.indexOf(t) < 0; });
    var vague = toks.some(function (t) { return VAGUE.indexOf(t) >= 0; }) &&
                core.every(function (t) { return VAGUE.indexOf(t) >= 0; });
    if (vague) { var le = byId[lastId]; return fill((le && le.m) || byId.projects.m); }   // "details" / "tell me more"
    var best = bestEntry(q);
    if (best) {
      var again = best.id === lastId && best.m;  // asked the same thing twice: give the extra detail
      lastId = best.id;
      return fill(again ? best.m : best.a);
    }
    return 'I may not have that detail, but I can help with:\n- **Projects**\n- **Skills**\n- **Education** and **internship**\n- **Goals** and **contact** info\nWhich one would you like?';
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
    '#bwc .bwcM ul,#bwc .bwcM ol{margin:.4em 0;padding-left:1.35em;list-style-position:outside}#bwc .bwcM ul{list-style-type:disc}#bwc .bwcM ol{list-style-type:decimal}#bwc .bwcM li{display:list-item;margin:.45em 0;padding-left:.15em;line-height:1.5}#bwc .bwcM li::marker{color:#00f260;font-weight:700}',
    '.bwcM ul,.bwcM ol{margin:.3em 0;padding-left:1.2em}.bwcM p{margin:0}.bwcM p+p,.bwcM p+ul,.bwcM ul+p,.bwcM p+ol,.bwcM ol+p{margin-top:.5em}',
    '.bwcTyp{display:flex;gap:4px;padding:13px 15px}.bwcTyp i{width:7px;height:7px;border-radius:50%;background:var(--mut);animation:bwcDot 1.2s infinite}',
    '.bwcTyp i:nth-child(2){animation-delay:.15s}.bwcTyp i:nth-child(3){animation-delay:.3s}',
    '@keyframes bwcDot{0%,60%,100%{transform:none;opacity:.4}30%{transform:translateY(-4px);opacity:1}}',
    '#bwcChips{flex:none;display:flex;flex-wrap:wrap;gap:8px;padding:0 14px 10px}',
    '#bwcChips button{border:1px solid rgba(0,242,96,.35);background:rgba(0,242,96,.06);color:#c9ffe0;border-radius:99px;padding:8px 13px;font-size:13px;cursor:pointer;min-height:36px;-webkit-tap-highlight-color:transparent;transition:.15s}',
    '#bwcChips button:hover{background:rgba(0,242,96,.16)}',
    '#bwcForm{flex:none;display:flex;align-items:flex-end;gap:8px;padding:10px 12px;padding-bottom:max(10px,env(safe-area-inset-bottom));border-top:1px solid var(--line);background:#0b1118}',
    '#bwcIn{flex:1;min-width:0;resize:none;border:1px solid var(--line);background:#0f1620;color:var(--fg);border-radius:14px;padding:11px 13px;font-size:16px;line-height:1.35;font-family:inherit;max-height:110px;outline:none;-webkit-appearance:none;scrollbar-width:none}',
    '#bwcIn::-webkit-scrollbar{display:none}',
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
    scrollDown(); setTimeout(scrollDown, 80);   // chips shrink the message area, so keep the last answer fully in view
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
