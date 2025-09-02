import { useEffect, useState } from "react";

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [income, setIncome] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [expenseRes, incomeRes] = await Promise.all([
          fetch("http://localhost:8000/api/v1/get-expense"),
          fetch("http://localhost:8000/api/v1/get-income"),
        ]);

        if (!expenseRes.ok || !incomeRes.ok) {
          throw new Error("Failed to fetch data");
        }

        const expenseData = await expenseRes.json();
        const incomeData = await incomeRes.json();

        setExpenses(expenseData || []);
        setIncome(incomeData || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [income,expenses]);

  // Delete income
  const deleteIncome = async (id) => {
    try {
      const res = await fetch(`http://localhost:8000/api/v1/delete-income/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setIncome((prev) => prev.filter((item) => item._id !== id));
      } else {
        console.error("Failed to delete income");
      }
    } catch (error) {
      console.error("Error deleting income:", error);
    }
  };

  // Delete expense
  const deleteExpense = async (id) => {
    try {
      const res = await fetch(`http://localhost:8000/api/v1/delete-expense/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setExpenses((prev) => prev.filter((item) => item._id !== id));
      } else {
        console.error("Failed to delete expense");
      }
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  if (loading) return <p className="text-center text-lg">Loading...</p>;

  // Calculate totals
  const totalExpense = expenses.reduce((acc, item) => acc + item.amount, 0);
  const totalIncome = income.reduce((acc, item) => acc + item.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* Balance Card */}
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-2xl text-center mb-8">
        <h2 className="text-xl font-semibold mb-2">Current Balance</h2>
        <p className="text-2xl font-bold text-green-600">₹ {balance}</p>
      </div>

      {/* Income & Expense Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        {/* Income */}
        <div className="bg-green-100 shadow rounded-xl p-5">
          <h2 className="text-lg font-semibold mb-3">Income</h2>
          <p className="font-bold text-green-600 mb-4">₹ {totalIncome}</p>
          <ul className="space-y-2">
            {income.slice(0, 5).map((inc) => (
              <li
                key={inc._id}
                className="bg-white shadow p-3 rounded-lg flex justify-between items-center"
              >
                <span>{inc.title}</span>
                <div className="flex items-center gap-3">
                  <span className="font-medium">₹ {inc.amount}</span>
                  <button
                    onClick={() => deleteIncome(inc._id)}
                    className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Expense */}
        <div className="bg-red-100 shadow rounded-xl p-5">
          <h2 className="text-lg font-semibold mb-3">Expenses</h2>
          <p className="font-bold text-red-600 mb-4">₹ {totalExpense}</p>
          <ul className="space-y-2">
            {expenses.slice(0, 5).map((exp) => (
              <li
                key={exp._id}
                className="bg-white shadow p-3 rounded-lg flex justify-between items-center"
              >
                <span>{exp.title}</span>
                <div className="flex items-center gap-3">
                  <span className="font-medium">₹ {exp.amount}</span>
                  <button
                    onClick={() => deleteExpense(exp._id)}
                    className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
