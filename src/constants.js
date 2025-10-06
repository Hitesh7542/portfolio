// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import django from './assets/tech_logo/django.png';
import cppLogo from './assets/tech_logo/cpp.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import sqlLogo from './assets/tech_logo/sqlite.png';
import restapi from './assets/tech_logo/restapi.png';

// Experience Section Logo's
import motherDairy from './assets/company_logo/dairy_logo.jpg';
import sapLogo from './assets/company_logo/sap_logo.jpg';


// Project Section Logo's

import taskpulseLogo from './assets/work_logo/taskpulse.jpg';
import imagesearchLogo from './assets/work_logo/image_search.png';
import expenseLogo from './assets/work_logo/expense-tracker.jpg';
import insuranceLogo from './assets/work_logo/insurance.jpg';
import socialLogo from './assets/work_logo/socialmedia.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Django', logo: django},
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'Rest API', logo: restapi},
      { name: 'SQLite', logo: sqlLogo}
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C++', logo: cppLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Vercel', logo: vercelLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: motherDairy,
      role: "AI/ML Developer Intern",
      company: "Mother Dairy Fruits and Vegetables, Noida",
      date: "June 2024 - July 2024",
      desc: "Built a real-time facial recognition system using LBPH and OpenCV on 1000+ employee images. Enhanced facial classification accuracy by 20% through VGG16 deep learning integration. Developed a Streamlit-based dashboard for interactive monitoring and access.Optimized MySQL database queries, improving data retrieval speed by 15%. Collaborated with a team of 5, accelerating project delivery and securing IT head approval.",
      skills: [
        "Python",
        "OpenCV",
        "TensorFlow(VGG16)",
        "Streamlit",
        "MySQL",
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        " Data Optimization",
      ],
    },
    {
      id: 1,
      img: sapLogo,
      role: "SAP ABAP Cloud Associate Trainee",
      company: "EME",
      date: "Feb 2025 - April 2025",
      desc: "Certified in ABAP Cloud Programming with specialization in ABAP RAP on SAP BTP. Gained hands-on experience in data modeling and object-oriented programming. Learned to design clean core-compliant extensions for SAP S/4HANA Cloud. Practiced cloud back-end development using Eclipse-based ABAP RAP tools. Built extensibility solutions on SAP S/4HANA Cloud to enhance enterprise workflows.",
      skills: [
        "SAP ABAP",
        "ABAP RAP",
        "SAP BTP",
        "SAP S/4HANA Cloud",
        "Data Modelling",
        "OOP",
        "Clean Core Extensions",
        "Eclipse",
      ],
    },
  ];
  
  
  export const projects = [
    {
      id: 0,
      title: "Image Search App",
      description:
        "An image search application that allows users to search and download high-quality images from the web. Built using external APIs to ensure a vast library of results for various queries.",
      image: imagesearchLogo,
      tags: [ "API", "Search Feature", "HTML", "CSS", "Javascript"],
      github: "https://github.com/Hitesh7542/image-search",
    },
    {
      id: 1,
      title: "Task Pulse",
      description:
        "A Web App for efficient project tracking and team collaboration. Implemented secure user authentication, task management, and media upload features. Designed a scalable and modular Django architecture with clean code. Enhanced UX with interactive dashboards and responsive UI components.",
      image: taskpulseLogo,
      tags: ["Django", "Python", "HTML", "CSS", "JavaScript", "SQLite", "Bootstrap", "Pillow"],
      github: "https://github.com/Hitesh7542/Project_Management",
    },
    {
      id: 2,
      title: "Expense Tracker",
      description:
        "The app features dynamic pie charts to visualize income versus expenses, improving understanding of spending habits and increasing engagement by 25%.",
      image: expenseLogo,
      tags: ["Django", "Python", "HTML", "CSS", "JavaScript", "SQLite", "Bootstrap", "Pillow"],
      github: "https://github.com/Hitesh7542/expense-tracker",
    },
    {
      id: 3,
      title: "Insurance Management App",
      description:
        "An Insurance Management System to handle insurance data and processes efficiently. Implemented features for managing policies, clients, and claims with secure data handling. Built a scalable Django architecture with modular code for easy maintenance.",
      image: insuranceLogo,
      tags: ["Django", "Python", "HTML", "CSS", "JavaScript", "SQLite", "Bootstrap",],
      github: "https://github.com/Hitesh7542/insurance",
    },
    {
      id: 4,
      title: "Social Media App",
      description:
        "A Social Media Web Application for user interaction and content sharing. Implemented REST API endpoints for user authentication, profile management, and content posting. A modular architecture with separate backend and frontend components for scalability.",
      image: socialLogo,
      tags: ["ReactJs","Django", "Python", "HTML", "CSS", "JavaScript", "SQLite", "Bootstrap","Pillow","RestAPI"],
      github: "https://github.com/Hitesh7542/Social-Media",
    },
    {
      id: 5,
      title: "Movie Recommendation System",
      description:
        "A movie recommendation system to provide personalized movie suggestions. Implemented a content-based filtering approach analyzing user preferences. Built using Jupyter Notebook for data analysis, visualization, and experimentation.",
      tags: ["Python","Jupyter Notebook", "Pandas", "NumPy", "scikit-learn", "matplotlib", "seaborn"],
      github: "https://github.com/Hitesh7542/Data-Science-Machine-Learning/blob/main/Rec1.ipynb",
    },
  ];  