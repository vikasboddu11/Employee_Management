'use client'

import React, { useState } from 'react'
import { BiUserPlus } from 'react-icons/bi'
import Table from '@/app/components/table'
import Form from '@/app/components/form'

function Home() {

  const [visible, setVisible] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const handleVisible = () => {
    setVisible(!visible)
  }

  const handleSuccess = () => {
    setRefreshKey(prev => prev + 1)
    setVisible(false)
  }

  return (
    <div className='mx-9'>
      <h1 className='text-3xl font-bold text-center py-9'>Employee Management</h1>
      <div className='container mx-auto flex justify-between py-5 border-transparent shadow-md rounded-lg px-3'>
        <div onClick={handleVisible}  className='left flex gap-3 p-1.5 bg-indigo-500 text-white px-4 py-2 border rounded-md hover:bg-indigo-50 hover:border-indigo-500 hover:text-black cursor-pointer transition-all duration-300 ease-in-out'>
          <button className='cursor-pointer'>Add Employee</button>
          <span><BiUserPlus size={24}></BiUserPlus></span>
        </div>
      </div>
      <div>
        {visible && <Form onSuccess={handleSuccess} onClose={() => setVisible(false)} />}
      </div>
      <div className='my-5'>
        <Table refreshKey={refreshKey} />
      </div>
    </div>
  )
}

export default Home