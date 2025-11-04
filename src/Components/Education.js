import ssc from "./images/ssc.png";
import inter from "./images/inter.png";
import grad from "./images/srkr.jpg";
import "./Education.css";
import sscmarks from "./images/10th_Mark_Sheet.jpg";
import intermarks from "./images/12_Mark_sheet.jpg";
import btechmarks from "./images/btech.png";

function Education() {
  return (
    <div className="educate">
      <h2 style={{fontFamily:"Times New Roman"}}>Education</h2>

      <div className="education-details">
        <div>
        <h3 style={{fontFamily:"Times New Roman"}}>SSC Level</h3>
        <img id="logo" src={ssc} alt="SSC Logo" />
        </div>
        <ul>
          <li>School Name: <span>B.G.K.Z.P. High School</span></li>
          <li>Pass-Out Year: <span>2018–2019</span></li>
          <li>Location: <span>Pedana</span></li>
          <li>Board:<span>State Board(AP)</span></li>
          <li>GPA: <span>9.2</span></li>
        </ul>
        <img className="marks-memos" src={sscmarks} alt="SSC Marks Memo" />
      </div>

      <div className="education-details">
        <div>
        <h3 >Intermediate Level</h3>
        <img id="logo" src={inter} alt="Intermediate Logo" />
        </div>
        <ul>
          <li>Name: <span>Sri Vijaynandha Junior College</span></li>
          <li>Group: <span>M.P.C</span></li>
          <li>Pass-Out Year: <span>2019–2021</span></li>
          <li>Board: <span>State Board (A.P)</span></li>
          <li>Location:<span>Pedana</span></li>
          <li>Marks: <span>973</span></li>
        </ul>
        <img className="marks-memos" src={intermarks} alt="Intermediate Marks Memo" />
      </div>

      <div className="education-details">
        <div>
        <h3 style={{fontFamily:"Times New Roman"}}>Graduation</h3>
        <img id="logo" src={grad} alt="Graduation Logo" />
        </div>
        <ul>
          <li>Name: <span>Sagi Ramakrishnam Raju Engineering College</span></li>
          <li>Branch: <span>Information Technology</span></li>
          <li>Pass-Out Year: <span>2021–2025</span></li>
          <li>Location:<span>Bhimavaram</span></li>
          
          <li>CGPA: <span>8.7</span></li>
        </ul>
        <img className="marks-memos" src={btechmarks} alt="B.Tech Marks Memo" />
      </div>
    </div>
  );
}

export default Education;
