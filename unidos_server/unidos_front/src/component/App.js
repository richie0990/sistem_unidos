import logo from '../logo.svg';
import {useState} from "react"
import Inicio from "./Inicio"
import Welcome from "./Greeting"
function App() {
  const [greeting,setGreeting] = useState(false);
  const [user,setUser]= useState({})
  return (
    <div className="App">
      {
        greeting?
          <Welcome user={user}/>
        :
          <Inicio data={[setGreeting,setUser]}/>
          
      }
    </div>
  );
}

export default App;


//Panel administrativo
// COnectar la app con vercel
