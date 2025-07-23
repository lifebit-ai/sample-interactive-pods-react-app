import { useState } from 'react'
import { useSearchParams } from 'react-router-dom';

function App() {
  const [searchParams, setSearchParams] = useSearchParams();
  var paramsCounter = 0;
  
  if(searchParams.has("counter")) {
    paramsCounter = parseInt(searchParams.get("counter"));

    if(isNaN(paramsCounter)) {
      paramsCounter = 1;
    }
  }

  const [counter, setCounter] = useState(paramsCounter);

  const updateCounter = () => {
    const newCounterValue = counter + 1;

    setCounter(() => newCounterValue)

    setSearchParams((searchParamsCurrent) => {
      searchParamsCurrent.set("counter", newCounterValue.toString());

      return searchParamsCurrent;
    });
  }

  return (
    <div className='card'>
      <div className='title'>
        <h1>{counter == 0 ? "Hello world" : `You clicked the button ${counter} times`}</h1>
        <h4>This is a subtitle</h4>
        <p>This is the main route "/"</p>
        <div className='line'/>
      </div>
      <div className='content'>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni distinctio accusamus qui, est necessitatibus vitae alias quae ipsum dicta, facere, adipisci molestias. Voluptas repudiandae ullam sit optio, vero vel doloremque.</p>
        <button onClick={() => {
         updateCounter();
        }}
        style={{cursor: "pointer"}}>Click Me!</button>
      </div>
    </div>
  )
}

export default App
