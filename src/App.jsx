import React, { useEffect, useState } from 'react'
import ExpenseForm from './ExpenseForm'
import ExpenseList from './ExpenseList'

const App = () => {
  const [expenses, setExpenses] = useState(()=>{
  const savedExpenses = localStorage.getItem("expenses")
  return savedExpenses ? JSON.parse(savedExpenses) : []
  })


useEffect(()=>{
  localStorage.setItem("expenses", JSON.stringify(expenses), [expenses])
})
  const addExpense=(expense)=>{
    setExpenses([...expenses, expense])
  }

const deleteExpense=(id)=>{
  setExpenses([...expenses.filter(expense => expense.id !== id)])
}

const totalExpense = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  return (
    <div className="container mx-auto p-4  bg-white rounded shadow ">
		<h1 className='text-2xl font-bold text-center mb-4'>💰 Expense Tracker</h1>
	<ExpenseForm onAddExpense={addExpense} />
		<h3 className="text-lg font-semibold">Total Expense: ₹{totalExpense.toFixed(2)}</h3>
		<ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} /> 
	</div>
  )
}

export default App