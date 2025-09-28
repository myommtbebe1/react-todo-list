import React, { useState } from 'react'


const Form = ({submitTask}) => {
  const [userTask,setUserTask]=useState('')

  const formSubmitHandling =()=>{
    submitTask(userTask)
    setUserTask('')
  }


  return (
    <div>
        <h1 className='mb-3'>React Todo List</h1>
        <div className="row">
            <div className="col-6 offset-3">
                <input value={userTask} onChange={e=>setUserTask(e.target.value)} type="text" className='form-control' placeholder='enter task...'/>
            </div>
            <div className="col-3">
                <button onClick={()=>formSubmitHandling(userTask)} className='btn btn-primary'><i className="fa-solid fa-square-plus"></i> add</button>
            </div>

        </div>
    </div>

  )
}

export default Form