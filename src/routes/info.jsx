import { useEffect, useState } from "react"

function App() {
  const [description, setDescription] = useState("Retrieving data from external API ...");  

  async function getInfo() {
    const res = await fetch("https://randomuser.me/api");
    const data = await res.json();
    return data.results[0];
  }

  useEffect(() => {
    getInfo()
    .then((data) => {
      setDescription(() => `${data.name.title} ${data.name.first} ${data.name.last}`);
    })
    .catch(() => {
      setDescription(() => "Error getting the realtime information");
    })
  }, []);

  return (
    <div className='card'>
      <div className='title'>
        <h1>Info</h1>
        <h4>Here is an info page</h4>
        <p>Wow, so much information here!</p>
        <div className='line'/>
      </div>
      <div className='content'>
        <p>{description}</p>
      </div>
    </div>
  )
}

export default App
