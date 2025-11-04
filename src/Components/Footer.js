import Logo from "./images/folio.png";
import {Link } from "react-router-dom";
import "./Footer.css";
import dial from "./images/call.png";
import mail from "./images/mail.png";
import github from "./images/github.png";
function Footer()
{
  return(
    <>
    
    <div className="footer-section">
      <img id="logo"src={Logo}></img>
       <div className="navigator">
    <Link to="/"><button>Home</button></Link>
    <Link to="/education"><button>Education</button></Link>
    <Link to="/projects"><button>Projects</button></Link>
    <Link to="/contact"><button>Contact</button></Link>
    </div>
    <div>
       <ul>
            
            <li>
              <img id="nav" src={dial} alt="Phone icon" /> 
              <span>+91 91332 65874</span>
            </li>
            <li>
              <img id="nav" src={mail} alt="Email icon" /> 
              <span>vaarthacharan@gmail.com</span>
            </li>
            <li>
              <img id="nav" src={github} alt="GitHub icon" /> 
              <a href="https://github.com/CharanVaartha" target="_blank" rel="noopener noreferrer">
                GitHub Profile
              </a>
            </li>
          </ul>
    </div>
    </div>
    </>
  );
}export default Footer;