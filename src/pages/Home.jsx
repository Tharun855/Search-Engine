import DocutorCard from "../components/DocutorCard";
import { useEffect, useState } from "react";
function Home() {
  let [doctorData, setDoctorData] = useState([]);
  let [searchDoctor, setSearchDoctor] = useState("");
  useEffect(() => {
    fetch("https://api-bdti.onrender.com/doctors")
      .then((resp) => resp.json())
      .then((data) => {setDoctorData(data)})
      .catch((error) => (console.log(error)))
  }, [])
 let filterDoctor = doctorData.filter((doctor) =>{
  return doctor.name.toLowerCase().includes(searchDoctor.toLowerCase())
 })
 let container = {
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "20px",
  margin: "20px",
  border: "1px solid black",
  padding: "20px",
  borderRadius: "10px"

 }
  return (
    
    <div>
      <center>
        <label style={{fontSize:"20px", fontWeight:"bold"}}>Search Doctor</label>
       <input type="text" name="serach" id="search" onChange={(e) => {
          setSearchDoctor(e.target.value) }}
        style={{width:"300px", height:"30px", borderRadius:"5px", marginLeft:"10px" , border:"2px solid blue"}}/>
      </center>
      <div style={container}>
         {filterDoctor.length > 0 ? (filterDoctor.map((doctor) => (
          <DocutorCard
            key={doctor.id} name={doctor.name}
            salary={doctor.salary} gender={doctor.gender}
            age={doctor.age}
          />
        ))) : (<h1>No Doctor Found</h1>
         )}
      </div>
    </div>
  )
   
  
}

export default Home;
