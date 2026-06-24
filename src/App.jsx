import { useState } from "react"




function App(){
  
 const [gender, setGender]= useState("male");
 const [city, setCity]= useState("delhi");
  return(
    <div>
      <h1>Handle Radio and Dropdown</h1>
         <h4>Select Gender</h4>
         <input type="radio" name="gender" onChange={(event)=>setGender(event.target.value)} value={"male"} checked={gender=="male"} id="male" />
         <label htmlFor="male">Male</label>

         <input type="radio" name="gender"  onChange={(event)=>setGender(event.target.value)} value={"female"} checked={gender=="female"} id="female" />
         <label htmlFor="female">Female</label>
         <h2>Selected Gender : {gender}</h2>
         <br />
         <br />
         <select onChange={(event)=>setCity(event.target.value)} defaultValue={"gurugram"}>
          <option value="noida">Noida</option>
         <option value="gurugram">Gurugram</option>
         <option value="delhi">Delhi</option>
         </select>
         <h2>Selected City :{city}</h2>
    </div>
  )
}



export default App
