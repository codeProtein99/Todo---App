import { Check, ChevronDown, ChevronUp, SquarePen, Trash, X } from "lucide-react";
import { useState } from "react";
import CheckBox from "./CheckBox";

const TodoItem = ({ item, onTodoToggle, onTodoDelete, onTodoTextUpdate, onMoveUp, onMoveDown, index, length }) => {

    const [showEditTodo, setShowEditTodo] = useState(false);

    //Handling the Edit Functionality:
    function handleEditFormSubmitted(e) {
        e.preventDefault();
        const todoText = e.target['editTodo'].value;

        //Now we will notify the parent that we want to edit something in the todo
        onTodoTextUpdate(item.id, todoText); // This function takes the value 

        setShowEditTodo(false);
    }

    //the Component that should be returned under normal circumstances:
    const todoItemDiv = (
        <div className="flex gap-4 justify-between items-center hover:bg-gray-700 rounded-lg px-4 py-2 group">
            <div className="flex flex-col gap-1 text-secondary-text">
                <button
                    className="hover:bg-gray-700 cursor-pointer p-1 rounded-md"
                    disabled={index == 0} onClick={() => onMoveUp(index)}>
                    <ChevronUp />
                </button>
                <button
                    className="hover:bg-gray-700 cursor-pointer p-1 rounded-md"
                    disabled={index == length - 1} onClick={() => onMoveDown(index)}>
                    <ChevronDown />
                </button>
            </div>

            <div className="flex-1 flex gap-4 items-center">
                {/* <input className="size-6" checked={item.completed} type="checkbox" onChange={(e) => onTodoToggle(item.id, e.target.checked)} id={item.id} /> */}
                <CheckBox
                    id={item.id} checked={item.completed}
                    onChange={(e) => onTodoToggle(item.id, e.target.checked)}
                    label={item.text}
                />
                {/* <label
                    className="text-lg"
                    htmlFor={item.id}
                    style={{ textDecoration: item.completed ? 'line-through' : 'none' }}>
                    {item.text}
                </label> */}
            </div>

            <div className="hidden group-hover:flex group-hover:gap-2 group-hover: items-center">
                <button onClick={() => setShowEditTodo(prev => !prev)}>
                    <SquarePen />
                </button>
                <button onClick={() => onTodoDelete(item.id)}> <Trash color="red" /> </button>
            </div>

        </div>
    );

    //When we click on the edit button we need to show some form:
    const todoEditForm = (
        <div className="flex justify-between items-center bg-gray-700 px-4 py-2 min-h-20 rounded-lg group">
            <form className="flex-1 flex items-center gap-2 px-2" onSubmit={handleEditFormSubmitted}>
                <input required className="flex-1 border-2 border-secondary-text px-4 py-2 rounded-lg font-body" type="text" name="editTodo" defaultValue={item.text} />
                <button className="bg-hover"> <Check /> </button>
            </form>
            <button className="text-red-500" onClick={() => setShowEditTodo(false)}> <X /> </button>
        </div>
    )

    return (
        <div className="border-t border-secondary-text pt-3">
            {showEditTodo ? todoEditForm : todoItemDiv}
        </div>
    );
}

export default TodoItem;