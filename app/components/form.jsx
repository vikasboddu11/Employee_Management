'use client'

import AddUserForm from '@/app/components/adduser'

function Form({ onSuccess, onClose }) {
  return <AddUserForm onSuccess={onSuccess} onClose={onClose} />
}

export default Form
