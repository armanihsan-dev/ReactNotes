import React from 'react';

const ContextMenu = ({
  expenses,
  menuPosition,
  setMenuPosition,
  rowId,
  setExpenses,
  setExpense,
}) => {
  // If menuPosition.left is not defined, do not render the context menu
  if (!menuPosition.left) return null;

  return (
    <div className="context-menu" style={menuPosition}>
      <div
        onClick={() => {
          // Log the rowId to the console
          console.log(rowId);

          // Find the expense with the matching rowId
          const { title, category, amount } = expenses.find(
            (expense) => expense.id === rowId
          );

          // Set the selected expense details to be edited
          setExpense({
            title: title,
            category: category,
            amount: amount,
          });

          // Hide the context menu
          setMenuPosition({});
        }}
      >
        Edit
      </div>
      <div
        onClick={() => {
          // Remove the expense with the matching rowId from the expenses list
          setExpenses((prevState) =>
            prevState.filter((expense) => expense.id !== rowId)
          );

          // Hide the context menu
          setMenuPosition({});
        }}
      >
        Delete
      </div>
    </div>
  );
};

export default ContextMenu;
