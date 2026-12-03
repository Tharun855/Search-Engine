import { useState } from "react";
function AddDoctor() {
  const [name, setName] = useState("");
  const [salary, setSalary] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");


  let handleData = (e) => {
     e.preventDefault()
     console.log("Name:", name);
     console.log("Salary:", salary);
     console.log("Age:", age);
     console.log("Gender:", gender);
     
     setName("");
     setSalary("");
     setAge("");
     setGender("");
  }

  return (
    <>
      <form className="doctor-form" onSubmit={handleData}>
        <h2>Add Doctor</h2>
        <input
          className="form-input"
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <input
          className="form-input"
          type="number"
          placeholder="Enter Salary"
          value={salary}
          onChange={(event) => setSalary(event.target.value)}
        />
        <input
          className="form-input"
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(event) => setAge(event.target.value)}
        />
        <input
          className="form-input"
          type="text"
          placeholder="Enter Gender"
          value={gender}
          onChange={(event) => setGender(event.target.value)}
        />
        <button className="submit-button" type="submit">Add Doctor</button>
      </form>
    </>
  );
}

export default AddDoctor;

