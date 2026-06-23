import { useState} from "react";
import User from "./User";

function App(){
const [display, setDisplay]= useState(true);

  return(
    <div>
        <h1>Toggle in React js</h1>
        {/* {
          display? <h1>Anil Shidu</h1>: <h1>no user name</h1>
        } */}
        <button onClick={()=>setDisplay(!display)}>Toggle</button>
        {display?<User/>:null}
    </div>
  )
}



export default App
