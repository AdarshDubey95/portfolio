import React from 'react';
import bootstrap from "../../public/bootstrap.png";
import css from "../../public/css.jpg";
import express from "../../public/express.png";
import html from "../../public/html.png";
import java from "../../public/java.png";
import javascript from "../../public/javascript.png";
import mongodb from "../../public/mongodb.jpg";
import node from "../../public/node.png";
import reactjs from "../../public/reactjs.png";
import tailwind from "../../public/tailwind.png";

function Experience() {
    const cardItem=[
        {
            id:1,
            logo:html,
            name:"HTML"
        },
        {
            id:2,
            logo:css,
            name:"CSS"
        },
        {
            id:3,
            logo:javascript,
            name:"Java Script"
        },
        {
            id:4,
            logo:reactjs,
            name:"REACT JS"
        },
        {
            id:5,
            logo:java,
            name:"JAVA"
        },
        {
            id:6,
            logo:node,
            name:"NODE JS"
        },
        {
            id:7,
            logo:mongodb,
            name:"MONGO DB"
        },
        {
            id:8,
            logo:express,
            name:"EXPRESS"
        },
        {
            id:9,
            logo:bootstrap,
            name:"BOOTSTRAP"
        },
        {
            id:10,
            logo:tailwind,
            name:"TAILWIND"
        },
        
       
    ];
  return (
    <div
    name="Experience"
    className="max-w-screen-2xl bg-gray-200 shadow-gray-400 container mx-auto px-4 md:px-20  shadow-2xl hover:scale-95 duration-300 my-16 py-4">
        <div>
      <h1  className='text-3xl font-bold mb-5'>Experience</h1>
      <p className='font-serif-bold'>I'v hands-on experience through project-based learning, where I have successfully designed, developed, and implemented solutions that demonstrate my skills and commitment to growth.</p>
      <div className='grid grid-cols-2 md:grid-cols-5 gap-7 my-3'>
        {
            cardItem.map(({id,logo,name})=>(
                <div 
                className='flex flex-col items-center justify-center border-[2px] rounded-full md:w-[200px] md:h-[200px] shadow-md p-1 cursor-pointer hover:scale-105 duration-300 bg-gray-200 hover:bg-pink-100 mb-5'
                key={id}>
                    <img 
                    src={logo}
                    className='w-[150px] rounded-full' 
                    alt="" />
                    <div>
                        <div className='px-2 font-bold text-xl mb-2 mt-2'>{name}</div>
                    </div>
                </div>
            ))}
      </div>
    </div>
    </div>
  )
}

export default Experience
