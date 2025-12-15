
import TodoText from "./components/todoText/todoText.jsx";
import TodoList from "./components/todoList/todoList.jsx";
import NavBar from "./components/navbar/navBar.jsx";

export default function AppTwo(){

  return (
    <>
    <NavBar />
  
      <h1 style = {{color:"green"}}>Todo App</h1>

      <TodoText />
      <TodoList />
    </>
  )
}