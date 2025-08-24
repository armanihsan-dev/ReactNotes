import React, { useState } from 'react';
import Input from './Input';
import Select from './Select';
const ExpenseForm = ({ setExpenses, expense, setExpense }) => {
  const [errors, setErrors] = useState({});
  const validationConfig = {
    title: [
      {
        required: true,
        message: 'Title is required',
      },
      { minLength: 5, message: 'Title should be at least 5 character long' },
    ],
    category: [
      {
        required: true,
        message: 'Category is required',
      },
    ],

    amount: [
      {
        required: true,
        message: 'Amount is required',
      },
    ],
  };
  const validate = (formData) => {
    const errorsData = {};
    Object.entries(formData).forEach(([key, value]) => {
      validationConfig[key].some((rule) => {
        if (rule.required && !value) {
          errorsData[key] = rule.message;
          return true;
        }
        if (rule.minLength && value.length < 5) {
          errorsData[key] = rule.message;
          return true;
        }
      });
    });
    setErrors(errorsData);
    return errorsData;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const validateResult = validate(expense);

    if (Object.keys(validateResult).length) return;

    setExpenses((prevState) => [
      ...prevState,
      { ...expense, id: crypto.randomUUID() },
    ]);
    setExpense({
      title: '',
      category: '',
      amount: '',
    });
  };

  const handleUpdate = (e) => {
    const { name, value } = e.target;
    setExpense((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    setErrors({});
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <Input
        label={' Title'}
        id={'title'}
        name={'title'}
        value={expense.title}
        onChange={handleUpdate}
        error={errors.title}
      />
      <Select
        label="Category"
        id="category"
        name="category"
        error={errors.category}
        value={expense.category}
        onChange={handleUpdate}
        defaultOption="select category"
        options={[
          'Grocery',
          'Cloths',
          'Rent',
          'Bills',
          'Education',
          'Health',
          'Entertainment',
          'Others',
        ]}
      />
      <Input
        label="Amount"
        id="amount"
        name="amount"
        value={expense.amount}
        onChange={handleUpdate}
        error={errors.amount}
      />

      <button className="add-btn">Add</button>
    </form>
  );
};

export default ExpenseForm;
