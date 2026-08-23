
import { useState } from "react"
import Contador from "./Contador";
import Home from "./Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
function App() {
  const [greeting, setGreeting] = useState(false);
  const [user, setUser] = useState({})
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>

          <Route path="/" element={<Home setGreeting={setGreeting} setUser={setUser} greeting={greeting} user={user} />} />
          <Route path="/Admin/Unidos" element={<Contador />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;


//Panel administrativo
// COnectar la app con vercel
