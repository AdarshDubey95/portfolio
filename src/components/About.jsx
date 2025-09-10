import React from 'react'

function About() {
  return (
    <div 
    name="About"
    className=" max-w-screen-2xl bg-gray-200 shadow-gray-400 container mx-auto px-4 md:px-20 my-20 shadow-2xl hover:scale-95 duration-300 py-4 font-sans">
      <div>
      <h1 className='text-3xl font-bold mb-5'>About</h1>
      <p className='font-serif'>
        Hello! I'm <span className="text-pink-700 font-serif-bold">Adarsh</span>, a passionate Web developer with a keen eye for MERN Stack . With a backgroud in Computer Science, I strive to create impactful and visually stunning Software solutions that leave a lasting impression.
      </p>
      <br />
      <h1 className='text-pink-700 font-serif-bold text-xl'>
        Education & Training
        </h1>
        <span className='font-serif'>
            [Degree/Certification],[Institution],[Year],[Degree/Certification],[Institution],[Year],[Relevant Course],[Platform/Institution],[year].
        </span>
        <br />
        <br />
        <h1 className='text-pink-700 font-serif-bold text-xl'>
        Skills & Experience
        </h1>
        <span className='font-serif'>
            Proficient in [Programming Languages] Experienced with [Software Tools/Technologies], Strong grasp of [Design Principles/Courses] Excellent problem-solving skills Effective communicator and collaborator.
        </span>
        <br />
        <br />
        <h1 className='text-pink-700 font-serif-bold text-xl'>
        Professional Experience
        </h1>
        <span className='font-serif'>
            [Job title],[Company/Organisation].[Dates],[Brif description of responsibilities and achiecements] [Job title],[Company/Organisation].[Dates],[Brif description of responsibilities and achiecements] [freelance/Contract Work], [Client/Organisation], [Dates] [Brief description of projects and contributions]
        </span>
        <br />
        <br />
        <h1 className='text-pink-700 font-serif-bold text-xl'>
        Achievements & Awards
        </h1>
        <span className='font-serif'>
           [Award/Recognition], [Organisation/Institution], [Year of Achievement], [Organisation/Platform], [Year].
        </span>
        <br />
        <br />
        <h1 className='text-pink-700 font-serif-bold text-xl'>
        Mission Statement
        </h1>
        <span className='font-serif'>
           My mission is to leverage my skills and creativity to deliver innovative[Your Field] solutions that exceed client expectations and contribute positively to the digital landscape. I am committed to continuous learning and growth, always seeking new challenges and opportunities to expand my horizons.
        </span>
      </div>
    </div>
  )
}

export default About
