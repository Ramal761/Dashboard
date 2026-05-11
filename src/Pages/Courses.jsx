import { ChevronDown } from "lucide-react";
import Sidebar from "./Sidebar";

const Course=()=>{
  
    return(
        <>
         <div className="h-screen flex ">
          <Sidebar/>

        <div className="w-[55%]  h-full bg-[#F4FAF9] relative ">
            <div className="w-28 h-9 m-4 flex rounded-sm bg-white shadow-sm absolute right-0">
                <h1 className="text-sm text-gray-400 m-2">All Courses</h1>
                <ChevronDown className="text-gray-400 mt-2"/>
            </div>

            <div className="flex-flex-col">
                <div className="flex flex-row gap-5 justify-center mt-16" >
                    <div className="w-[300px] flex flex-col h-50 pl-4 rounded-sm bg-white shadow-sm">
                        <img className="w-[270px]  rounded-lg mt-2 h-32" src="/src/assets/Courses.png" alt="" />
                        <p className="text-sm font-semibold mt-2 text-green-800 ">Culivative Calm and Creativtiy with Fun Drawing Projects</p>
                    </div>
                       <div className="w-[300px] flex flex-col h-50 pl-4 rounded-sm bg-white shadow-sm">
                        <img className="w-[270px]  rounded-lg mt-2 h-32" src="/src/assets/2nd img.png" alt="" />
                        <p className="text-sm font-semibold mt-2 text-green-800 ">Culivative Calm and Creativtiy with Fun Drawing Projects</p>
                    </div>
                </div>

                 <div className="flex flex-row gap-5 justify-center mt-6" >
                   <div className="w-[300px] flex flex-col h-50 pl-4 rounded-sm bg-white shadow-sm">
                     <img className="w-[270px]  rounded-lg mt-2 h-32" src="/src/assets/3rd.png" alt="" />
                     <p className="text-sm font-semibold mt-2 text-green-800 ">Culivative Calm and Creativtiy with Fun Drawing Projects</p>                    </div>
                        <div className="w-[300px] flex flex-col h-50 pl-4 rounded-sm bg-white shadow-sm">
                        <img className="w-[270px]  rounded-lg mt-2 h-32" src="/src/assets/4th.png" alt="" />
                        <p className="text-sm font-semibold mt-2 text-green-800 ">Culivative Calm and Creativtiy with Fun Drawing Projects</p>                    </div>
                </div>

                 <div className="flex flex-row gap-5 justify-center mt-6" >
                       <div className="w-[300px] flex flex-col h-50 pl-4 rounded-sm bg-white shadow-sm">
                        <img className="w-[270px]  rounded-lg mt-2 h-32" src="/src/assets/5th.png" alt="" />
                        <p className="text-sm font-semibold mt-2 text-green-800 ">Culivative Calm and Creativtiy with Fun Drawing Projects</p>                    </div>
                      <div className="w-[300px] flex flex-col h-50 pl-4 rounded-sm bg-white shadow-sm">
                        <img className="w-[270px]  rounded-lg mt-2 h-32" src="/src/assets/6th.png" alt="" />
                        <p className="text-sm font-semibold mt-2 text-green-800 ">Culivative Calm and Creativtiy with Fun Drawing Projects</p>
                     </div>
                </div>
            </div>
          </div>



            
        <div className="w-[25%]">
            <div className="flex flex-col ml-10">
            <div className="w-80 flex flex-row  mt-4 h-10 rounded-sm shadow-sm bg-white">
              <img className="p-2" src="/src/assets/search_24dp_999999_FILL0_wght500_GRAD0_opsz24.png" alt="" />
              <span className="text-gray-500 mt-2">Search here..</span>
            </div>
            <img className="w-[350px]  rounded-lg mt-8 h-52 " src="/src/assets/Courses.png" alt="" />
            <p className="text-xl font-semibold mt-2 text-green-800 ">Culivative Calm and Creativtiy with Fun Drawing Projects</p>
          <p className="text-sm mt-1 text-gray-400 ">You can mention specific subjects like animals or landscapes, your preferred medium like watercolors or pencils. 
         </p>

        <div className="flex flex-row gap-3 mt-3">
            <div className="w-30 h-20 flex text-center flex-col border border-green-800 border-dashed rounded-md">
              <h1 className="text-4xl text-green-800 font-bold">13</h1>
              <p className="text-green-800 font-semibold">Chapters</p>
            </div>
              <div className="w-30 h-20 flex text-center flex-col border border-green-800 border-dashed rounded-md">
              <h1 className="text-4xl text-green-800 font-bold">4<sup className="text-sm">th</sup>
             </h1>
              <p className="text-green-800 font-semibold">Samester</p>
            </div>
            <div className="w-30 h-20 flex text-center flex-col border border-green-800 border-dashed rounded-md">
              <h1 className="text-4xl text-green-800 font-bold">56<sup className="text-sm">hrs</sup>
          </h1>
              <p className="text-green-800 font-semibold">Duration</p>
            </div>
        </div>
              
          <h1 className="text-xl font-bold  mt-3 text-green-800">Course Details</h1>
          <div className="flex mt-3 flex-col gap-2">
            <div className="w-[350px] flex flex-row gap-2 mt-2 h-16 rounded-md shadow-sm">
                <div className="w-12 h-10 m-3  rounded-md bg-orange-300">
                    <p className="text-white text-xl text-center mt-1">1</p>
                </div>
           <p className="text-green-800 text-lg font-semibold mt-3  ">Introduction</p>
            </div>
               
          <div className="w-[350px] flex flex-row gap-2 mt-2 h-16 rounded-md shadow-sm">
          <div className="w-12 h-10 m-3 rounded-md bg-purple-400">
          <p className="text-white text-xl text-center mt-1">2</p>
                </div>
           <p className="text-green-800 text-lg font-semibold mt-3  ">Line Drawing Exercise</p>
            </div>
          </div>














            </div>
        </div>      
       </div>

        </>
    )
}

export default Course;