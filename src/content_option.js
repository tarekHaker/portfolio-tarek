import tarekImg from "./assets/images/tarekblack.png";
const logotext = "Tarek Ben Zaied";
const meta = {
    title: "Tarek Ben Zaied",
    description: "Tarek Ben Zaied – Full Stack JavaScript developer (React, Node.js, MongoDB, MySQL) based in Longueuil, Québec.",
};

const introdata = {
    title: "Hi ! I’m Tarek Ben Zaied",
    animated: {
        first: "Occupational Therapist",
        second: "Full Stack Web Developer",
        third: "Based in Longueuil, Québec",
    },
    description: "Occupational therapist with over 15 years of experience in rehabilitation, and Full Stack JavaScript web developer (React, Node.js, MongoDB, MySQL). I combine my healthcare experience and my computer skills to build solutions that make everyday life easier.",
    your_img_url: tarekImg,
};

const dataabout = {
    title: "A bit about myself",
    aboutme: "An occupational therapist by training, I have more than fifteen years of clinical experience. Occupational therapy aims to enable people to perform the occupations that are meaningful to them (self-care, productivity and leisure) in order to promote their health, well-being and social participation. In practice, occupational therapists assess functional abilities, develop and carry out an intervention plan, compensate for disabilities, reduce situations of handicap and adapt the environment, in order to promote the person’s optimal autonomy in interaction with their environment.\n\nI practised in mental health, in a residential living setting in Tunisia, then in pediatrics in Oman.\n\nAlongside this, I trained as a Full Stack JavaScript web developer. I bring this dual expertise to person-centred digital solutions that are simple and accessible.",
};
const worktimeline = [{
        jobtitle: "Occupational Therapist – Mental Health",
        where: "Tunisia",
        date: "Psychiatric residential care setting",
    },
    {
        jobtitle: "Occupational Therapist – Pediatrics",
        where: "Oman",
        date: "Child rehabilitation",
    },
    {
        jobtitle: "Rehabilitation Assistant",
        where: "Canada",
        date: "Longueuil, Québec",
    },
];

const skills = [{
        name: "Javascript",
        value: 90,
    },
    {
        name: "React",
        value: 85,
    },
    {
        name: "Mysql",
        value: 80,
    },
    {
        name: "MongoDB",
        value: 85,
    },
    {
        name: "NodeJS",
        value: 80,
    },
    {
        name: "PostgreSQL",
        value: 70,
    },
    {
        name: "Jquery",
        value: 85,
    },
];

const services = [{
        title: "Occupational Therapy",
        description: "Functional assessment, rehabilitation and personalized intervention plans to help people regain independence in their daily activities: adapted techniques, assistive devices, home and workplace adaptations, and support for families and caregivers.",
    },
    {
        title: "Web Development",
        description: "Design and development of responsive full stack web applications with React, Node.js, MongoDB and MySQL, with a focus on simple, accessible interfaces that are easy for everyone to use.",
    }
   
];

const dataportfolio = [{
        img: "https://picsum.photos/400/?grayscale",
        description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "#",
    },
    {
        img: "https://picsum.photos/400/800/?grayscale",
        description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "#",
    },
    {
        img: "https://picsum.photos/400/?grayscale",
        description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "#",
    },
    {
        img: "https://picsum.photos/400/600/?grayscale",
        description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "#",
    },
    {
        img: "https://picsum.photos/400/300/?grayscale",
        description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "#",
    },
    {
        img: "https://picsum.photos/400/700/?grayscale",
        description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "#",
    },

    {
        img: "https://picsum.photos/400/600/?grayscale",
        description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "#",
    },
    {
        img: "https://picsum.photos/400/300/?grayscale",
        description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "#",
    },
    {
        img: "https://picsum.photos/400/?grayscale",
        description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "#",
    },
    {
        img: "https://picsum.photos/400/550/?grayscale",
        description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "#",
    },
    {
        img: "https://picsum.photos/400/?grayscale",
        description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "#",
    },
    {
        img: "https://picsum.photos/400/700/?grayscale",
        description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "#",
    },
];

const contactConfig = {
    YOUR_EMAIL: "contact@tarekbenzaied.com",
    
    description: "If you have any questions, collaboration ideas, or opportunities you'd like to discuss, please feel free to reach out. I am always open to connecting with fellow professionals and exploring new ventures. ",
    // creat an emailjs.com account 
    // check out this tutorial https://www.emailjs.com/docs/examples/reactjs/
    YOUR_SERVICE_ID: "service_ks91nrh",
    YOUR_TEMPLATE_ID: "template_5xn422e",
    YOUR_USER_ID: "H1DTVXbXxYU82J7Ts",
    // reCAPTCHA v2 ("I'm not a robot" checkbox) site key from https://www.google.com/recaptcha/admin
    // Leave empty to turn the captcha off.
    RECAPTCHA_SITE_KEY: "6Lcys0QuAAAAACNZxwbyn_2xpy2B43pvqWGuzzJj",
};

const socialprofils = {
    github: "https://github.com/tarekHaker",
    facebook: "https://www.facebook.com/tarek.benzaied",
    linkedin: "https://www.linkedin.com/in/tarek-ben-zaied-708a2a1b3/",
    twitter: "https://x.com/Tarekbza",
};
export {
    meta,
    dataabout,
    dataportfolio,
    worktimeline,
    skills,
    services,
    introdata,
    contactConfig,
    socialprofils,
    logotext,
};
