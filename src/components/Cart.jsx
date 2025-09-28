

import React from 'react'

const Cart = ({tasks,deleteTask,updateTask}) => {
   
 const handleDeleteTask=(id)=>{
   // eslint-disable-next-line no-restricted-globals
   if(confirm("Are you sure?")){
    deleteTask(id)
   }
 }

  return (
    <div> 
       {
        tasks.map((task,index) => (
              <div key={task.id} className={task.complete ? 'list-group-item w-100 mt-3 shadow-sm bg-success text-decoration-line-through text-white':'list-group-item w-100 mt-3 shadow-sm'}>
                    <div className='row' >
                        <div className='col-9 offset-1'><input type="checkbox" onClick={()=>updateTask(task.id,!task.complete)} checked={task.complete==true}/> {task.task}</div>
                        <div className='col-2'><i className="fa-solid fa-xmark" onClick={()=>handleDeleteTask(task.id)}></i></div>
                    </div>
                </div>)  
        )
       }
    </div>
  )
}

export default Cart