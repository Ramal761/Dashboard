import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import { BarChart, Bar, ResponsiveContainer  } from 'recharts';



const Dashboard = () => {
    useEffect(() => {
    const ctx = document.getElementById("attendanceChart");

    new Chart(ctx, {
      type: "line",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
          {
            label: "Attendance",
            data: [40, 80, 70, 55, 65, 60, 90],
            fill: true,
            borderColor: "#16a34a",
            backgroundColor: "rgba(34,197,94,0.15)",
            tension: 0.4,
            pointBackgroundColor: "#16a34a",
            pointBorderColor: "#fff",
            pointHoverRadius: 6,
            pointHoverBackgroundColor: "#f97316",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            min: 0,
            max: 100,
            ticks: {
              stepSize: 30,
              color: "#9ca3af",
            },
            grid: {
              drawBorder: false,
              color: "rgba(200,200,200,0.1)",
            },
          },
          x: {
            ticks: {
              color: "#9ca3af",
            },
            grid: {
              display: false,
            },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#fff",
            titleColor: "#000",
            bodyColor: "#000",
            borderColor: "#eee",
            borderWidth: 1,
            padding: 10,
            displayColors: false,
            callbacks: {
              label: function (context) {
                const attend = context.parsed.y;
                const absent = 100 - attend;
                const performance = Math.round((attend / 100) * 100);
                return [
                  `Attend: ${attend}`,
                  `Absent: ${absent}`,
                  `Class performance: ${performance}%`,
                ];
              },
            },
          },
        },
      },
    });
  }, []);

  
   const data = [
    { name: "A", uv: 100 },
    { name: "B", uv: 250 },
    { name: "C", uv: 180 },
    { name: "D", uv: 320 },
    { name: "E", uv: 150 },
  ];

  const [hoveredDate, setHoveredDate] = useState(null);

  const events = {
    "2021-03-15": {
      title: "Basic Colors & Elements",
      time: "11:00 - 2:00",
    },
  };

  const days = [
    ["27", "28", "1", "2", "3", "4", "5"],
    ["6", "7", "8", "9", "10", "11", "12"],
    ["13", "14", "15", "16", "17", "18", "19"],
    ["20", "21", "22", "23", "24", "25", "26"],
    ["27", "28", "29", "30", "31", "1", "2"],
  ];


  return (
    <div className="h-screen flex ">
      {/* Box 1 */}
      <Sidebar/>


     {/* Box 2 */}
      <div className="w-[60%]  h-full bg-[#F4FAF9]">
        <div className="flex flex-col">
          <h1 className="text-green-800 text-3xl p-3 font-bold">Overview</h1>
          <div className="flex  gap-9 w-[800px] m-auto">
          <div className="w-60 bg-white flex flex-col p-2 rounded-lg h-32 shadow-sm">
         <h1 className="text-green-800 text-[19px] ml-2 ">Total Student</h1>
         <h1 className="text-green-800 text-3xl ml-2  font-bold">930</h1>
            <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <Bar dataKey="uv" fill="red" />
        </BarChart>
      </ResponsiveContainer>
      

    

          </div>

          <div className="w-60 rounded-lg p-2 bg-white  h-32 shadow-sm">
         <h1 className="text-green-800 text-[19px] ml-2 ">Courses</h1>
         <div className="flex flex-row">
         <h1 className="text-green-800 text-3xl ml-2  font-bold">90</h1>
         <img className="w-40 h-24 pb-1 " src="/src/assets/Graph__2_-removebg-preview.png" alt="" />
         </div>
          </div>

          <div className="w-60 rounded-lg bg-white p-2 h-32 shadow-sm">
          <h1 className="text-green-800 text-[19px] ml-2 "> Assigned Courses</h1>
         <div className="flex flex-row">
         <h1 className="text-green-800 text-3xl ml-2  font-bold">06</h1>
         <img className="w-40 h-24 pb-1 " src="/src/assets/lines__2_-removebg-preview.png" alt="" />
         </div>
          </div>
          </div>
        <div className="w-[800px] mx-auto  mt-5 h-60 bg-white rounded-sm shadow-lg">
        <h1 className="text-green-800 text-[19px] font-semibold p-4 ">Class Statics</h1>
         <div className="px-4 pb-4 h-[180px]">
        <canvas id="attendanceChart"></canvas>
      </div>
        </div>

        {/* Live Class */}
        <div className="flex gap-8 w-[830px]  p-4 m-auto">
              <div className="w-76 flex flex-col bg-white rounded-lg shadow-sm h-64">
                <div className="flex flex-row justify-between">
          <h1 className="text-lg font-semibold p-2 text-green-800">Live Class</h1>
          <p className="text-green-800 m-3 p-1 bg-green-100 rounded-sm">01pm-02pm</p>
          </div>
          <img className="w-50 h-28 ml-8" src="src/assets/Dashboard.png" alt="" />
          <h1 className="text-sm font-semibold p-2 text-gray-400">Class:<span className="text-green-800">One Line Drawing Method</span></h1>
          <h1 className="text-sm font-semibold ml-2 text-gray-400">Batch:<span className="text-green-800">GDM2/2</span></h1>
           <h1 className="text-sm font-semibold p-2 text-gray-400">Class Link:<span className="text-green-800">http//meet@google.com</span></h1>
 
            
              </div>



             {/* calender */}
           <div className="w-[500px] bg-white shadow-sm  rounded-lg h-64">      
           <div className="flex   justify-between items-center p-1   ">
        <h2 className="text-lg font-semibold p-2 text-green-800">Exam schedule</h2>
        <div className="flex items-center  ml-5 gap-3  text-gray-500 ">
          <ChevronLeft className="w-5 h-5 cursor-pointer hover:text-gray-700" />
          <span className="text-sm font-medium">March, 2021</span>
          <ChevronRight className="w-5 h-5 cursor-pointer hover:text-gray-700" />
        </div>
      </div>

      <div className="grid grid-cols-7 w-[430px] m-auto text-center text-gray-400 text-sm ">
        <div>Mon</div>
        <div>Tue</div>
        <div>Wed</div>
        <div>Thu</div>
        <div>Fri</div>
        <div>Sat</div>
        <div>Sun</div>
      </div>

      {days.map((week, i) => (
        <div key={i} className="grid grid-cols-7 w-[430px] m-auto  text-center mb-1">
          {week.map((day, j) => {
            const dateKey = `2021-03-${day.padStart(2, "0")}`;
            const hasEvent = events[dateKey];
            const isHovered = hoveredDate === dateKey;

             return (
              <div
                key={j}
                className={`relative px-2 py-2  text-[12px] rounded-full cursor-pointer transition ${
                  day === "15"
                    ? "bg-green-600 text-white"
                    : "hover:bg-gray-100 text-gray-700"
                }`}
                onMouseEnter={() => hasEvent && setHoveredDate(dateKey)}
                onMouseLeave={() => setHoveredDate(null)}>
                {isHovered && hasEvent && (
                  <div className="absolute left-1/2 -translate-x-1/2 -top-[85px] w-40 bg-white border border-gray-200 shadow-md rounded-lg p-2 text-left text-gray-700 text-xs z-10">
                    <h2 className="font-semibold">{hasEvent.title}</h2>
                    <p className="text-gray-500 mt-[2px]">
                      {hasEvent.details}
                    </p>
                    <p className="text-gray-500 mt-[2px]">
                      {hasEvent.time}
                    </p>
                  </div>
                )}

                {day}

                {hasEvent && (
                  <div className="absolute bottom-[1px] left-1/2 -translate-x-1/2 w-1 h-1 bg-green-600 rounded-full"></div>
                )}
              </div>
            );
          })}
        </div>
      ))}

      </div>         
         </div>
      </div>
       </div>

      {/* Box 3 */}
        <div className="w-[25%] h-full">
          <div className="flex flex-col">
            <div className="w-68 flex flex-row m-auto mt-4 h-10 rounded-sm shadow-sm bg-white">
              <img className="p-2" src="src/assets/search_24dp_999999_FILL0_wght500_GRAD0_opsz24.png" alt="" />
              <span className="text-gray-500 mt-2">Search here..</span>
            </div>
            <h1 className="text-lg font-semibold p-5 text-green-800">Upcoming Classes</h1>
             <h1 className="text-sm font-semibold ml-5 text-gray-400">15 March</h1>
            <div className="bg-white rounded-2xl shadow-md p-4 ml-4 w-[350px]">
               <div className="flex items-start justify-between mb-4">
        <h2 className="text-green-800 font-semibold text-lg">09:00</h2>
        <div className="ml-3">
          <div className="flex items-center">
            <div className="w-1 h-12 bg-yellow-500 mr-5 rounded-full "></div>
            <div className="flex-flex-col">
            <p className="text-gray-400 text-sm">GDM 2nd semester</p>
             <p className="text-green-800 font-medium ">
            One-line Drawing Method
          </p></div>
          </div>
         
        </div>
      </div>
      <div className="flex items-start justify-between">
        <h2 className="text-green-800 font-semibold text-lg">12:00</h2>
        <div className="ml-3">
          <div className="flex items-center">
            <div className="w-1 h-12 bg-green-500 rounded-full mr-7"></div>
            <div className="flex-flex-col">
            <p className="text-gray-400 text-sm">GDM 4th semester</p>
             <p className="text-green-800 font-medium ">
            Continuous Line Drawing
          </p></div>
          </div>
          
        </div>
      </div>
       </div>
       

         <h1 className="text-sm font-semibold ml-5 mt-3 text-gray-400">17 March</h1>
            <div className="bg-white rounded-2xl shadow-md p-4 ml-4 w-[350px]">
               <div className="flex items-start justify-between mb-4">
        <h2 className="text-green-800 font-semibold text-lg">02:00</h2>
        <div className="ml-3">
          <div className="flex items-center">
            <div className="w-1 h-12 bg-yellow-500 mr-5 rounded-full "></div>
            <div className="flex-flex-col">
            <p className="text-gray-400 text-sm">GDM 2nd semester</p>
             <p className="text-green-800 font-medium ">
            One-line Drawing Method
          </p></div>
          </div>
        </div>
      </div>
      <div className="flex items-start justify-between">
        <h2 className="text-green-800 font-semibold text-lg">3:00</h2>
        <div className="ml-3">
          <div className="flex items-center">
            <div className="w-1 h-12 bg-green-500 rounded-full mr-7"></div>
            <div className="flex-flex-col">
            <p className="text-gray-400 text-sm">GDM 4th semester</p>
             <p className="text-green-800 font-medium ">
            Continuous Line Drawing
          </p></div>
          </div>
        </div>
      </div>
       </div>
          {/* noticeboard */}
        <h1 className="text-lg font-semibold ml-5 mt-3 text-green-800">Notice Board</h1>
        <div className="flex flex-col ml-2 gap-3 p-3">
          <div className="w-[340px] h-15 flex flex-row gap-2 rounded-sm shadow-sm bg-white">
            <img className="w-12 h-11 rounded-sm m-2 " src="src/assets/bird-8788491_1280.jpg" alt="" />
            <div className="flex flex-col">
            <p className="text-sm w-[200px] font-semibold text-green-800 ">
              Virtual stem club for Gr-5 with Destination Exploration</p>
               <p className="text-[12px] text-gray-400 ">
                WED,FEB 24,2021,   12.00pm-1.00pm
              </p>
            </div>
          </div>

           <div className="w-[340px] flex flex-row gap-2 h-15 rounded-sm shadow-sm bg-white">
             <img className="w-12 h-11 rounded-sm m-2 " src="src/assets/288408911.jpg" alt="" />
            <div className="flex flex-col">
            <p className="text-sm w-[250px] font-semibold text-green-800 ">
              Art Now series present Catherine Burgess </p>
               <p className="text-[12px] text-gray-400 ">
                WED,FEB 24,2021,   12.00pm-1.00pm
              </p>
            </div>
          </div>

           <div className="w-[340px] h-15 flex flex-row gap-2 rounded-sm shadow-sm bg-white">
            <img className="w-12 h-11 rounded-sm m-2 " src="src/assets/images.jfif" alt="" />
            <div className="flex flex-col">
            <p className="text-sm w-[200px] font-semibold text-green-800  ">
              Virtual stem club for Gr-5 with Destination Exploration</p>
               <p className="text-[12px] text-gray-400 ">
                WED,FEB 24,2021,   12.00pm-1.00pm
              </p>
            </div>
          </div>
        </div>
          </div>
        </div>
    </div>
  );
};

export default Dashboard;
