import { useState } from "react"
import User from "./User"




function App(){
  
 const userData=[
  {name:"anil",
    age:"29",
    email:"anil@gmail.com",
    id:1
  },
  {name:"sam",
    age:"25",
    email:"sam@gmail.com",
    id:2
  },
  {name:"petar",
    age:"27",
    email:"petar@gmail.com",
    id:3
  },
  {name:"bruce",
    age:"30",
    email:"bruce@gmail.com",
    id:4
  }
 ]
  return(
    <div>
      <h1>Reuse Component in Loop</h1>
      {
        userData.map((user)=>(
          <div>
            <User user={user}/>
          </div>
        ))
      }
      {/* <h1>Loop in JSX with Map Function</h1> */}
      {/* <table border="1">
        <thead>
          <tr>
            <td>Id</td>
            <td>Name</td>
            <td>Email</td>
            <td>Age</td>
          </tr>
        </thead>
        <tbody>
          {
            userData.map((user)=>(
              <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.age}</td>
          </tr>
            ))
          }
        </tbody>
      </table>
      <h1>Dummy Data</h1>
      <table border="1">
        <thead>
          <tr>
            <td>Id</td>
            <td>Name</td>
            <td>Email</td>
            <td>Age</td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Anil</td>
            <td>anil@gmail.com</td>
            <td>29</td>
          </tr>
        </tbody>
      </table> */}
         
    </div>
  )
}



export default App
