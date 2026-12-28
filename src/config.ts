// About
import snowImage from "./assets/snow.jpg";
import climbingImage from "./assets/climbing.jpg";
import tahoeImage from "./assets/tahoe.jpg";
import challengerImage from "./assets/challenger.png";
import vegasMonorailImage from "./assets/vegas-monorail.jpg";
import tftTournamentImage from "./assets/tft-tournament.jpg";

// Projects
import pathTracerImage from "./assets/path-tracer.png";
import toonHorseImage from "./assets/toon-horse.png";
import tibetanMonasteryImage from "./assets/tibetan-monastery.jpg";
import daoTFTImage from "./assets/dao-tft.png";
import fabricClusteringImage from "./assets/fabric-composition-clustering.png";
import miniMinecraftImage from "./assets/mini-minecraft.png";
import youtubeAnalysisImage from "./assets/youtube-analysis.png";
import rolldownTrainerImage from "./assets/rolldown-trainer.png";
import pitWallImage from "./assets/pit-wall.png";
import lolAccountIntegrityImage from "./assets/lol-account-integrity.png";

// Work
import interSystemsImage from "./assets/intersystems.svg";
import amazonImage from "./assets/amazon.svg"

// Education
import uChicagoImage from "./assets/uchicago.png";
import uPennImage from "./assets/upenn.png";



export const siteConfig = {
  // Add more photos to src/assets, import them above, and list them here.
  // The left/right arrows appear when there is more than one.
  profileImages: [vegasMonorailImage, climbingImage, tahoeImage, tftTournamentImage, snowImage, challengerImage],
  name: "Eddie Huang",
  title: "Applied Data Science @ UChicago\nComputer Graphics @ UPenn\nQD Engineer @ InterSystems",
  description: "Portfolio website of Eddie Huang",
  accentColor: "#a8791a",
  social: {
    email: "eddieh@uchicago.edu",
    linkedin: "https://linkedin.com/in/eddiehuang8045",
    github: "https://github.com/EddieH80",
    // Resume located at public/resume.pdf
    resume: "/EddieHuang-Resume.pdf",
  },
  aboutMe:
    "Thanks for stopping by!\n\nI’m a graduate student in the University of Chicago’s Master’s in Applied Data Science program, where I focus on turning real-world data into tools that help people make better decisions. " + 
    "I have a background in computer graphics from my undergraduate degree at the University of Pennsylvania, as well as experience working with electronic health record (EHR) data and healthcare interoperability software from my past role at InterSystems.\n\n" +
    "Outside of school and work, I have interests in bouldering, fashion, beatboxing, running, and competitive e-sports. Feel free to connect through the links above!",
  skills: ["Python", "SQL", "C++", "TypeScript", "JavaScript", "Java", "Claude Code", "PyTorch", "scikit-learn", "LightGBM", "Hugging Face", "LoRA", "pandas", "NumPy", "matplotlib", "React", "FastAPI", "Streamlit", "OpenGL/WebGL", "GLSL", "Houdini", "AWS", "Docker", "CI/CD", "Linux", "Git", "Perforce"],
  // Number of projects shown before the "Show more" button
  maxProjectsShown: 4,
  // Each project can have a github and/or demo link; a button is shown for each one set
  projects: [
    {
      name: "Pit Wall: F1 Race Strategy Dashboard",
      description:
        "Formula 1 dashboard on an AWS data pipeline with podium predictions, pit-stop plans, and race replays. " +
        "Completed in a team of four.",
      github: "https://github.com/jinwoo1015/f1-pit-wall",
      demo: "https://jinwoo1015.github.io/f1-pit-wall/",
      skills: ["Python", "AWS", "MySQL", "LightGBM", "Data Pipeline", "FastAPI", "React"],
      tags: ["Data Science", "Web Development"],
      image: pitWallImage,
    },
    {
      name: "Dao TFT",
      description:
        "Decision engine for the game Teamfight Tactics (TFT) to help players with real-time strategy based on their current game state.",
      github: "https://github.com/EddieH80/dao-tft",
      demo: "https://dao-tft.vercel.app/",
      skills: ["Python", "PyTorch", "Hugging Face", "TypeScript", "WebGPU", "React", "Next.js", "Optimization", "Data Pipeline", "CI/CD"],
      tags: ["Web Development", "Data Science"],
      image: daoTFTImage,
    },
    {
      name: "Procedural Toon Horse Generator",
      description:
        "WebGL non-photorealistic renderer for horses, inspired by the ink paintings of Xu Beihong.",
      github: "https://github.com/EddieH80/final-project",
      demo: "https://eddieh80.github.io/final-project/",
      skills: ["TypeScript", "WebGL", "Raymarching", "SDFs", "Non-Photorealistic Rendering"],
      tags: ["Computer Graphics", "Web Development"],
      image: toonHorseImage
    },
    {
      name: "Clothing Product Data Analysis",
      description:
        "Pipeline integrating and analyzing clothing product data to compare materials and pricing across brands.",
      github: "https://github.com/EddieH80/fabric-composition-clustering",
      skills: ["Python", "scikit-learn", "pandas", "API Integration", "K-Means Clustering", "Random Forest"],
      tags: ["Data Science"],
      image: fabricClusteringImage,
    },
    {
      name: "Mini Minecraft",
      description:
        "Recreation of core procedural generation and player mechanics from the game Minecraft. " +
        "Completed in a team of three.",
      demo: "https://vimeo.com/489007178?share=copy&fl=cl&fe=ci#t=49.996",
      skills: ["C++", "OpenGL", "Procedural Generation", "Noise Functions", "L-Systems"],
      tags: ["Computer Graphics"],
      image: miniMinecraftImage,
    },
    {
      name: "LoL Account Integrity Checker",
      description:
        "Detection system that flags when someone else may be playing on a League of Legends account, based on in-game habits.",
      github: "https://github.com/EddieH80/league-account-integrity",
      demo: "https://league-account-integrity.streamlit.app/",
      skills: ["Python", "LightGBM", "pandas", "Streamlit", "Change-Point Detection", "Feature Engineering"],
      tags: ["Data Science"],
      image: lolAccountIntegrityImage,
    },
    {
      name: "Monte Carlo Path Tracer",
      description:
        "C++ renderer built by extending a basic ray tracer, following Physically Based Rendering: From Theory to Implementation. Simulates global illumination with importance sampling, specular reflection, and depth of field.",
      github: "https://github.com/EddieH80/pathtracer",
      skills: ["C++", "Path Tracing", "Linear Algebra", "Importance Sampling", "Monte Carlo Integration", "BVH"],
      tags: ["Computer Graphics"],
      image: pathTracerImage,
    },
    {
      name: "TFT Rolldown Trainer",
      description:
        "Web-based practice tool environment for the game Teamfight Tactics (TFT) to help players exercise the rolldown mechanic.",
      github: "https://github.com/EddieH80/tft-rolldown-app",
      demo: "https://eddieh80.github.io/tft-rolldown-app/",
      skills: ["JavaScript", "HTML/CSS", "Probability Simulation", "Product Requirements"],
      tags: ["Web Development"],
      image: rolldownTrainerImage,
    },
    {
      name: "Procedural Tibetan Monastery Generator",
      description:
        "Houdini Digital Asset that uses L-systems and VEX scripting to generate stylistically consistent variations of Tibetan Buddhist-inspired architecture for games and films.",
      github: "https://github.com/EddieH80/dmd_senior_project",
      skills: ["Houdini", "VEX", "Procedural Generation", "L-Systems", "Point Clouds"],
      tags: ["Computer Graphics"],
      image: tibetanMonasteryImage,
    },
    {
      name: "YouTube Video Data Analysis",
      description: "Analysis of a 2021 YouTube video dataset to determine what features made videos trend. " + 
      "Completed in a team of two.",
      demo: "https://colab.research.google.com/drive/13VedlC1Lxt6D0H9HMBCcMIhrlP0AJqyY",
      skills: ["Python", "PyTorch", "scikit-learn", "CNN", "PCA", "Regularized Regression"],
      tags: ["Data Science"],
      image: youtubeAnalysisImage,
    },
  ],
  experience: [
    {
      company: "InterSystems",
      title: "Quality Development Engineer",
      dateRange: "Jul 2022 - Feb 2025",
      bullets: [
        "Built and optimized automated testing pipelines with Python scripts, relational databases, and analytical email reports, cutting regression testing time by 25% and increasing coverage with over 100 test suites",
        "Created data integrity tests that ran concurrent database updates during live migrations of over 10,000 synthetic healthcare records to new data models, catching 2 release-blocking bugs",
        "Analyzed archived test results and build data to separate flaky tests from real regressions and trace failures to root causes, saving development teams 5 hours of debugging each week",
        "Validated the first release of Bulk FHIR export, an interoperability feature for moving large volumes of patient data between healthcare systems, including async transfers, OAuth2, and REST endpoints",
        "Maintained 10+ Confluence pages on internal testing frameworks, improving cross-team communication and reducing new-hire onboarding time"
      ],
      image: interSystemsImage,
      imageBackground: "#f8f8f8",
    },
    {
      company: "University of Pennsylvania",
      title: "House Manager",
      dateRange: "Aug 2019 - May 2020",
      bullets: [
        "Served at the front-desk in the house office, registering residents for events and connecting them with dormitory resources and services",
        "Collaborated with the house coordinator and other managers to plan and run community events for students"
      ],
      image: uPennImage,
      imageBackground: "#081858",
    },
    {
      company: "Amazon",
      title: "Fulfillment Associate",
      dateRange: "Jun 2019 - Jul 2019",
      bullets: [
        "Picked and prepared customer orders for packaging, exceeding expected quotas for 80% of days",
        "Cross-trained in various departments during peak hours, managing product and tote distribution for multiple floors"
      ],
      image: amazonImage,
      imageBackground: "#ff6201",
    },
  ],
  education: [
    {
      school: "University of Chicago",
      degree: "Master of Science (MS) in Applied Data Science",
      startDate: "Sep 2026",
      endDate: "Dec 2027",
      expected: true,
      achievements: ["The Data Science Institute Scholarship"],
      image: uChicagoImage,
      imageBackground: "#780808",
    },
    {
      school: "University of Pennsylvania",
      degree: "Bachelor of Science in Engineering (BSE) in Computer Graphics",
      startDate: "Aug 2018",
      endDate: "May 2022",
      achievements: [
        "Magna Cum Laude",
        "Dean's List (May 2019)",
        "Minors in Mathematics and Fine Arts",
        "PennYo A Cappella, Penn Club Swimming",
      ],
      image: uPennImage,
      imageBackground: "#081858",
    },
  ],
};
