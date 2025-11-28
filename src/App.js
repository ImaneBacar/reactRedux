import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo,deleteTodo } from "./Components/todoSlice";

function App() {

  const [text,setText] = useState("");
  const todos =useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const handleAddTodo = () => {
    if (text) {
      dispatch(addTodo(text));
      setText("");
    }
  }
  return (
    <div className="App">
      <h1>Todo App</h1>
      <input type="text" value={text} onChange={ (e) => setText(e.target.value)} placeholder="entre le todo" />
      <button onClick={handleAddTodo}>Add Todo </button>


      <div>
        <ul>
          {
            todos.map((todo)=> (
              <li key={todo.id}>
                  {todo.text}
                  <button onClick={() => dispatch(deleteTodo(todo.id))}> Delete </button>
              </li>

            ))
          }
        </ul>
      </div>
    </div>

  );
}

export default App;
