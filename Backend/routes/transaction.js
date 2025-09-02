const router = require("express").Router();

                    //income routes

const  {addIncome } = require("../controllers/income")
router.post("/add-income" , addIncome)



const { getIncomes } = require("../controllers/income")
router.get("/get-income" , getIncomes)



const { deleteIncome } = require("../controllers/income")
router.delete("/delete-income/:incomeId" , deleteIncome)




                    //expense routes


const { addExpense } = require("../controllers/expense")
router.post("/add-expense" , addExpense)


const { getExpense } = require("../controllers/expense")
router.get("/get-expense" , getExpense)


const { deleteExpense } = require("../controllers/expense")
router.delete("/delete-expense/:incomeId" , deleteExpense)



module.exports = router;