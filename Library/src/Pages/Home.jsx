import React from "react";
import homeimg from "../assets/home.avif";
import "../Style/Home.css"

const Home = () => {
    const home = {
        color: '#2569a9',
        fontFamily: "cursiveGeorgia",
        textAlign: "left",
        margin: "18px",
        fontSize: "32px"
    }
    return (
        <>
        <div className="home-container">
            <h1 style={home}>Library Management</h1>
            <p style={{textAlign: "left",margin: "18px",fontFamily: "system-ui", fontSize: "16px"}}>
                Library management involves planning, organizing, leading, and controlling all functions of a library. This includes classifying and cataloging books, issuing and returning books, arranging books on shelves, and providing information to users. It also requires assembling resources, defining procedures, and space and equipment needs. Maintaining library collections requires preserving materials, organizing shelves, and conducting stock verification. Effective library management is key to planning goals and motivating employees to control operations and services.
            </p>
        </div>
        <div className="container-fluid home-container1">
            <div className="row">
                <div className="col-md-6">
                    <img id="library-img" src={homeimg} alt="libraryimg" />
                </div>
                <div className="col-md-6" style={{marginLeft: "0px"}}>
                    <span style={{fontSize: "inherit"}}> Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim delectus blanditiis veniam praesentium expedita similique, corrupti vitae reprehenderit quis dolorum nobis dolor, commodi dolorem, laborum sed eius consequuntur? Assumenda, odio!Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim delectus blanditiis veniam praesentium expedita similique, corrupti vitae reprehenderit quis dolorum nobis dolor, commodi dolorem, laborum sed eius consequuntur? Assumenda, odio!Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim delectus blanditiis veniam praesentium expedita similique, corrupti vitae reprehenderit quis dolorum nobis dolor, commodi dolorem, laborum samet consectetur adipisicing elit. Enim delectus blanditiis veniam praesentium expedita similique, corrupti vitae reprehenderit quis dolorum nobis dolor, commodi dolorem, labountur? Assumenda, odio!</span>
                </div>
            </div>
            
        </div>
        </>
    )
}

export default Home;

