import Logo from "./images/Logo.jpg";
import "./Home.css"
function Home(){
  return(
    <>
    <h3>Welcome to My PortFolio </h3>
    <div className="about">
    <img id="logo" src={Logo}></img>
    
    
    <p>Hello, my name is Vaartha Naga Charan. I recently completed my Bachelor of Technology in Information Technology from Sagi Ramakrishnam Raju Engineering College.

During my studies, I developed a strong interest in full stack web development and data structures using Java. I’ve completed two internships — one at Henotic IT Solutions, where I worked on implementing and optimizing various data structures in Java, and another at IIDT Blackbucks, where I contributed to building full stack web applications using Django, HTML, CSS, and JavaScript.

I’ve also developed several projects, including a Music Player Application, an Employee Directory using linked lists, and a Quiz Application using React, Node.js, and JWT authentication.

I’m a fast learner with strong problem-solving skills and enjoy building efficient and user-friendly applications. My goal is to work in a dynamic environment where I can continue learning new technologies and contribute to impactful projects.</p>
</div>
    </>
  );
}export default Home;