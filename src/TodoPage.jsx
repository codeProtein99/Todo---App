import { useState } from "react";
import TodoItem from "./TodoItem";
import { Plus, Rabbit, Trash } from "lucide-react";

const TodoPage = () => {

    //state for the todo tasks we are going to put in the input box:
    const [todos, setTodos] = useState([]);

    function handleFormSubmit(e) {
        e.preventDefault();

        //To collect the Todo box text:
        const todoText = e.target['todoText'].value;

        if (!todoText) return;

        console.log(`value1: ${todoText}`);

        //Logic to put the Todo elements in the array:
        //We just create a new array in whicc we add all previous elements and also add the latest element written by the user
        const newTodos = [...todos, {
            text: todoText,
            id: crypto.randomUUID(), //For creating unique ID each time a new member is added
            completed: false //This is the property that the task is completed or not
        }];
        setTodos(newTodos);

        console.log(todos);

        //Reset the form once we get the input value from the form:
        e.target.reset();

    }

    function onTodoToggle(id, checked) {

        // console.log(`ID: ${id} checked: ${checked}`)

        //Since we need to make the component re-render we need to make new array and set our state to that new array
        const newTodos = todos.map(item => {
            if (item.id === id) {
                return { ...item, completed: checked }
            }
            return item;
        })

        setTodos(newTodos);
    }

    //Deleting the element:
    function onTodoDelete(id) {
        const newTodos = todos.filter(item => item.id !== id);
        setTodos(newTodos);
    }

    //TO display something when no element is added.
    const emptyState = <div className="mt-18 flex flex-col items-center gap-8 text-secondary-text">
        <Rabbit size={40} />
        <p>Your Todo is empty...</p>
    </div>

    //To count how many number of completed todos are there:
    const compltedTodos = todos.filter(item => item.completed === true).length;

    //To check if the todos array is empty making a variable
    const isTodosEmpty = todos.length == 0;

    //To Delete all the Todos:
    function handleDeleteAll() {
        setTodos([]);
    }

    //Sort the Todos using a comparator:

    //Comparator function for deciding the method to sort the array of objects i.e. Todos
    const compareFunction = (a, b) => a.text.localeCompare(b.text);

    function handleSortTodos() {
        const newTodos = [...todos];
        newTodos.sort(compareFunction)
        setTodos(newTodos);
    }

    //Check if the todos are sorted:
    const isTodoSorted = todos.every((todo, index, arr) => {
        return index === 0 || compareFunction(arr[index - 1], todo) <= 0;
    })

    //Handling the call from child for Editing the Todos:
    function handleUpdateTodoText(id, todoText) {

        //If text is empty
        if (!todoText) return;

        const newTodos = todos.map(item => {
            if (item.id === id) {
                return { ...item, text: todoText };
            }
            return item;
        })
        setTodos(newTodos);
    }

    //Handling the move up functionality:
    function onMoveUp(index) {

        if (index == 0) return;
        const newTodos = [...todos];
        //Swapping 2 elements works as [a,b] = [b,a] so here we will just swap 2 elements of the array:
        [newTodos[index], newTodos[index - 1]] = [newTodos[index - 1], newTodos[index]];
        setTodos(newTodos);

    }

    //Handling the move down functionality:
    function onMoveDown(index) {

        if (index == 0) return;
        const newTodos = [...todos];
        //Swapping 2 elements works as [a,b] = [b,a] so here we will just swap 2 elements of the array:
        [newTodos[index], newTodos[index + 1]] = [newTodos[index + 1], newTodos[index]];
        setTodos(newTodos);

    }

    return (
        <div className="max-w-2xl mx-auto p-10 lg:p-12 space-y-6">
            <h1 className="text-center font-display text-6xl font-bold text-accent">Super Todo</h1>
            <p className="text-center text-lg font-light text-secondary-text italic">Manage your todos with ease!</p>

            <form
                className="bg-gray-700 rounded-lg px-6 py-4 flex justify-between gap-4"
                onSubmit={handleFormSubmit}>
                <input
                    className="flex-1 focus:outline-none font-body"
                    type="text" placeholder="Enter your Todo" name="todoText" required />
                <button className="bg-accent p-3 text-black font-bold rounded-lg cursor-pointer hover:bg-accent-hover transition-all">
                    <Plus />
                </button>
            </form>

            <div className="flex justify-center gap-6">
                {!isTodoSorted &&
                    <button
                        className="px-4 py-2 ring-2 ring-accent rounded-lg cursor-pointer hover:bg-accent hover:text-black hover:font-bold"
                        onClick={handleSortTodos}>Sort Todos</button>}
                {!isTodosEmpty &&
                    <button
                        className="px-4 py-2 ring-2 ring-red-500 rounded-lg flex gap-2 items-center hover:bg-red-400 hover:ring-red-400 hover:text-black hover:font-bold"
                        onClick={handleDeleteAll}>
                        <Trash size={24} />
                        Delete All</button>}
            </div>

            {!isTodosEmpty && <p className="text-secondary-text text-right my-10">
                {compltedTodos}/{todos.length} Completed
            </p>}

            {(!isTodosEmpty) ? (
                <div className="space-y-4">
                    {todos.map((item, index) => (
                        <TodoItem key={item.id} item={item}
                            onTodoToggle={onTodoToggle}
                            onTodoDelete={onTodoDelete}
                            onTodoTextUpdate={handleUpdateTodoText}
                            onMoveUp={onMoveUp}
                            onMoveDown={onMoveDown}
                            index={index}
                            length={todos.length}
                        />
                    ))}
                </div>
            ) : emptyState}

        </div>
    )
}

export default TodoPage;