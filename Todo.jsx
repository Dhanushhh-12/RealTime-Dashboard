import { useState } from "react";
import "./todo.css";


function Todo() {
    let [list, setlist] = useState([])
   

    let savelist = (event) => {

        let Todo = event.target.Todo.value;
        if (!list.includes(Todo)) 
            {
            let final=[...list,Todo]
            setlist(final)
        }
        else {
            alert("List is There!")
        }

        event.preventDefault();
    }

    let listname = list.map((value,index) => {
        
        return (
            <Todolist value={value} key={index} index={index} 
            list={list}
            setlist={setlist}
            />
        )
    })


    return (
        <div className="div">
            <h1 className="list">TODO LIST</h1>
            <form onSubmit={savelist} className="form">
                <input type="text" name='Todo' /> <button className="btt">Save</button>
            </form>
            <div>

                {listname}

            </div>

        </div>
    );

}
export default Todo;

function Todolist({value,index,list,setlist}) {
    let[status,setstatus]=useState(false);
    let deleterow=()=>{
        let data=list.filter((v,i)=> i!=index)
        setlist(data);
    }
    let checkstauts=()=>{

    }
    return (
        <div lassName="li">
            <li >{value}
          
            
             <span onClick={deleterow}  className="bin"> &#128465; </span>
             </li>
             
        </div>
    )
}

