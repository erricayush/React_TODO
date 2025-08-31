import { useEffect, useState } from "react"
import "./Todo.css"
import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";


export const Todo=()=>{ 
    const[task,setTask]=useState([]);
    const[dateTime,setDateTime]=useState("");

   
    const handleFormSubmit=(inputValue)=>{
        if(!inputValue) return;
        if(task.includes(inputValue))  return;
        setTask((prev)=>[...prev,inputValue]);
    };
    

    useEffect(()=>{

    const interval= setInterval(()=>{
       const now=new Date();
        const formattedDate=now.toLocaleDateString();
        const formattedTime=now.toLocaleTimeString();

        setDateTime(`${formattedDate}-${formattedTime}`);
    },1000);

    return ()=>clearInterval(interval);

    },[]);

  //handle todo delete-----------------
    const handleTodoDelete=(value)=>{
        // console.log(item);
        console.log(value);
        const updatedTasks=task.filter((item)=>item!==value);
        setTask(updatedTasks);
        
    }
    
    const handleClearTodoData=()=>{
        setTask([]);
    };

    return(
         <section className="todo-container">
        <header>
            <h1 >Todo List</h1>
            <h2 className="date-time">{dateTime}</h2>
        </header>
        
        <TodoForm  onAddTodo={handleFormSubmit}/>


        <section className="myUnorderedList"> 
            <ul>
                {task.map((item)=>{
                    return(
                       <TodoList 
                       key={item} 
                       data={item} 
                       onhandleTodoDelete={handleTodoDelete} 
                       /> 
                    );
                })}
            </ul>
        </section>
        <section>
            <button className="clear-btn" onClick={handleClearTodoData}>Clear all</button>
        </section>

    </section>
    );
};
