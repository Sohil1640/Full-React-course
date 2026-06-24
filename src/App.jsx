import { useState } from "react"
import Collage from "./Collage"
import User from "./User"
import Student from "./Student"


function App(){
    //let userName="Anil Sidhu";
  // let age=29;
  // let email= "anil@test.com"
    // let userObject={
    //   name:"anil sidhu",
    //   age:"29",
    //   email:"anil@.com"
    // }

    let collageNames=['IET','DU','IIT','NIT','MIT']
    const [student ,setStudent]=useState();
  return(
    <div>
      <h1>Props in React js</h1>
     { student && <Student name={student}/>}
     <button onClick={()=>setStudent(student ? undefined : "basker")}>Update student name</button>
       {/* <User name={userName} age={age} email={email}/>
       <User user={userObject}/>
       <Collage name={collageNames[0]}/>
       <Collage name={collageNames[1]}/>
       <Collage name={collageNames[2]}/> */}
       
    </div>
  )
}



export default App
