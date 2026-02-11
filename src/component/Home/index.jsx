import "./index.css"
import Host from "../Host"
import Player from "../Player";
import {Link} from "react-router";
import {Navigate} from 'react-router-dom'

const Home =()=>{

    const navigatetoHost=()=>{
         <Navigate to="/host"/>
    }
    const navigatetoPlayer =()=>{
        <Navigate to='/player'/>
    }
   
    return(
        <>
    <div className="body">
        <div className="card">
            <h1>Live Quiz</h1>
            <p>Open multiple tabs to experience real time updates </p>
            <div className="buttons">
            <Link to="/host">
            <button className="button1" onClick={navigatetoHost}>Start as Host</button>
            </Link>
            <Link to='/player'>
            <button className="button2" onClick={navigatetoPlayer}> Join as player</button>
            </Link>
            </div>
    </div>
        </div>
        </>
    )
}
export default Home