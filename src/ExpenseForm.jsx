import React, { useState } from 'react'

const ExpenseForm = ({onAddExpense}) => {

    const[title,setTitle]=useState("")
    const[amount,setAmount]=useState("")

    const handleSubmit=(e)=>{
        e.preventDefault()
        if(title.trim()==="" && amount.trim()===""){
           return alert("Please fill in all fields.")
        }
        const newExpense={
            id:Date.now(),
            title,
            amount:parseFloat(amount)
        }
        onAddExpense(newExpense)
        setTitle("")
        setAmount("")


    }
  return (
   

    <form className="expense-form w-full" onSubmit={handleSubmit}>
    	<input className='border border-gray-300 rounded py-5 px-10 focus:outline-none focus:ring-2 focus:ring-blue-500' placeholder="Expense Title" type="text" value={title} onChange={(e)=>{setTitle(e.target.value)}}/>
			<input className='border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500' placeholder="Amount ₹" type="number" value={amount} onChange={(e)=>{setAmount(e.target.value)}}/>
			<button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded' type="submit">Add Expense</button>
  </form>
  )
}

export default ExpenseForm