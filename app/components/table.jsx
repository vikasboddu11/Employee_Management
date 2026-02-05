import React, { useEffect, useState } from 'react'
import { BiEdit, BiTrashAlt, BiLoaderAlt  } from 'react-icons/bi'
import UpdateUserForm from './updateuser'

function Table() {

    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const [employers, setEmployers] = useState([])
    const [editId, setEditId] = useState(null)

    const url = "http://localhost:3000/api/employees"
  
    const fetchEmployers = async () => {
      setLoading(true)
      try {
        setError("")
        setLoading(false)
        const res = await fetch(url)
        const data = await res.json()
        setEmployers(data)
      } catch (error) {
        setLoading(false)
        setError(error || "Data fetching failed. Try again.")
      }
    }

    const handleDelete = async (id) => {
      const confirmDelete = confirm("Are you sure You want to delete this employee?")
      if(!confirmDelete) return

      try {
        setLoading(true)
        setError("")
        const res = await fetch(`api/employees/${id}`, {
          method: "DELETE"
        })

        const data = await res.json()

        if(!res.ok || data.success === false){
          setError(data.message)
          return 
        }

        setEmployers(prev => prev.filter(employee => employee._id !== id))

        alert(data.message)

      } catch (error) {
        setError(error.message || "server error")
      } finally{
        setLoading(false)
      }
    }
  
    useEffect(() => {
      fetchEmployers()
    },[])

    const handleEdit = (id) => {
      setEditId(id)
    }

  return (
    <div className="w-full overflow-x-auto">
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20">
            <BiLoaderAlt className="text-4xl text-indigo-600 animate-spin" />
        </div>
      )}

      {
        editId && <UpdateUserForm
        id = {editId}
        onClose = {() => setEditId(null)}
        onUpdated = {fetchEmployers}
        />
      }
      
      {error && <p>{error}</p>}
      <div className="min-w-[900px] rounded-md overflow-hidden">
        <table className="w-full table-fixed border-collapse">
          <thead>
            <tr className="bg-gray-800 text-white text-center font-light">
              <th className="p-2">Name</th>
              <th className="p-2">Email</th>
              <th className="p-2">Salary</th>
              <th className="p-2">Birthday</th>
              <th className="p-2">Status</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {
              employers.map((employer) => {
                const {_id, firstName, lastName, email, salary, birthday, status } = employer

                return(
              <tr key={_id} className="border-b">
              <td className="text-center p-2 whitespace-nowrap">{firstName} {lastName}</td>
              <td className="text-center p-2 whitespace-nowrap">{email}</td>
              <td className="text-center p-2 whitespace-nowrap">{salary}</td>
              <td className="text-center p-2 whitespace-nowrap">{new Date(birthday).toLocaleDateString()}</td>

              <td className="text-center p-2">
                <button className={`text-white px-2 py-0.5 rounded-md text-sm whitespace-nowrap cursor-pointer ${status === "active"? "bg-green-500": "bg-red-500" }`} >
                  {status}
                </button>
              </td>

              <td className="p-2">
                <div className="flex justify-center gap-4 whitespace-nowrap">
                  <button onClick={() => handleEdit(_id)}>
                    <BiEdit size={22} className="text-orange-400 cursor-pointer" />
                  </button>
                  <button onClick={() => handleDelete(_id)}>
                    <BiTrashAlt size={22} className="text-red-600 cursor-pointer" />
                  </button>
                </div>
              </td>
            </tr>
                )
              })
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Table
