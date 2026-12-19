// Supplied project descriptions. Papers and publication results live in projects.js.
export const projectUniverse = [
  {
    id: "hackathon-projects",
    chapter: "01",
    theme: "Build",
    name: "Hackathon Projects",
    projects: [
      {
        id: "lumina",
        icon: "investigate",
        name: "Lumina Scholarships",
        tagline: "Verified scholarships for Indonesian students.",
        previewLabel: "Mobile preview",
        image: {
          src: "/images/lumina-cover.png",
          alt: "Lumina Android screens showing verified scholarship listings and an on-device answer about application requirements.",
          width: 1800,
          height: 1200,
          caption: "Build Hybrid AI 2026 · Android app preview",
        },
        flow: ["Find scholarships", "Check eligibility", "Save and track deadlines"],
        description:
          "Lumina is a free Android app built with Flutter and Firebase that helps Indonesian students find scholarships verified against official sources. Its assistant explains eligibility using Gemini Nano 4 on supported phones and can fall back to cloud AI with the student's permission. As project lead, I planned sprints, reviewed pull requests, and coordinated Android testing and submission.",
        href: "https://github.com/geraldadli/lumina-scholarships",
        actionLabel: "View source on GitHub",
      },
    ],
  },
  {
    id: "computer-festival",
    chapter: "02",
    theme: "Show",
    name: "Computer Festival",
    projects: [
      {
        id: "civic-eye",
        video: "/videos/civiceye-commercial.mp4",
        poster: "/videos/civiceye-poster.jpg",
        award: {
          photo: "/images/civiceye-award.jpeg",
          title: "Best Commercial Potential",
          event: "Computer Science Festival 2026",
          alt: "CivicEye team with their trophy and Best Commercial Potential award at Computer Science Festival 2026.",
        },
        icon: "city",
        name: "CivicEye",
        tagline: "Report local problems.",
        flow: ["Report", "Staff action", "Proof", "Reward"],
        description:
          "Residents report problems, staff handle cleanups, and participants earn rewards.",
        href: "https://civic-eye-azure.vercel.app/",
      },
      {
        id: "sentiment-market",
        video: "/videos/sentiment-analysis.mp4",
        poster: "/videos/sentiment-analysis-poster.jpg",
        icon: "trend",
        name: "Sentiment Market Analysis",
        tagline: "Analyze financial tweets.",
        previews: {
          mobile: {
            image: "/images/previews/sentiment-mobile.webp",
            alt: "The sentiment analyzer on a phone, with the Single Tweet form stacked above the empty prediction panel.",
            width: 390,
            height: 1024,
          },
          web: {
            image: "/images/previews/sentiment-web.webp",
            alt: "The sentiment analyzer on desktop, with a demo video beside the empty Single Tweet form and validation metrics above.",
            width: 1280,
            height: 853,
          },
        },
        flow: ["Financial text", "DistilBERT", "Sentiment"],
        description:
          "Classifies financial tweets as Bullish, Bearish, or Neutral, with confidence scores and single or batch analysis.",
        href: "https://twitter-sentiment-nlp-tfidf.streamlit.app/",
      },
      {
        id: "bone-fracture",
        video: "/videos/bone-fracture.mp4",
        poster: "/videos/bone-fracture-poster.jpg",
        icon: "scan",
        name: "Bone Fracture",
        tagline: "Predict fractures from X-rays.",
        flow: ["X-ray", "Visual features", "Random Forest prediction"],
        description:
          "Extracts 42 image features and uses Random Forest to predict fractures. Shows each processing step and the prediction.",
        href: "https://bone-fracture-detection4.streamlit.app/",
      },
    ],
  },
  {
    id: "course-projects",
    chapter: "03",
    theme: "Learn",
    name: "Course Projects",
    projects: [
      {
        id: "ai-corti",
        icon: "pulse",
        name: "AI Corti",
        tagline: "Classify stress from body signals.",
        flow: ["Heartbeat & skin sweat", "Stress classification"],
        description:
          "Built for the Deep Learning course. Classifies stress using heartbeat and skin sweat signals.",
        href: "https://ai-corti.streamlit.app/",
      },
      {
        id: "emotion-recognition",
        icon: "waveform",
        name: "Emotion Recognition",
        tagline: "Recognize emotions in speech.",
        flow: ["Speech", "Model", "Emotion"],
        description:
          "Built for the Speech Recognition course. Classifies emotions in speech and shows the results with animations.",
        href: "https://github.com/geraldadli/speech-emotion-recognition",
        actionLabel: "View source on GitHub",
      },
      {
        id: "superhoop",
        icon: "hoop",
        name: "Superhoop",
        tagline: "Track basketball scores.",
        flow: ["Sense", "Score", "Display"],
        description:
          "Built for the Embedded System course. Uses Arduino sensors to track scores on a website, with sounds and animations.",
        href: "https://github.com/MakiKainan/superhoop",
        actionLabel: "View source on GitHub",
      },
      {
        id: "slops",
        icon: "sticker",
        name: "SLOPS Sticker Booth",
        tagline: "Design your own stickers.",
        previewLabel: "Project screenshot",
        image: {
          src: "/images/slops-sticker-booth.png",
          alt: "SLOPS sticker editor showing a pink typography preview beside text and font controls.",
          width: 1891,
          height: 861,
          caption: "Venture Creation · Project preview",
        },
        flow: ["Enter text", "Choose a style", "Pick a shape", "Export PNG"],
        description:
          "Built for Venture Creation. A local sticker booth where visitors choose text, fonts, accessible colors, and die-cut shapes, then export high-resolution, print-ready PNGs.",
      },
    ],
  },
  {
    id: "dream-projects",
    chapter: "04",
    theme: "Dream",
    name: "Dream Projects",
    projects: [
      {
        id: "owi-detector",
        icon: "investigate",
        name: "Owi Detector",
        tagline: "Study social media comments.",
        flow: ["Collect", "Label", "Investigate"],
        description:
          "Studies opinions and behavior using social media comments, their context, and labels reviewed by people.",
        foundation: "Comment collection and labeling.",
        outlook:
          "Test and validate detection. An opinion alone does not prove buzzer activity.",
        href: "https://owi-seven.vercel.app/",
      },
    ],
  },
  {
    id: "hobby-projects",
    chapter: "05",
    theme: "Create",
    name: "Hobby Projects",
    projects: [
      {
        id: "jakarta-days",
        icon: "gamepad",
        name: "Jakarta Days",
        tagline: "A campus-life adventure in Indonesia.",
        trailer: {
          embed: "https://www.youtube-nocookie.com/embed/-dCZXOt8rn0",
          href: "https://youtu.be/-dCZXOt8rn0",
        },
        flow: ["Explore campus", "Attend classes", "Meet friends"],
        description:
          "Jakarta Days is a solo-developed 3D campus-life adventure set in Indonesia. Step into Sarah's university days: find your way around campus, attend classes, get to know your friends, and decide how to spend the time between activities.",
        href: "https://geraldadli.itch.io/jakarta-days",
        actionLabel: "View game",
      },
    ],
  },
];
