import React from 'react'
import "./Home.css"
import myimage from "../../assets/my.jpeg";
const Home = () => {
  return (
    <div>
        <div className="home-container">
            <div className="first">
                <div className="text">
                <h3>Hello</h3>
                <h2>I am Sushmitha</h2>
                <h1>Java Full stack developer</h1>
                <p>Hello! I'm Sushmitha, a Computer Science Engineering graduate specializing in Artificial Intelligence and Machine Learning, with a strong interest in Java Full Stack Development. I enjoy developing web applications, solving technical challenges, and continuously expanding my knowledge of emerging technologies.</p>
                </div>
                <div className="logo">
                    <a href=""><i className="fa-brands fa-instagram"></i></a>
                    <a href=""><i className="fa-brands fa-whatsapp"></i></a>
                    <a href=""><i className="fa-brands fa-facebook"></i></a>
                    <a href=""><i className="fa-brands fa-twitter"></i></a>

                </div>
                <div className="btns">
                    <button>about me</button>
                    <button>contact me</button>
                </div>

            </div>
            <div className="second">
    <img src={myimage} alt="Sushmitha" />
</div>
            

        </div>

        
      
    </div>
  )
}

export default Home
