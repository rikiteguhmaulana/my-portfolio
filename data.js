/**
 * Centralized portfolio configuration for Riki Teguh Maulana.
 * Update profile details, social URLs, skills, and project items here.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Riki Teguh Maulana",
    brand: "Riki",
    brandAccent: " Teguh Maulana",
    role: "Web Developer",
    typingPhrases: ["Web Developer", "Frontend Developer", "UI-Focused Builder"],
    tagline:
      "Transforming concepts into interactive realities, one project at a time",
    cvUrl:
      "https://drive.google.com/file/d/1HyKs_mSvoVvG-9qEbCGtXUZhVkcSSu3R/view?usp=drive_link",
    email: "rikiteguh.m22@gmail.com",
    phoneDisplay: "+62 877-4011-563",
    whatsappUrl: "https://wa.me/6287740111563",
    location: "Majalengka, West Java",
    // TODO: Update availability status or add preferred work arrangement if needed.
    availability: "Open for collaborations & web projects",
  },

  socials: [
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/rikiteguhmaulana",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/rikiteguhmaulana",
    },
    {
      id: "tiktok",
      label: "TikTok",
      url: "https://www.tiktok.com/@yourrkyyy",
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      url: "https://wa.me/6287740111563",
    },
    {
      id: "instagram",
      label: "Instagram",
      url: "https://instagram.com/rikiitm_",
    },
  ],

  // Featured chips displayed cleanly beneath the hero portrait.
  heroStack: [
    { name: "JavaScript", code: "JS" },
    { name: "TypeScript", code: "TS" },
    { name: "React", code: "RE" },
    { name: "Next.js", code: "NX" },
    { name: "Tailwind CSS", code: "TW" },
    { name: "Node.js", code: "ND" },
    { name: "PHP", code: "PHP" },
    { name: "Supabase", code: "SB" },
  ],

  // Categorized skills shown in the About bento grid (open-source GitHub icons).
  skillGroups: [
    {
      category: "Frontend",
      items: [
        {
          name: "HTML5",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
        },
        {
          name: "CSS3",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
        },
        {
          name: "JavaScript",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
        },
        {
          name: "TypeScript",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
        },
        {
          name: "React",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
        },
        {
          name: "Next.js",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
          invertOnDark: true,
        },
        {
          name: "Vue.js",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg",
        },
        {
          name: "Tailwind CSS",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
        },
      ],
    },
    {
      category: "Backend & Database",
      items: [
        {
          name: "Node.js",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
        },
        {
          name: "PHP",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
        },
        {
          name: "Python",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
        },
        {
          name: "Supabase",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg",
        },
        {
          name: "Firebase",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg",
        },
      ],
    },
    {
      category: "Tools & Practices",
      items: [
        {
          name: "Git",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
        },
        {
          name: "XAMPP",
          icon: "https://cdn.simpleicons.org/xampp/FB7A24",
        },
        {
          name: "Responsive Design",
          icon: "https://cdn.jsdelivr.net/gh/lucide-icons/lucide@latest/icons/monitor-smartphone.svg",
          invertOnDark: true,
        },
        {
          name: "UI/UX",
          icon: "https://cdn.jsdelivr.net/gh/lucide-icons/lucide@latest/icons/layers.svg",
          invertOnDark: true,
        },
      ],
    },
  ],

  projectCategories: ["All", "Full-Stack", "Frontend", "Web App"],

  projects: [
    {
      id: "sayurmart",
      title: "SayurMart",
      category: "Full-Stack",
      description:
        "An online fresh produce marketplace connecting consumers directly with local farmers and suppliers, featuring a searchable catalog, online ordering, and product and order management.",
      thumbnail: {
        webp: "assets/sayurmart.webp",
        fallback: "Projek/sayurmart.JPG",
        alt: "SayurMart fresh produce web application interface",
        width: 1200,
        height: 675,
      },
      tech: [
        "TypeScript",
        "Next.js",
        "Tailwind CSS",
        "HeroUI",
        "TanStack Query",
        "Supabase",
      ],
      liveUrl: "https://fe-sayurmart.vercel.app/",
      // TODO: Add the SayurMart GitHub repository URL once public.
      githubUrl: null,
    },
    {
      id: "portfolio-website",
      title: "Portfolio Website",
      category: "Frontend",
      description:
        "A personal developer portfolio designed with responsive grid architecture, accessible dark and light themes, scroll-spy navigation, and smooth motion preferences.",
      // TODO: Replace mockup placeholder with a dedicated screenshot in Projek/ (e.g. Projek/portfolio.webp).
      thumbnail: {
        mockupType: "portfolio",
        alt: "Portfolio Website layout preview mockup",
      },
      tech: ["HTML5", "CSS3", "JavaScript"],
      // TODO: Replace "#home" with the deployed live URL of this portfolio once hosted.
      liveUrl: "#home",
      // TODO: Add the Portfolio Website GitHub repository URL.
      githubUrl: null,
    },
    {
      id: "task-management-app",
      title: "Task Management App",
      category: "Web App",
      description:
        "A collaborative task board application featuring drag-and-drop workflow columns, real-time state synchronization, and responsive mobile-friendly controls.",
      // TODO: Replace mockup placeholder with an actual Task Management App screenshot in Projek/.
      thumbnail: {
        mockupType: "taskapp",
        alt: "Task Management App Kanban board preview mockup",
      },
      tech: ["Vue.js", "Firebase", "Tailwind CSS"],
      // TODO: Add the Task Management App live demo URL.
      liveUrl: null,
      // TODO: Add the Task Management App GitHub repository URL.
      githubUrl: null,
    },
  ],
};
