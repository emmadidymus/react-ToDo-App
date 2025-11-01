import React, { useReducer, useState } from 'react';

function reducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [...state, { text: action.payload, id: Date.now() }];
    case 'DELETE':
      return state.filter((todo) => todo.id !== action.payload);
    default:
      return state;
  }
}

export default function App() {
  const [todos, dispatch] = useReducer(reducer, []);
  const [input, setInput] = useState('');

  function addTodo() {
    if (input.trim() === '') return;
    dispatch({ type: 'ADD', payload: input });
    setInput('');
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h1>📝 Todo App (useReducer)</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a task..."
      />
      <button onClick={addTodo}>Add</button>

      <ul style={{ listStyle: 'none', paddingTop: '20px' }}>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button
              onClick={() => dispatch({ type: 'DELETE', payload: todo.id })}
              style={{ marginLeft: '10px' }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
