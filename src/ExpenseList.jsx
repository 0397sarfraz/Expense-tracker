import React from 'react'
import Expenseitem from './Expenseitem'

const ExpenseList = ({ expenses, onDeleteExpense }) => {
    return (
        <div className="expense-list mt-4">
            {expenses.map((item) => (
                <Expenseitem key={item.id} expense={item} onDelete={onDeleteExpense} />
            ))}
        </div>
    )
}

export default ExpenseList