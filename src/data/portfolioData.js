export const portfolioData = {
  personalInfo: {
    name: "Abhishek Yadav",
    fullName: "Abhishek Yadav",
    title: "Java Full Stack Developer",
    tagline: "Building scalable web applications with Java, Spring Boot, React and Modern Web Technologies.",
    availability: "Available for Full-time Roles",
    resumeUrl: "https://drive.google.com/file/d/1zQIK_BQL6J5BbkNkFpT8qzD6P9E2RpuF/view?usp=drivesdk",
    profileImg: "https://drive.google.com/file/d/1dknHZOw0wAXs-Qt01-K3NBuPbhil9VMf/view",
    directProfileImg: "https://drive.google.com/uc?export=view&id=1dknHZOw0wAXs-Qt01-K3NBuPbhil9VMf",
    socials: {
      linkedin: "https://www.linkedin.com/in/abhishek-yadav-49402b262",
      github: "https://github.com/Abhishek0745",
      leetcode: "https://leetcode.com/u/abhishekyadav0745/",
      gfg: "https://www.geeksforgeeks.org/profile/abhishekez4t",
      email: "abhishekyadav8462@gmail.com",
    },
    location: "Bhopal, Madhya Pradesh",
  },
  stats: [
    { label: "LeetCode Profile", value: "Live", suffix: "Problem Solver" },
    { label: "GeeksforGeeks Profile", value: "Active", suffix: "DSA Practice" },
    { label: "Projects Completed", value: "3+", suffix: "Full Stack Apps" },
    { label: "Academic Batch", value: "2027", suffix: "B.Tech CSE" }
  ],
  about: {
    description: "I am a passionate Java Full Stack Developer with a solid foundation in Computer Science and Engineering. Deeply interested in backend architecture, building highly performant APIs, and solving algorithmic problems. As a dedicated DSA enthusiast, I enjoy tackling complex challenges and designing clean, reusable software components.",
    education: [
      {
        institution: "Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal",
        degree: "B.Tech in Computer Science Engineering",
        duration: "2023 - 2027",
        status: "Currently Pursuing",
        grade: "CGPA: 7.68",
        details: "Focusing on Software Engineering, Database Management Systems, Computer Networks, and Operating Systems."
      }
    ],
    journey: [
      {
        title: "Starting the Journey",
        duration: "2023",
        description: "Introduced to Core Java, Object-Oriented Programming, and the fundamentals of web design (HTML, CSS, JavaScript). Started writing first applications and solving introductory programming questions."
      },
      {
        title: "DSA and Backend Fundamentals",
        duration: "2023 - 2024",
        description: "Deep-dived into Data Structures and Algorithms in Java. Learned Database design concepts, JDBC, JEE, and advanced SQL querying. Developed a strong problem-solving mindset on LeetCode and GeeksforGeeks."
      },
      {
        title: "Frameworks and Modern Stack",
        duration: "2024",
        description: "Mastered Spring Boot, Spring Security, JPA/Hibernate, and React.js. Began building secure full stack applications with REST APIs, JWT tokens, and modular components."
      },
      {
        title: "Advanced Engineering and Projects",
        duration: "2024 - Present",
        description: "Focused on system scalability, clean coding principles, API testing with Postman, and deploying full stack solutions."
      }
    ],
    experience: [
      {
        role: "Java Full Stack Developer (Academic Projects)",
        company: "Self-paced and Guided Labs",
        duration: "2024 - Present",
        description: "Designed, built, and deployed three major full-stack systems. Implemented secure REST APIs, reactive frontends, and robust schemas. Used Git/GitHub for version control and Postman for endpoints verification."
      }
    ],
    hackathons: [
      {
        name: "Tech Sangam Hackathon",
        organizer: "MIT Pune",
        result: "Finalist – Smart City Track",
        duration: "Jun 2025",
        description: "Worked on frontend development using HTML, CSS, Bootstrap and JavaScript. Collaborated with backend team for real-time data integration."
      },
      {
        name: "Technocrats Innovation Challenge 2K26",
        organizer: "TIT bhopal",
        result: "Participant",
        duration: "April 2026",
        description: "Developed a healthcare-based solution addressing real-world medical challenges. Worked on backend development and collaborated with team for frontend-backend integration."
      }
    ],
    certifications: [
      {
        name: "Java Full Stack / C / C++ / Spring Boot",
        issuer: "Sharma Computer Academy",
        icon: "💻"
      },
      {
        name: "Fundamentals of OOP",
        issuer: "NPTEL – IIT Roorkee",
        icon: "🎓"
      },
      {
        name: "Internet of Things (IoT)",
        issuer: "NPTEL – IIT Kharagpur",
        icon: "🔌"
      },
      {
        name: "Programming in Java",
        issuer: "NPTEL – IIT Kharagpur",
        icon: "☕"
      },
      {
        name: "Data Visualization Job Simulation",
        issuer: "Tata Group – Forage",
        icon: "📊"
      }
    ]
  },
  skills: {
    backend: [
      { name: "Java" }, { name: "Spring Boot" }, { name: "Spring Security" },
      { name: "Spring Data JPA" }, { name: "JDBC" }, { name: "JEE" }, { name: "REST APIs" }
    ],
    frontend: [
      { name: "React" }, { name: "JavaScript" }, { name: "HTML" },
      { name: "CSS" }, { name: "Tailwind CSS" }, { name: "Bootstrap" }
    ],
    database: [
      { name: "MySQL" }, { name: "Oracle" }, { name: "Firebase" }
    ],
    tools: [
      { name: "Git" }, { name: "GitHub" }, { name: "Postman" },
      { name: "Maven" }, { name: "STS" }, { name: "IntelliJ" }, { name: "VS Code" }
    ],
    concepts: [
      { name: "OOP" }, { name: "DBMS" }, { name: "Operating System" },
      { name: "Computer Networks" }, { name: "Data Structures" }, { name: "Algorithms" }
    ]
  },
  projects: [
    {
      id: "hiresense-ai",
      title: "HireSense AI",
      category: "Full Stack",
      description: "An AI-powered job filtering platform engineered to help job seekers discover matching career opportunities quickly and efficiently by parsing and screening details dynamically.",
      tech: ["Java", "JDBC", "JEE (Servlets & JSP)", "MySQL", "Bootstrap", "JavaScript", "HTML", "CSS", "Apache Tomcat"],
      features: ["Smart Job Filtering", "User Authentication", "Database Driven", "Responsive UI"],
      demoUrl: "https://github.com/Abhishek0745",
      githubUrl: "https://github.com/Abhishek0745"
    },
    {
      id: "votezy",
      title: "Votezy",
      category: "Backend Focus",
      description: "A secure and transparent Online Voting System that guarantees election integrity, utilizing state-of-the-art authentication protocols.",
      tech: ["Spring Boot", "Spring Security", "Spring Data JPA", "JWT", "MySQL", "Thymeleaf", "Maven", "Hibernate"],
      features: ["Role Based Authentication", "Secure Voting", "Admin Dashboard", "Election Management"],
      demoUrl: "https://votzey-frontend.vercel.app/",
      githubUrl: "https://github.com/Abhishek0745"
    },
    {
      id: "apnidukaan",
      title: "ApniDukaan",
      category: "Full Stack",
      description: "A full-scale, feature-rich E-Commerce Application featuring a decoupled Spring Boot backend architecture and a responsive React frontend dashboard.",
      tech: ["Spring Boot", "Spring Security", "Spring Data JPA", "MySQL", "React", "JavaScript", "HTML", "CSS", "Maven", "REST API"],
      features: ["Product Management", "Cart System", "Order Management", "User Authentication"],
      demoUrl: "https://github.com/Abhishek0745",
      githubUrl: "https://github.com/Abhishek0745"
    }
  ],
  codingProfiles: {
    leetcode: {
      username: "abhishekyadav0745",
      profileUrl: "https://leetcode.com/u/abhishekyadav0745/"
    },
    gfg: {
      username: "abhisheky09451",
      profileUrl: "https://www.geeksforgeeks.org/profile/abhisheky09451",
      institute: "RGPV BHOPAL",
      languagesUsed: "Java",
      totalProblemsSolved: 147,
      codingScore: 501,
      rank: "51 (Institute Rank)",
      streak: "Active",
      badge: "DSA Practice Profile"
    },
    takeuforward: {
      profileUrl: "https://takeuforward.org/profile/abhishek0745",
      sheetUrl: "https://takeuforward.org/dsa/strivers-a2z-sheet-learn-dsa-a-to-z",
      totalTopics: 16,
      totalProblems: 160,
      overallScore: "Following A2Z DSA Sheet",
      badge: "A2Z DSA Learner"
    }
  },
  achievements: [
    {
      title: "Tech Sangam Hackathon – Finalist",
      issuer: "MIT Pune",
      date: "Jun 2025",
      description: "Finalist in the Tech Sangam Hackathon (Smart City track), building a working solution with real-time data integration.",
      badge: "Finalist"
    },
    {
      title: "Technocrats Innovation Challenge 2K26",
      issuer: "TIT Bhopal",
      date: "April 2026",
      description: "Developed a healthcare-based solution addressing real-world medical challenges with backend development.",
      badge: "Participant"
    },
    {
      title: "NPTEL OOP Certification",
      issuer: "IIT Roorkee via NPTEL",
      date: "2024",
      description: "Successfully completed OOP course mastering inheritance, interfaces, design patterns, and JVM details.",
      badge: "IIT Certificate"
    }
  ],
  certificates: [
    { title: "Java Full Stack / C / C++ / Spring Boot", issuer: "Sharma Computer Academy", date: "2024", grade: "Completed" },
    { title: "Fundamentals of OOP", issuer: "NPTEL – IIT Roorkee", date: "2024", grade: "Elite" },
    { title: "Internet of Things (IoT)", issuer: "NPTEL – IIT Kharagpur", date: "2024", grade: "Completed" },
    { title: "Programming in Java", issuer: "NPTEL – IIT Kharagpur", date: "2024", grade: "Completed" },
    { title: "Data Visualization Job Simulation", issuer: "Tata Group – Forage", date: "2024", grade: "Completed" }
  ]
};

export default portfolioData;