import AddExpense from "./components/AddExpense"
import AddIncome from "./components/AddIncome"
import Dashboard from "./components/Dashboard"

const App = () => {
  return (
    <div className="flex flex-col lg:flex-row justify-between items-stretch min-h-screen p-4 gap-6">
      {/* Left Side - AddExpense */}
      <div className="w-full lg:w-1/4">
        <AddExpense />
      </div>

      {/* Middle - Dashboard */}
      <div className="w-full lg:w-2/4">
        <Dashboard />
      </div>

      {/* Right Side - AddIncome */}
      <div className="w-full lg:w-1/4">
        <AddIncome />
      </div>
    </div>
  )
}

export default App
