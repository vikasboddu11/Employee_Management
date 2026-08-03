'use client'

import React, { useReducer, useState } from 'react'





const initialState = {
  firstName: '',
  lastName: '',
  email: '',
  salary: '',
  birthday: '',
  status: 'active',
}

const formReducer = (state, action) => {
    switch(action.type){
        case "UPDATE_FIELD":
            return{
                ...state,
                [action.field]: action.value
            }

        case "RESET_FORM":
            return initialState

        default:
            return state
    }
}


function AddUserForm({ onSuccess, onClose }) {

    const [formData, dispatch] = useReducer(formReducer, initialState)
    const [error, setError] = useState("")

    const handleChange = (e)=> {
        dispatch({
            type: "UPDATE_FIELD",
            field: e.target.name,
            value: e.target.value
        })
    }

    const handleForm = async(e) => {
        e.preventDefault()
        setError("")
        for(let key in formData){
            if(formData[key] === ''){
              setError("please fill all the fields")
              return
            }
        }
        console.log(formData)
        try {
          const res = await fetch("/api/employees", {
          method: "POST",
          headers: {'content-type': 'application/json'},
          body: JSON.stringify(formData)
          })
          const data = await res.json()

          if(!res?.ok || data.success === false){
            setError(data.message)
            return
          }
          alert(data.message)
          onSuccess()
          onClose?.()
          dispatch({type: "RESET_FORM"})
        } catch (error) {
          setError(error.message || "Something went wrong. Please try again.")
        }
    }

  return (
    <div className="w-full mt-6">
      {
        error && <p className='text-red-500'>{error}</p>
      }
      <form onSubmit={handleForm} className="w-full border-t pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            name="firstName"
            placeholder="FirstName"
            value={formData.firstName}
            onChange= {handleChange}
            className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <input
            type="text"
            name="lastName"
            placeholder="LastName"
            value={formData.lastName}
            onChange= {handleChange}
            className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange= {handleChange}
            className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <input
            type="number"
            name="salary"
            placeholder="Salary"
            value={formData.salary}
            onChange= {handleChange}
            className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <input
            type="date"
            name="birthday"
            value={formData.birthday}
            onChange= {handleChange}
            className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="status" value="active" checked= {formData.status === "active"} onChange={handleChange}/>
              <span>Active</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="status" value="inactive" checked= {formData.status === "inactive"} onChange={handleChange} />
              <span>Inactive</span>
            </label>
          </div>
        </div>

        <div className="mt-6">
          <button
            type="submit"
            className="bg-green-500 text-white w-2/6 px-6 py-2 rounded-md hover:bg-gray-50 hover:text-black border border-green-500 cursor-pointer transition"
          >
            ADD
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddUserForm
