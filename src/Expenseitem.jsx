import React from 'react'

const Expenseitem = ({ expense, onDelete }) => {
  return (
    
    <>
    <div className="flex justify-between items-center p-4 border-b border-gray-300 bg-gray-100"><span>{expense.title}</span><span>₹{expense.amount}</span><button onClick={() => onDelete(expense.id)}>❌</button></div>
    </>
  )
}

export default Expenseitem