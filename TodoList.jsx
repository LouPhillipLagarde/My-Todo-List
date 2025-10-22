import React, { useState } from 'react';
import './TodoList.css';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [headingInput, setHeadingInput] = useState('');
  const [listInputs, setListInputs] = useState({});
  const handleAddTodo = () => {
    if (headingInput.trim() !== '') {
      setTodos([...todos, { heading: headingInput.trim(), lists: [] }]);
      setHeadingInput('');
    }
  };
  const handleListInputChange = (index, value) => {
    setListInputs({ ...listInputs, [index]: value });
  };
  const handleAddList = (index) => {
    const input = listInputs[index];
    if (input && input.trim() !== '') {
      const newTodos = [...todos];
      newTodos[index].lists.push(input.trim());
      setTodos(newTodos);
      setListInputs({ ...listInputs, [index]: '' });
    }
  };
  const handleDeleteTodo = (index) => {
    const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  };

  return (
    <div className="todo-container">
      <h1>My Todo List</h1>

      {/* Heading input */}
      <div className="input-container">
        <input
          type="text"
          className="heading-input"
          placeholder="Enter Heading"
          value={headingInput}
          onChange={(e) => setHeadingInput(e.target.value)}
        />
        <button onClick={handleAddTodo}>Add Heading</button>
      </div>

      {/* Todo headings and lists */}
      <div className="todo_main">
        {todos.map((todo, index) => (
          <div key={index} className="todo-card">
            <h3>{todo.heading}</h3>
            <button
              className="delete-button-heading"
              onClick={() => handleDeleteTodo(index)}
            >
              Delete Heading
            </button>

            {/* Display list items */}
            <ul>
              {todo.lists.map((item, listIndex) => (
                <li key={listIndex}>
                  <p>{item}</p>
                </li>
              ))}
            </ul>

            {/* Add List input */}
            <div className="heading_todo">
              <input
                type="text"
                placeholder="Enter List Item"
                value={listInputs[index] || ''}
                onChange={(e) => handleListInputChange(index, e.target.value)}
              />
              <button
                className="add-list-button"
                onClick={() => handleAddList(index)}
              >
                Add List
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;