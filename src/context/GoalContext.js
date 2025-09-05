import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const GoalContext = createContext();

export const GoalProvider = ({ children }) => {
  const [goals, setGoals] = useState([]);
  const [monthlyIncome, setMonthlyIncome] = useState(0);
  const [expenses, setExpenses] = useState([]);

  const calculateRemainingMonths = (goal) => {
    const totalExpensesAmount = Object.values(expenses).reduce((sum, amount) => sum + amount, 0);

    const monthlySavings = monthlyIncome - totalExpensesAmount;
    if (monthlySavings <= 0) {
      return Infinity; 
    }
  
    const remainingAmount = goal.targetAmount - goal.savedAmount;
    return Math.ceil(remainingAmount / monthlySavings);
  };
  

  useEffect(() => {
    const loadData = async () => {
      try {
        const [storedGoals, storedIncome, storedExpenses] = await Promise.all([
          AsyncStorage.getItem('goals'),
          AsyncStorage.getItem('monthlyIncome'),
          AsyncStorage.getItem('expenses'),
        ]);

        if (storedGoals) setGoals(JSON.parse(storedGoals));
        if (storedIncome) setMonthlyIncome(parseFloat(storedIncome));
        if (storedExpenses) {
          setExpenses(JSON.parse(storedExpenses));
        } else {
          setExpenses({
            rent: 0,
            utilities: 0,
            food: 0,
            transport: 0,
            other: 0,
          });
        }
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await Promise.all([
          AsyncStorage.setItem('goals', JSON.stringify(goals)),
          AsyncStorage.setItem('monthlyIncome', String(monthlyIncome)),
          AsyncStorage.setItem('expenses', JSON.stringify(expenses)),
        ]);
      } catch (error) {
        console.error('Error saving data:', error);
      }
    };

    saveData();
  }, [goals, monthlyIncome, expenses]);

  const addExpense = (name, amount) => {
    setExpenses((prevExpenses) => [...prevExpenses, { id: Date.now(), name, amount }]);
  };

  const deleteExpense = (id) => {
    setExpenses((prevExpenses) => prevExpenses.filter((expense) => expense.id !== id));
  };

  const addGoal = async (name, targetAmount, targetDate) => {
    const newGoal = {
      id: Date.now().toString(),
      name,
      targetAmount,
      savedAmount: 0,
      targetDate,
      history: [],
    };
    const updatedGoals = [...goals, newGoal];
    setGoals(updatedGoals);
  };

  const updateGoal = (updatedGoal) => {
    setGoals((prevGoals) =>
      prevGoals.map((goal) => (goal.id === updatedGoal.id ? updatedGoal : goal))
    );
  };

  const deleteGoal = (goalId) => {
    const updatedGoals = goals.filter((goal) => goal.id !== goalId);
    setGoals(updatedGoals);
  };

  const addSaving = (goalId, amount) => {
    const updatedGoals = goals.map((goal) => {
      if (goal.id === goalId) {
        const newSavedAmount = goal.savedAmount + amount;
        return {
          ...goal,
          savedAmount: newSavedAmount,
          history: [
            ...(goal.history || []),
            { date: new Date().toLocaleDateString(), amount },
          ],
          scenarios: {
            minimum: calculateRemainingMonths({ ...goal, savedAmount: newSavedAmount }),
            average: calculateRemainingMonths({ ...goal, savedAmount: newSavedAmount }) + 2,
            maximum: calculateRemainingMonths({ ...goal, savedAmount: newSavedAmount }) + 5,
          },
        };
      }
      return goal;
    });

    setGoals(updatedGoals);
  };

  return (
    <GoalContext.Provider
      value={{
        goals,
        monthlyIncome,
        setMonthlyIncome,
        addGoal,
        updateGoal,
        deleteGoal,
        expenses,
        setExpenses,
        addExpense,
        deleteExpense,
        addSaving,
        calculateRemainingMonths,
      }}
    >
      {children}
    </GoalContext.Provider>
  );
};
