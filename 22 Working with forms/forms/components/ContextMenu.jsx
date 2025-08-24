import React from 'react';

const ContextMenu = ({
  expenses,
  menuPosition,
  setMenuPosition,
  rowId,
  setExpenses,
  setExpense,
}) => {
  if (!menuPosition.left) return;
  return (
    <div className="context-menu" style={menuPosition}>
      <div
        onClick={() => {
          console.log(rowId);

          const { title, category, amount } = expenses.find(
            (expense) => expense.id === rowId
          );
          setExpense({
            title: title,
            category: category,
            amount: amount,
          });
          setMenuPosition({});
        }}
      >
        Edit
      </div>
      <div
        onClick={() => {
          setExpenses((prevState) =>
            prevState.filter((expense) => expense.id !== rowId)
          );
          setMenuPosition({});
        }}
      >
        Delete
      </div>
    </div>
  );
};

export default ContextMenu;
