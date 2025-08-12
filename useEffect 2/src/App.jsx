import React, { useEffect, useState} from "react";

function App(){
  const [count, setCount] =useState(1);
  const [todo, setTodo] = useState(null);


  useEffect(()=> {
    fetch(`https://jsonplaceholder.typicode.com/todos/1/${count}`)
    .then(response => response.json())
    .then(data => setTodo(data))
    .catch((error) => console.error("Error fetching todo:", error));
  },[]);

  useEffect(() => {
  document.title = `Count: ${count}`;
}, [count]);

return (
  <div>
    <h1>Count: {count}</h1>
    <button onClick={() => setCount(count + 1)}>increase</button>

    <h2>Todo:</h2>
    {todo ? (
      <div>
        <p>ID: {todo.id}</p>
        <p>Title:{todo.title}</p>
        <p>Completed:{todo.completed ? "yess" : "No"}</p>
        </div>
    ) : (
      <p>Loadind todo.....</p>
    )}
  </div>
)
}
export default App;