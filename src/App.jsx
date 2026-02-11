import { BrowserRouter, Route,Routes } from "react-router";
import Home from "./component/Home"
import Host from "./component/Host";
import Player from "./component/Player";

const App=()=>{
  return(
    <>
    <BrowserRouter>
    <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/host" element={<Host/>}/>
    <Route path="/player" element={<Player/>}/>
    </Routes>
    </BrowserRouter>
    
    </>
  )
}
export default App;