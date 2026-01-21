"use client";
import { FaPlane, FaRegBell, FaRegHeart , FaShare } from "react-icons/fa";
import { CgArrowRight, CgArrowLeft } from "react-icons/cg";
import { FaMapMarkerAlt,FaSearch,FaCalendarAlt  } from "react-icons/fa";
import Image from "next/image"; // Recommended for Next.js
import { useState } from "react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import './home.css'

export default function Page() {
  const [open,setOpen] = useState(false);
  const [display,setDisplay] = useState(false)
  return (
    <main className="min-h-screen bg-white">
      {/* SECTION 1: Portfolio Header (The Dribbble-style meta info) */}
      <div className="bg-white pb-10">
        <div className="max-w-7xl mx-auto px-6 pt-10">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 mb-8">
            <h1 className="text-gray-700 font-bold">Tripveil</h1>
            <span className="w-5 h-[1px] bg-gray-400"></span>
            <h1 className="text-gray-700 font-bold">Travel Website Design</h1>
          </div>

          {/* Author Info & Actions */}
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-sm">
                <img 
                  src="/images/bird.jpg" 
                  alt="Author" 
                  className="object-cover w-full h-full"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-bold text-gray-800 text-lg">Subacha shandra</h2>
                  <span className="text-gray-400 text-sm">for</span>
                  <h2 className="font-bold text-gray-800 text-lg">Seative Digitale</h2>
                      <p className="text-green-600 text-sm font-medium">Available for work</p>
                       <p className="text-gray-600 text-xs font-medium">Follow</p>
                </div>
                           </div>
            </div>

            {/* Interaction Buttons */}
            <div className="flex items-center gap-3">
                 <button className="p-3 bg-white border border-gray-200 rounded-full text-gray-600 hover:bg-gray-50 transition-all">
                <FaRegHeart  size={18} />
              </button>
                  <button className="p-3 bg-white border border-gray-200 rounded-full text-gray-600 hover:bg-gray-50 transition-all">
                <FaRegBell size={18} />
              </button>
              <button className="h-12 px-6 bg-gray-800 text-white rounded-full font-medium hover:bg-blue-700 transition-all flex items-center gap-2">
                Get in touch
              </button>       
           
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: The Actual Website Design (The Frame) */}
      <div className="max-w-8xl mx-auto  -mt-6">
        <div className="bg-white border-[70px] border-gray-900 border-b-0 rounded-t-[40px] shadow-2xl overflow-hidden min-h-[600px] bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/lake.avif')" }}>
          
          {/* Navigation Bar */}
          <nav className="flex items-center justify-between px-2 md:px-10 py-6 border-gray-100">
            {/* Logo */}
            <div className="flex items-center gap-2 text-black-800">
              <FaPlane className=" rotate-320 md:text-3xl " />
              <span className="md:text-2xl font-black tracking-tight text-gray-900 uppercase">Tripveil</span>
            </div>

            {/* Menu Links */}
            <div className="flex items-center justify-between">
            <ul className="hidden md:flex items-center gap-10">
              {['Home', 'Blog', 'Tour', 'About', 'Service'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-700 font-bold hover:text-blue-600 transition-colors capitalize">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          {/*button hamburger*/}
            <button className="md:hidden" onClick={() => setOpen(!open)}>
              {open ? <HiX/> : <HiOutlineMenuAlt3 />}
            </button>
              </div>
                 {open && (
        <ul className="md:hidden absolute left-[170px] top-[310px]  bg-white shadow-md flex flex-col gap-4 p-5">
          {['Home', 'Blog', 'Tour', 'About', 'Service'].map((item) => (
            <li key={item}>
              <a
                href="#"
                className="block text-gray-700 font-medium hover:text-blue-600 capitalize"
                onClick={() => setOpen(false)}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      )}
   
            {/* Nav Actions */}
            <div className="flex items-center gap-4">
              <button className="md:px-6 px-2 md:py-2.5 rounded-full bg-gray-800 text-white font-semibold hover:bg-blue-700 transition-all shadow-blue-200">
                Contact us
              </button>
              <button className="p-1 md:p-2.5 rounded-full bg-gray-100 text-gray-800 hover:bg-blue-100 hover:text-blue-600 transition-all">
                <CgArrowRight size={24} />
              </button>
            </div>
          </nav>

          {/* Hero Content Placeholder */}
       
          <div className="p-20 text-center">
            <h2 className="text-3xl md:text-8xl font-black text-gray-900">Explore the Unseen</h2>
                     </div>   
                        <div className="grid grid-cols-9"> 
                          <div className="col-span-3">
           <div className="text-justify  ps-2 md:ps-2  md:text-sm text-xs  max-w-[270px] lg:ml-30 text-white font-bolder pt-2">
          <p>Discover unique places beyond the tourist path; zith carefully planned trips the balance adventure, comfort and authenticity</p>
          </div>
          </div> 
          <div className="col-span-2">
            <div className=" w-full pt-30 lg:-ml-15 md:pt-10 md:ps-3">
         <img className="opacity-40" src="/images/icon-group.png" width={200} height={100} alt="image-icon"></img>
        </div>
         </div>
           <div className="col-span-4 pt-20 lg:-ml-20 ">
              <div className="bg-gray-700 opacity-60 w-full  lg:-ml-20 p-6 rounded-full mt-5 form-dribble">
               <div className="flex items-center justify-between flex-col text-[10px] md:text-sm text-white max-w-[480px] md:flex-row">
   <span className="">Location </span>
    <span className="">Date</span>
     <span className="">Guest</span>
        </div>   
        <div className=" flex justify-between items-center flex-col md:flex-row res-form"  >
<div className="bg-gray-400 rounded-full h-[30px] w-[100px] form-input md:w-[150px]  form-input mt-2">
  <FaMapMarkerAlt className="w-3 absolute mt-1 ms-2 pt-1 text-white"/>
<span className="relative text-[8px] md:text-[12px] text-white px-6 opacity-90 py-1  font-medium">Bali iNdonesia</span>
</div>
<div className="bg-gray-400 rounded-full h-[30px] w-[100px] form-input md:w-[150px]  form-input mt-2">
  <FaCalendarAlt className="w-3 absolute mt-1 ms-2 pt-1 text-white"/>
<span className="relative text-[8px] md:text-[10px] text-white px-6 opacity-90 py-1 font-medium">Sunday, 15 aug 2024</span>
</div>
<div className="bg-gray-400 rounded-full h-[30px] w-[100px] form-input md:w-[150px] mt-2">
  <FaMapMarkerAlt className="w-3 absolute mt-1 ms-2 pt-1 text-white"/>
<span className="relative md:text-[12px] text-[8px] text-white px-6 opacity-90  px-2 sm:px-3 md:px-6  py-1 tracking-normal sm:tracking-wide md:tracking-wider font-medium">Bali iNdonesia</span>
</div>
<div className="p-0.5  md:p-2 bg-white  rounded-full lg:-ml-10 mt-2">
  <FaSearch className="md:w-5 w-3 opacity-50" />
</div>


        </div>

        </div>
         </div>
         <div className="col-span-4 pt-15">
<div className="pt-2 bg-white shadow-2xl overflow-hidden min-h-[200px] bg-cover bg-center bg-no-repeat md:w-lg  w-[300px] ml-25 " style={{backgroundImage:"url('/images/mountain.jpg')"}}>
<div className="p-5">
<h1 className="font-black md:text-2xl text-sm">Marking Travel</h1>
<h1 className="font-black md:text-2xl text-sm">Simple & Joyful</h1>
</div>
<div className="flex items-center ml-5 pt-5">
  <p className="font-bold underline cursor-pointer md:text-lg text-xs hover:text-gray-700">Learn More</p>
</div>
</div>
         </div>    
         <div className="col-span-5 pt-20 lg:ml-20">

              <div className="flex items-end justify-between md:max-w-[600px] p-5">
<h1 className="md:text-4xl text-lg text-white font-bold md:pt-15 pt-10">34K</h1>
<h1 className="md:text-4xl text-lg text-white font-bold md:ps-5">12+</h1>
<h1 className="md:text-4xl text-lg text-white font-bold md:ps-2">12K</h1>                
              </div>
                     <div className="flex items-center justify-between  text-sm md:text-lg text-white max-w-[600px] p-1  mr-4 md:mr-6 lg:mr-10">
   <span className="md:ps-5">Location </span>
    <span className="">Date</span>
     <span className="">Guest</span>
        </div> 

          </div>   
       </div>
           </div>       
      </div>
    </main>
  );
}