import { useState } from "react";
import "./todolist.css";
import { FaPen, FaTrash, FaCheck } from "react-icons/fa";
import { CgClose } from "react-icons/cg";

function TodoList({ todoObj, setTodoObj, modificationId, setModificationId }) {
    // const [modificationId, setModificationId] = useState(0);
    const [modifyForm, setmodifyForm] = useState("");
    // const [mode, setMode] = useState("R"); // R 읽기모드, M 수정모드

    const handleModifyFormChange = (e) => {
        if (e.target.value.length > 25) {
            return;
        }
        setmodifyForm(e.target.value);
    }

    const handleCompleteOnChange = (e, todoId) => {
        setTodoObj((prev) => ({
            ...prev,
            todos: prev.todos.map(todo => {
                if (todo.id === todoId) {
                    return {
                        ...todo,
                        isComplete: e.target.checked,
                    }
                }
                return todo;
            }),
        }));
    };

    const handleOnEditClick = (todoId) => {
        setModificationId(todoId);
        setmodifyForm(todoObj.todos.find(todo => todo.id === todoId).content);
    }


    const handleOnDeleteClick = (todoId) => {
        setTodoObj((prev) => ({
            ...prev,
            todos: prev.todos.filter(todo => todo.id !== todoId),
        }));
    };

    const handleOnCheckClick = () => {
        setTodoObj((prev) => ({
            ...prev,
            todos: prev.todos.map(todo => {
                if (todo.id === modificationId) {
                    return {
                        ...todo,
                        content: modifyForm,
                    }
                }
                return todo;
            }),
        })
        );
        setModificationId(0);
    }

    const handleOnCancelClick = () => {
        setmodifyForm("");
        setModificationId(0);
    }

    const handleTodoFormEnterKeyDown = (e) => {
        // console.log(e);
        if (e.key === "Enter") {
            handleOnCheckClick();
        }
    }


    return <ul className="todo-list">
        {
            todoObj.todos.map(todo => (
                <li key={todo.id}>
                    {modificationId !== todo.id
                        ? <label>
                            <input type="checkbox" checked={todo.isComplete} onChange={(e) => handleCompleteOnChange(e, todo.id)} />
                            <p>{todo.content}</p>
                            <div>
                                <button onClick={() => handleOnEditClick(todo.id)}><FaPen /></button>
                                <button onClick={() => handleOnDeleteClick(todo.id)}><FaTrash /></button>
                            </div>
                        </label>
                        : <label>
                            <input type="text" value={modifyForm} onChange={handleModifyFormChange} onKeyDown={handleTodoFormEnterKeyDown} />
                            <div className="confirm-buttons">
                                <button onClick={handleOnCheckClick} ><FaCheck /></button>
                                <button onClick={handleOnCancelClick}><CgClose /></button>
                            </div>
                        </label>}
                </li>
            ))
        }
    </ul>
}

export default TodoList;