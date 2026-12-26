
import Home from './components/Home.jsx'
import Rooms from './components/Rooms.jsx'
import {BrowserRouter,Routes,Route} from 'react-router'
import "./App.css";
import Facilities from './components/Facilities.jsx';

function App (){
  
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/rooms" element={<Rooms/>}/>
      <Route path="/Facilities" element={<Facilities/>}/>
    </Routes>
    </BrowserRouter>
  
   ) 
}

export default App;