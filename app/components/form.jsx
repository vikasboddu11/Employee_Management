'use client'

import AddUserForm from '@/app/components/adduser'
import UpdateUserForm from '@/app/components/updateuser'
import { useState } from 'react'




function Form() {

  const [flag, setFlag] = useState(true)
  const [success, setSuccess] = useState(false)

  return(
    <>

    {
      flag && <AddUserForm
      onSuccess = {() => {
        setSuccess(true)
        setFlag(false)
      }}
      />
    }

    {
      !flag && !success && <UpdateUserForm/>
    }
    </>
  )
}

export default Form
