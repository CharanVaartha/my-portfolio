import "./Project.css";

function Project() {
  return (
    <>
      <div className="project-part">
        <h2>My Projects</h2>

        <div className="project-grid">
          {/* Project 1 */}
          <div className="project-card">
            <h3>Project 1</h3>
            <ul>
              <li><strong>Name:</strong> <span>Employee Directory</span></li>
              <li><strong>Technology Used:</strong> <span>Java, Data Structures</span></li>
              <li>
                <strong>Project Overview:</strong>
                <span>
                  The Employee Directory is a console-based application designed to manage employee records efficiently.
                  It demonstrates understanding of data structures, OOP, and algorithmic problem solving in Java.
                  The goal is to store, update, and retrieve employee information using linked lists instead of arrays or databases.
                </span>
              </li>
            </ul>
          </div>

          {/* Project 2 */}
          <div className="project-card">
            <h3>Project 2</h3>
            <ul>
              <li><strong>Name:</strong> <span>Used Car Price Prediction Using ML</span></li>
              <li><strong>Technologies:</strong> <span>Python, Flask</span></li>
              <li>
                <strong>Project Overview:</strong>
                <span>
                  The project predicts used car prices using machine learning. It applies ensemble algorithms like Random Forest,
                  XGBoost, and Gradient Boosting Regressor, achieving an R² score of 0.95. Data preprocessing includes handling
                  missing values, encoding categorical data, and scaling numeric features to enhance accuracy.
                </span>
              </li>
            </ul>
          </div>

          {/* Project 3 */}
          <div className="project-card">
            <h3>Project 3</h3>
            <ul>
              <li><strong>Name:</strong> <span>Quiz Application</span></li>
              <li><strong>Technologies:</strong> <span>React, Node.js, Express, MongoDB, JWT</span></li>
              <li>
                <strong>Project Overview:</strong>
                <span>
                  The Quiz Application is a full-stack web project designed to provide users with an engaging and interactive quiz-taking experience. The frontend was developed using React.js, ensuring a responsive and user-friendly interface that works smoothly across all devices. 
                </span>
              </li>
            </ul>
          </div>

          
        </div>
      </div>
    </>
  );
}

export default Project;
