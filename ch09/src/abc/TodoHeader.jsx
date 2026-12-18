import { useState } from "react";
import "./todoheader.css";

function TodoHeader({ setTodoObj, modificationId }) {

    const [todoform, setTodoform] = useState("");

    const handleTodoformOnChange = (e) => {
        if (e.target.value.length > 25) {
            return;
        }
        setTodoform(e.target.value);
    };

    const handleAddOnClick = () => {
        // const newId = todoObj.lastId + 1;

        // const newTodo = {
        //     id: newId,
        //     content: todoform,
        //     isComplete: false,
        // }

        // const newTodos = [...todoObj.todos, newTodo]

        // setTodoObj({
        //     lastId: newId,
        //     todos: newTodos,
        // });

        // setTodoObj({
        //     lastId: todoObj.lastId + 1,
        //     todos: [...todoObj.todoos, {
        //         id: todoObj.lastId + 1,
        //         content: todoform,
        //         isComplete: false,
        //     }],
        // });

        if (modificationId !== 0) return;


        setTodoform("");
    }

    const handleTodoFormEnterKeyDown = (e) => {
        // console.log(e);
        if (e.key === "Enter") {
            handleAddOnClick();
        }
    }

    return <div className="todo-header">
        <input type="text" value={todoform} placeholder="내용을 입력하세요.(최대 25자)" onChange={handleTodoformOnChange} onKeyDown={handleTodoFormEnterKeyDown} />
        <button onClick={handleAddOnClick} disabled={modificationId !== 0}>추가</button>
    </div>
}

export default TodoHeader;