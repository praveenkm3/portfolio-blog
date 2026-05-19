const data = {
  techskills: ["JavaScript", "React.js","Node.js","Python","Django","HTML","CSS",
  ],
  projects: [
    {
      id: 0,
      name: "E-Pilot Hard Landing Prediction",
      description: [
        "Developed a machine learning model to predict flight hard landing events.",
        "Used flight parameters such as vertical speed, altitude, pitch, and descent rate as input features.",
        "Implemented Random Forest algorithm for classification.",
        "Preprocessed data using Python and SQL.",
        "Built a Django-based web interface for predictions.",
        "Integrated frontend using HTML, CSS, JavaScript.",
        "Outputs a risk score for hard landing probability.",
      ],
      techskills: [
        "Python",
        "SQL",
        "Machine Learning",
        "Django",
        "HTML",
        "CSS",
        "JS",
      ],
    },
    {
      id: 1,
      name: "Weather App",
      description: [
        "Built a weather forecasting app using a public API.",
        "Displays temperature, humidity, wind speed, and conditions.",
        "Used fetch for API integration.",
        "Responsive UI built with HTML, CSS, JS.",
      ],
      techskills: ["JavaScript", "HTML", "CSS"],
    },
    {
      id: 2,
      name: "E-Commerce App",
      description: [
        "Full-stack e-commerce application with cart system.",
        "User authentication and routing using React Router.",
        "REST APIs built with Node.js.",
        "State management using React hooks.",
      ],

      techskills: ["React JS", "JavaScript", "HTML", "CSS", "Node JS"],
    },
  ],
};
export default data;
