import Collage from "./Collage"

function App(){

  const collegeData = [
    {
      name:"IET Alwar",
      city: "Alwar",
      website:"www.iet.com",
      student:[
        {
        name:"Anil shidu",
        age:"29",
        email:"anil@test.com"
      },
       {
        name:"Petar",
        age:"20",
        email:"petar@test.com"
      },
       {
        name:"Bruch",
        age:"25",
        email:"bruce@test.com"
      }
      ]
    },
    {
      name:"IIT Delhi",
      city: "Delhi",
      website:"www.iit.com",
      student:[
        {
        name:"Anil shidu",
        age:"29",
        email:"anil@test.com"
      },
       {
        name:"Petar",
        age:"20",
        email:"petar@test.com"
      },
       {
        name:"Bruch",
        age:"25",
        email:"bruce@test.com"
      }
      ]
    },
    {
      name:"HCIET Hisar",
      city: "Hisar",
      website:"www.kciet.com",
      student:[
         {
        name:"Anil shidu",
        age:"29",
        email:"anil@test.com"
      },
       {
        name:"Petar",
        age:"20",
        email:"petar@test.com"
      },
       {
        name:"Bruch",
        age:"25",
        email:"bruce@test.com"
      }
      ]
    }
  ]
 
  return(
    <div>
      <h1>Nested Looping with Component</h1>
         {
          collegeData.map((collage, index)=>(
            <div key={index}>
              <Collage collage={collage}/>
            </div>
          ))
         }
    </div>
  )
}



export default App
