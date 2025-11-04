import { Link } from "react-router-dom";
import Logo from "./images/folio.png"
import "./Navbar.css";
function Navbar()
{
  return(
    <>
    <div className="navigation">
      <div>
    <img id="nav" src={Logo}></img>
    </div>
    <div>
    <Link to="/"><button>Home</button></Link>
    <Link to="/education"><button>Education</button></Link>
    <Link to="/projects"><button>Projects</button></Link>
    <Link to="/interns"><button>Internships</button></Link>
    <Link to="/contact"><button>Contact</button></Link>
    </div>
    <p>My Portfolio</p>
    </div>
    </>
  );
}
export default Navbar;