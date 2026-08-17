// import React from 'react'
// import { createRoot } from 'react-dom/client';
// import "./main.css"
// import { AboutSection } from './hero';

// const span = React.createElement("span",{class:"colorblue"}, "span content");
// const h1 = React.createElement("h1",{align: "center"}, 'heading tag created using react');
// const p = React.createElement("p",null, 'paragraph tag created using react');
// const div = React.createElement("div",null,h1,p);
// createRoot(document.getElementById('root')).render(
//     div
// )




// const div = <div>
//     <h1>some kind of heading content</h1>
//     <p>paragraph created using <span>JSX</span>in the react</p>
//     <img src="https://kommodo.ai/i/cIawmLoIIIm59waKfTtH" alt="selfie" />
// </div>


// createRoot(document.getElementById('root')).render(
//     div
// )




// const marks = [23,45,67,89,90]; 

// const name = "sachin";
// const age = 25;

// const div = <div>
//     <h1 align="center" style={age>20?parastyle:h1style}>hello!!! {name}</h1>
//     <p classname="colorBlue">paragraph created using <span>JSX</span> in the react</p>
//     {
//         age>20?
//         <p>You are eligible</p>
//         :<p>You are not eligible</p>
//     }



//     <ul>
//         {
//             marks.map(mark=>{
//                 return <li key={mark}>{mark}</li>
//             })
//         }
//     </ul>
// </div>




// function concateName(firstname,lastname){
//     return firstname+ " " + lastname
// }

// function div(props){                                                                            //functiondiv(name){}//this is for the if we want single output or  if we dont want all constrains like age and name
//     return <div>
//         {/* <h1>
//             function returning div
//         </h1> */}
//     <h1> hello! {name("Abhay","singh")}</h1>
//     </div>
// }

// const section = <section>
//     {
//         //div("abhay")
//     }
//     <div name={concateName} age={24}/>
// </section>

// createRoot(document.querySelector('root')).render(
//     <>
//     {/* {<div/>} */}
//     {section}
//     <heroSection>
//         <h1>the title of page</h1>
//         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae tenetur sunt maxime ipsa vel officia harum delectus aspernatur non fuga ab officiis, neque aut dolorum autem laboriosam sint iure dolor!</p>
//         <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. At repellendus voluptates nisi minima fugit, sint, illum cumque aspernatur deserunt quo sunt quae possimus, facilis natus consequatur? Quae omnis explicabo sed?</p>

//     </heroSection>
//     <AboutSection marks={[25,34,54,24,65]}/>
//     </>
// )





// import { StrictMode } from "react";
// import {createRoot} from 'react-dom/client'
// import change from './change'

// createRoot(document.getElementById('root')).render(
//     <change/>
// )




import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './app.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
