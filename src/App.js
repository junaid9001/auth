import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import { Routes,Route, useNavigate } from "react-router-dom";
import About from "./about";

function App() {
  const [store, setstore] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:4000/users").then((res) => setstore(res.data));
  }, []);
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [error, seterror] = useState("");
  const hello = useNavigate();

  function redirect() {
    hello("/about");
  }

  function handle(e) {
    e.preventDefault();

    if (store.some((user) => user.name === name && user.email === email)) {
      seterror("");
      redirect();
    } else {
      seterror("invalid data");
    }
  }

  return (
    <>
     
      <form onSubmit={handle}>
        <label>name</label>
        <input value={name} onChange={(e) => setname(e.target.value)} />

        <label>email</label>
        <input value={email} onChange={(e) => setemail(e.target.value)} />
        <button type="submit">submit</button>
        <p>{error}</p>
       
         
          
      
      </form>
      <Routes>
       <Route path="/about" element={<About/>}/>
        </Routes>
    </>
  );
}

export default App;
