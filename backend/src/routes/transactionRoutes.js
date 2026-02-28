import express from "express"
import {sql} from "../config/db.js"
import {createTransaction, deleteTransction, getSummaryByUserId, getTransactionsByUserId} from '../controllers/transactionsControllers.js'

const router =express.Router()

//putting :userid tell it is dynamic 
//route odering is very important thing 

// router.get("/:userId", ...)

// Will capture EVERYTHING.

// So if you try:

// /api/transactions/sumamry/1

// It will think:

// userId = "sumamry"
router.post("/", createTransaction);

router.get("/summary/:userId", getSummaryByUserId);

router.get("/:userId", getTransactionsByUserId);

router.delete("/:id", deleteTransction);




export default router  