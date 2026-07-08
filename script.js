import { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);       // 할 일 목록 (배열)
  const [inputValue, setInputValue] = useState(''); // 입력창 값

  function addTodo() {
    if (inputValue === '') return;

    const newTodo = {
      id: Date.now(),   // 고유 id (현재 시간을 숫자로, 겹칠 일 없음)
      text: inputValue,
    };

    setTodos([...todos, newTodo]); // 기존 목록 + 새 항목
    setInputValue('');             // 입력창 비우기
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  return (
    <div>
      <h1>할 일 목록</h1>

      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="할 일을 입력하세요"
      />
      <button onClick={addTodo}>추가</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => deleteTodo(todo.id)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;