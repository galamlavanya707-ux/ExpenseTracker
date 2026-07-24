import {BrowserRouter,Routes,Route } from "react-router-dom";
import Signup from "./Components/Signup.jsx";
//import Header from "./Header.jsx";
import AddTransaction from "./Components/AddTransaction.jsx";
//import ToDOList from "./ToDoList";
function App() {
   
    return(
      <>  
   
   <BrowserRouter>
        <Routes>
          <Route path="/" element={<Signup/>}/>
            <Route path="/AddTransaction" element={<AddTransaction/>}/>
        </Routes>
    </BrowserRouter>
      
      </>
    );       
  }
export default App;