import Home from "./pages/Home";
import './App.css';
import CreateChat from "./pages/CreateChat.jsx";
import JoinChat from "./pages/JoinChat.jsx"
import ChatRoom from "./pages/ChatRoom.jsx"

import {BrowserRouter,Routes,Route} from "react-router-dom";


function App(){
  return(
      <BrowserRouter>
          <Routes>
              <Route path={"/"} element={<Home/>}/>
              <Route path={"/Create-Chat"} element={<CreateChat/>}/>
              <Route path={"/Join-Chat"} element={<JoinChat/>}/>
              <Route path={"/Chat-Room"} element={<ChatRoom/>}/>
          </Routes>
      </BrowserRouter>
  );
}

export default App;