export const profile = {
    name: "Chirag Singla",
    role: "Full Stack Software Engineer | Backend Engineer",
    location: "Delhi, India",
    email: "chiragsingla014@protonmail.com",
    avatar: "/profile-picture.jpg",
    resumePath: "/chiragsinglaresume.pdf",

    intro:
    "I am a Full Stack Engineer with heavy focus on clean, scalable and optimised Backend Architecture",

    status: {
        text: "Available for engineering collaboration",
        indicator: "online",
    },

    social: {
        github: "https://github.com/chiragsingla014",
        linkedin: "https://www.linkedin.com/in/chirag-singla-14b571249/",
        email: "mailto:chiragsingla014@protonmail.com"
    },

    about: {
        heading: "About Me",
        paragraphs: [
            "Hi, I’m Chirag Singla, a Computer Science Engineer based in Delhi.",
            "I build scalable and optimised backend systems, with clean architechtures that help fast growing tech products achieve seamless user experience at scale.",
            "My approach focuses on performance optimization and writing maintainable, future-proof code.",
            "When I'm not staring at a screen, you can usually find me staring at my screen."
        ],
        interests: [
            "Backend Development",
            "Gen AI",
            "DevOps",
            "System Design",
        ],
        currentFocus: [
            "Gen AI Full Stack Integration",
            "Database Optimisation",
            "clean API architechture",
            "Readable and Efiicient Documentation",
        ],
    },
    projects :[
        {
            id: 1,
            title: "orbital",
            description:
            `A non-linear, type-safe knowledge graph application built to break the boundaries of traditional notes structures. Orbital allows users to connect notes, tasks, and media into a recursive, interconnected network.`,
            image: "./orbital.png",
            tech: ["TypeScript","Express","React", "Node.js", "MongoDB", "Zod", "Tailwind"],
            link: "https://orbital.chiragsingla014.dev",
        },
                {
            id: 2,
            title: "sharecycle",
            description:
            `A collaborative web application designed to eliminate waste through community logistics. ShareCycle allows users to seamlessly switch between donor, recipient, and rider roles to fulfill real-time crowd-sourced listings.`,
            image: "./sharecycle.png",
            tech: ["Python","Django","WhiteNoise", "HTML", "CSS"],
            link: "https://sharecycle.chiragsingla014.dev",
        },
    ],

    experience :[
        {
            id: 1,
            role: "SDE Intern",
            company: "CRUV.",
            duration: "June 2025 - Sept 2025",
            highlights: [
                "Engineered a core feature using graph algorithms to optimize internal tool workflows, leading to a reduction of processing time from minutes to seconds by using a queue based procesing system instead of raw recursion.",
                "Designed a new microservice with FastAPI and Pydantic for an LLM tool-calling function, creating OpenAPI (Swagger) documentation for seamless team integration.",
                "Designed and managed database schemas using the Django ORM and pydantic models and built a responsive front-end interface with HTML, CSS, and JavaScript to visualize complex workflow data.",
            ],
        },
    ],

    contact : {
        heading: "Get in Touch",
        description:
        "Reach out if you would like to discuss a project or need a partner on a project",
        formLabels: {
            name: "Name",
            email: "Email",
            message: "Message",
            submit: "Send Message",
        },
    },
};


export type Profile = typeof profile;
export type Project = (typeof profile.projects)[number];
export type Experience = (typeof profile.experience)[number];