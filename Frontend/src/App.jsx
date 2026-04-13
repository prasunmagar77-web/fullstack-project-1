import { useEffect } from "react";
import { useState } from "react";
import axios from 'axios'


const App = () => {
  const [jocks, setJocks] = useState([]);

  useEffect( () => {
     axios.get("/api/jocks")
      .then(resp => {
        setJocks(resp.data)
      })
      .catch((error) => {
        console.log(error);
      })
  }, [])
  return (
    <>
      {jocks.map((obj) => {
        return (
          <div key={obj.id}>
            <h1>{obj.title}</h1>
            <h4>{obj.content}</h4>
          </div>
        )
      })}
    </>
  )
}

export default App
