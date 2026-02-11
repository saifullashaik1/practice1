// import { useState,useEffect } from "react"
import Player from "../Player"
import McqData from "./McqData/index.jsx"
import './index.css'

const Questions =()=>{
    // const [leaddata,setleaddata] = useState([])
    console.log("Questions Components rendered")
    
    return(
         <div className="body">
            <div className="card">
                <ul className="ul">
                 {McqData.map((item)=>(
                    <Player key={item.id} objects={item} />
                 ))}   
                    
                </ul>
            </div>
        </div>
    )
    
}
export default Questions