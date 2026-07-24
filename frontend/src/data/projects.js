export const projects = [
  {
    tag: "ENTRY 02.01",
    slug: "crowdsafe-nexus",
    name: "CrowdSafe Nexus",
    tagline: "AI-powered crowd monitoring & density platform",
    team: false,
    overview:
      "Real-time computer vision system that detects people, calculates crowd density across custom zones, and alerts operators to overcrowding risks before safety limits are breached.",
    features: [
      "Real-time detection using YOLOv8 computer vision pipeline",
      "Zone-wise crowd density analysis & spatial heat-mapping",
      "Automated multi-level risk classification & alert triggers",
      "Live Streamlit operator dashboard backed by Firebase"
    ],
    challenges:
      "Achieving stable frame rates and smooth density metrics under varying camera angles required optimizing the inference pipeline and time-averaging frame analytics.",
    contribution:
      "Built solo end-to-end — trained YOLOv8 model, Firebase real-time sync, and operator dashboard UI.",
    stack: ["Python", "YOLOv8", "OpenCV", "Streamlit", "Firebase"],
    github: "https://github.com/Vidant92/CROWD-SAFE",
    live: null,
    imagePath: "/images/projects/crowdsafe-nexus.png",
    imageNote: "Dashboard screenshot · 1600×1000 recommended"
  },
  {
    tag: "ENTRY 02.02",
    slug: "deep-packet-inspection-engine",
    name: "Deep Packet Inspection Engine",
    tagline: "Layer 7 network traffic engine in Java",
    team: false,
    overview:
      "High-throughput Java packet inspection engine parsing raw PCAP traffic to identify Layer 7 applications via HTTP Host headers and TLS SNI, paired with a dynamic firewall.",
    features: [
      "Layer 7 application identification via HTTP Host & TLS SNI parsing",
      "Multi-threaded non-blocking packet processing pipeline",
      "Dynamic rule-based application firewall",
      "Real-time traffic analytics and bandwidth reporting"
    ],
    challenges:
      "Maintaining high packet throughput while applying firewall rules concurrently without causing pipeline stalls or memory spikes.",
    contribution:
      "Built solo — PCAP parsing logic, multi-threaded worker architecture, and rule-matching firewall engine.",
    stack: ["Java", "PCAP", "Multithreading", "Computer Networks", "Maven"],
    github: "https://github.com/Vidant92/Deep-Packet-Ins",
    live: null,
    imagePath: "/images/projects/deep-packet-inspection.png",
    imageNote: "Terminal / traffic-log screenshot · 1600×1000 recommended"
  },
  {
    tag: "ENTRY 02.03",
    slug: "medconnect",
    name: "MedConnect",
    tagline: "Medicine donation & hospital–NGO platform",
    team: false,
    overview:
      "Full-stack medical logistics platform connecting donors, hospitals, and NGOs, featuring automated AI document analysis for rapid medicine verification.",
    features: [
      "Role-based authentication & access control (Donors, Hospitals, NGOs)",
      "Automated medical report analyzer using Tesseract OCR + Gemini AI",
      "Cloudinary-backed secure document verification flow",
      "Razorpay payment gateway integration for monetary donations"
    ],
    challenges:
      "Managing multi-role state security while keeping OCR document analysis fast and responsive during live verification.",
    contribution:
      "Built full stack — JWT role authentication, OCR/Gemini document parser, Cloudinary storage, and Razorpay integration.",
    stack: ["MERN", "JWT", "Gemini AI", "OCR", "Cloudinary", "Razorpay"],
    github: "https://github.com/Vidant92/MED-CONNECT",
    live: "https://medconnect-inky.vercel.app/",
    imagePath: "/images/projects/medconnect.png",
    imageNote: "Landing page screenshot · 1600×1000 recommended"
  },
  {
    tag: "ENTRY 02.04",
    slug: "truthlens",
    name: "TruthLens",
    tagline: "Multimodal AI forensic fact-checking engine",
    team: true,
    teamNote:
      "Built with a team at SRM Hackathon (AI Against Misinformation). Focused on detection algorithms and multilingual pipeline integration.",
    overview:
      "AI forensic fact-checking platform built for SRM Hackathon to detect deepfakes, manipulated media, and fake claims across text, image, audio, and video in 3 languages.",
    features: [
      "Multimodal analysis across text claims, images, audio, and video",
      "Multilingual processing supporting English, Hindi, and Tamil",
      "Forensic signal extraction for deepfake & media authenticity scoring",
      "Interactive report dashboard with explainable credibility metrics"
    ],
    challenges:
      "Delivering fast forensic scoring across 3 languages and 4 modalities within tight hackathon time constraints.",
    contribution:
      "Engineered the core detection/verification pipeline and integrated the multilingual NLP classification layer.",
    stack: ["Python", "AI/ML", "NLP", "Deepfake Detection", "Multilingual NLP"],
    github: "https://github.com/Vidant92/TruthLens--SRM-HACKATHON-",
    live: null,
    imagePath: "/images/projects/truthlens.png",
    imageNote: "Dashboard / report screenshot · 1600×1000 recommended"
  },
  {
    tag: "ENTRY 02.05",
    slug: "ai-diet-planner",
    name: "AI Diet Planner",
    tagline: "Gemini-powered personalized diet & workout engine",
    team: false,
    overview:
      "Full-stack web application leveraging Google's Gemini AI to compute metabolic benchmarks (BMI/BMR) and generate tailored 7-day nutrition & workout routines.",
    features: [
      "BMI & BMR daily calorie calculation engine",
      "AI-generated personalized 7-day meal plans via Gemini API",
      "Targeted workout routines paired with daily calorie goals",
      "Meal-level macro breakdowns & exportable diet history"
    ],
    challenges:
      "Structuring prompt constraints to ensure Gemini API returned mathematically precise, goal-compliant nutrition outputs consistently.",
    contribution:
      "Built solo — Node/Express API, MongoDB schema, Gemini prompt engine, and React frontend.",
    stack: ["React", "Vite", "Node.js", "Express.js", "MongoDB", "Gemini AI", "Tailwind CSS"],
    github: "https://github.com/Vidant92/Diet-planner-",
    live: null,
    imagePath: "/images/projects/ai-diet-planner.png",
    imageNote: "App screenshot (diet plan view) · 1600×1000 recommended"
  },
  {
    tag: "ENTRY 02.06",
    slug: "smart-parking-management-system",
    name: "Smart Parking Management System",
    tagline: "JDBC-backed parking allocation system",
    team: false,
    overview:
      "Relational parking lot management system with a Java backend and web interface for real-time slot allocation, entry/exit logging, and automated billing.",
    features: [
      "Real-time slot allocation and occupancy tracking",
      "Automated entry/exit timestamping & fee calculation",
      "Relational JDBC database architecture for ACID transactions",
      "Clean operator web interface for facility management"
    ],
    challenges:
      "Ensuring slot state consistency across concurrent vehicle check-ins while calculating tiered parking duration fees accurately.",
    contribution:
      "Built solo — Java backend, JDBC data persistence layer, and operator web UI.",
    stack: ["Java", "JDBC", "SQL", "Web Frontend"],
    github: "https://github.com/Vidant92/java-jdbc",
    live: null,
    imagePath: "/images/projects/smart-parking.png",
    imageNote: "App screenshot · 1600×1000 recommended"
  }
];
