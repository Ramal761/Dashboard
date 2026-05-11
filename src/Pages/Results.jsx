import { useState } from "react";
import Sidebar from "./Sidebar";

    
const students = [
  {
    id: "2021134073",
    name: "Arafat Ahmed Chowdhury",
    department: "Graphic Design",
    semester: "4/2",
    result: "3.45 (A)",
    cgpa: "3.80 (A)",
    batch: "2010-2011",
    father: "Nayeem Ahmed Chowdhury",
    image: "/src/assets/profile.jpg",
  },
  {
    id: "2021134076",
    name: "Nura Aalvina Fatehi",
    department: "Graphic Design",
    semester: "4/2",
    result: "3.45 (A)",
    cgpa: "3.80 (A)",
    batch: "2010-2011",
    father: "Nayeem Ahmed Chowdhury",
   image: "/src/assets/pngtree-an-attractive-young-indian-woman-wearing-glasses-smiling-and-holding-books-image_17162978.jpg",
  },
  {
    id: "2021134075",
    name: "Jawadur Rahman Jawad",
    department: "Graphic Design",
    semester: "4/2",
    result: "3.45 (A)",
    cgpa: "3.80 (A)",
    batch: "2010-2011",
    father: "Rahman Chowdhury",
   image: "/src/assets/profile.jpg",
  },
  {
    id: "2021134073",
    name: "Arafat Ahmed Chowdhury",
    department: "Graphic Design",
    semester: "4/2",
    result: "3.45 (A)",
    cgpa: "3.80 (A)",
    batch: "2010-2011",
    father: "Nayeem Ahmed Chowdhury",
    image: "/src/assets/360_F_699466075_DaPTBNlNQTOwwjkOiFEoOvzDV0ByXR9E.jpg",
  },
  {
    id: "2021134076",
    name: "Nura Aalvina Fatehi",
    department: "Graphic Design",
    semester: "4/2",
    result: "3.45 (A)",
    cgpa: "3.80 (A)",
    batch: "2010-2011",
    father: "Nayeem Ahmed Chowdhury",
   image: "/src/assets/pngtree-an-attractive-young-indian-woman-wearing-glasses-smiling-and-holding-books-image_17162978.jpg",  
  },
  {
    id: "2021134075",
    name: "Jawadur Rahman Jawad",
    department: "Graphic Design",
    semester: "4/2",
    result: "3.45 (A)",
    cgpa: "3.80 (A)",
    batch: "2010-2011",
    father: "Rahman Chowdhury",
   image: "/src/assets/profile.jpg",
  },
  {
    id: "2021134073",
    name: "Arafat Ahmed Chowdhury",
    department: "Graphic Design",
    semester: "4/2",
    result: "3.45 (A)",
    cgpa: "3.80 (A)",
    batch: "2010-2011",
    father: "Nayeem Ahmed Chowdhury",
    image: "/src/assets/360_F_699466075_DaPTBNlNQTOwwjkOiFEoOvzDV0ByXR9E.jpg",
  },
  {
    id: "2021134076",
    name: "Nura Aalvina Fatehi",
    department: "Graphic Design",
    semester: "4/2",
    result: "3.45 (A)",
    cgpa: "3.80 (A)",
    batch: "2010-2011",
    father: "Nayeem Ahmed Chowdhury",
   image: "/src/assets/pngtree-an-attractive-young-indian-woman-wearing-glasses-smiling-and-holding-books-image_17162978.jpg",     
  },
  {
    id: "2021134075",
    name: "Jawadur Rahman Jawad",
    department: "Graphic Design",
    semester: "4/2",
    result: "3.45 (A)",
    cgpa: "3.80 (A)",
    batch: "2010-2011",
    father: "Rahman Chowdhury",
   image: "/src/assets/profile.jpg",
  },
];

const Results=()=>{
  const [selectedStudent, setSelectedStudent] = useState(students[0]);

    return(
     <div className="h-screen flex ">
          <Sidebar/>

        <div className=" w-[65%] flex h-screen bg-gray-50 p-6">
      {/* Left side - Table */}
      <div className="w-[100%] bg-white rounded-2xl shadow p-4 overflow-y-auto">
        <h1 className="text-xl font-semibold mb-4">Result Sheet</h1>

        <table className="w-full border-collapse text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="text-left p-2 ">Student Name</th>
              <th className="text-left p-2 ">ID Number</th>
              <th className="text-left p-2">Department</th>
              <th className="text-left p-2">Semester</th>
              <th className="text-left p-2">Result</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr
                key={student.id}
                onClick={() => setSelectedStudent(student)}
                className={`cursor-pointer hover:bg-green-50 ${
                  selectedStudent.id === student.id 
                }`} >
                <td className="p-2 mt-6 font-medium text-gray-700">
                  {student.name}
                </td>
                <td className="p-5.5">{student.id}</td>
                <td className="p-2">{student.department}</td>
                <td className="p-2">{student.semester}</td>
                <td className="p-2">{student.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

     </div>
      {/* Right side - Details */}
      <div className="w-[20%] bg-white ">
        <div className="flex flex-col items-center">
          <img
            src={selectedStudent.image}
            alt={selectedStudent.name}
            className="w-full h-60 object-cover mb-4 "
          />
          <h2 className="text-3xl text-center font-semibold text-green-800">
            {selectedStudent.name}
          </h2>
          <p className="text-gray-500 font-bold text-sm">
            Student ID: {selectedStudent.id}
          </p>

          <div className="flex gap-3 mt-3">
            <button className="bg-green-600 text-white px-3 py-1 rounded-md text-sm">
              Message
            </button>
            <button className="bg-gray-200 px-3 py-1 rounded-md text-sm">
              Call
            </button>
          </div>
        </div>
       <div className="w-68 m-4 border-t border-gray-200"></div>
        <div className=" p-6 pt-4">
          <h3 className="font-semibold text-xl text-green-800 mb-2">
            Academic Info.
          </h3>
          <p className="text-sm text-gray-600">
          <span className="font-semibold text-green-700">  Semester: </span> {selectedStudent.semester}
          </p>
          <p className="text-sm text-gray-600">
                  <span className=" text-green-700 font-semibold">Batch/Department: </span> {selectedStudent.batch} |{" "}
            {selectedStudent.department}
          </p>
          <p className="text-sm text-gray-600">
          <span className=" text-green-700 font-semibold">Cumulative GPA/Grade:</span>{selectedStudent.cgpa}
          </p>
        </div>
    
       <div className="w-68 m-3 border-t border-gray-200"></div>
        <div className="p-3 ml-3">
          <h3 className="font-semibold text-xl text-green-800 mb-2">
            Personal Information
          </h3>
          <p className="text-sm text-gray-600">
         <span className=" text-green-700 font-semibold">
            Father's name: </span>{selectedStudent.father}
          </p>
        </div>

        <button className=" w-36 ml-6 bg-green-600 text-white py-2 rounded-md text-sm">
          View more info
        </button>
      </div>
         </div>
    


      
       
       
    )
}

export default Results;