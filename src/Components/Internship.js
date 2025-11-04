import "./Internship.css";

function Internship() {
  return (
    <div className="internship-container">
      <h2 className="section-title">Internships</h2>

      {/* Internship 1 */}
      <div className="internship-card">
        <h3>Internship 1: Data Structures Using Java</h3>
        <ul>
          <li>
            <strong>Company Name:</strong> <span>Henotic IT Solutions Pvt. Ltd.</span>
          </li>
          <li>
            <strong>Duration:</strong> <span>May 2023 – July 2023</span>
          </li>
          <li>
            <strong>Location:</strong> <span>Bhimavaram</span>
          </li>
          <li>
            <strong>Overview:</strong>
            <p>
              Implemented and optimized various data structures in Java (arrays, linked lists, stacks, queues, and trees) to enhance application efficiency.  
              Developed Java-based console applications using OOP principles.  
              Collaborated with the development team to design and implement new features.  
              Wrote unit tests and documentation to ensure software quality and maintainability.  
              Improved understanding of algorithmic complexity and memory optimization techniques.
            </p>
          </li>
        </ul>
      </div>

      {/* Internship 2 */}
      <div className="internship-card">
        <h3>Internship 2: Full Stack Developer Intern</h3>
        <ul>
          <li>
            <strong>Company Name:</strong> <span>IIDT Blackbucks</span>
          </li>
          <li>
            <strong>Duration:</strong> <span>May 2024 – July 2024</span>
          </li>
          <li>
            <strong>Location:</strong> <span>Online Mode</span>
          </li>
          <li>
            <strong>Overview:</strong>
            <p>
              Assisted in developing full-stack web applications using Django (backend) and HTML, CSS, JavaScript (frontend).  
              Designed RESTful APIs and normalized database schemas.  
              Built responsive, user-friendly interfaces to improve application usability.  
              Integrated backend services with frontend components.  
              Participated in testing, debugging, and documentation of API endpoints for smoother collaboration.
            </p>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Internship;
