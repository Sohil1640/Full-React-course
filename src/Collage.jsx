import Student from "./Student"

const Collage=({collage})=>{
    return(
        <div style={{
            backgroundColor:"#ccc",
            padding:"20px",
            margin:"20px",
            borderBottom:"2px solid #000",
            borderRadius:"10px"
        }}>
            <h1>Name: {collage.name}</h1>
              <ul>
                <li>
                  <h3>City: {collage.city}</h3>
                </li>
                <li>
                  <h3>website: {collage.website}</h3>
                </li>
                <li>
                    <Student student={collage.student}/>
                </li>
              </ul>
        </div>
    )
}
export default Collage