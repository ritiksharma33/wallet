
import {sql} from "../config/db.js"
//these are the functions
export async function getTransactionsByUserId(req,res){
try{
        //first get the user id from the param 
        const{userId}=req.params
        //if someone put the string our serve will crash 
        if(isNaN(parseInt(userId))){
            return res.status(400).json({message:"Invalid transaction ID"})
        }
        
        //select the transction table where user id is this and order by date created in desc order 
       const transactions= await sql`
       SELECT * FROM transactions WHERE user_id =${userId} ORDER BY created_at DESC
        
        `;
        res.status(200).json(transactions);


     }
     catch(error){
         console.log("Error creating the transaction",error)
        res.status(500).json({message:"Internal server Error"})

     }

}

//this is to create a tranactions 
 export async function createTransaction(req,res){
    //title ,amount ,category,user_id
         try{
            //get and destructure all these feilds from the req body in json form 
            const{title,amount,category,user_id}=req.body;
    //if we not find any field throw erro
       if(!title||!user_id||!category||amount===undefined){
        return res.status(400).json({message:"All fields are required"})
       }
       //update all fields in our database
       //ADD THE VALUES PROVIDED and then return all the values
       const transaction= await sql`
       INSERT INTO transactions(user_id,title,amount,category)
    
       VALUES(${user_id},${title},${amount},${category})
       RETURNING *
       `
       console.log(transaction);
       //give the frist value 
       res.status(201).json(transaction[0]);
    
    
        }
        catch(error){
            console.log("Error creating the transaction",error)
            res.status(500).json({message:"Internal server Error"})
    
        }
 }
 export async function deleteTransction(req,res){
     try{
            //take user id 
            const{id}=req.params
            //write sql script to del
         const result= await sql
         ` DELETE FROM transactions WHERE id= ${id} RETURNING *
         ;`
         if(result.length===0){
            return res.status(404).json({message:"Transaction not found"})
         }
    
         //return sucess 200
          res.status(200).json({message:"Transaction deleted successfully"});
    
        }
        catch(error){
            console.log("Error creating the transaction",error)
            res.status(500).json({message:"Internal server Error"})
            
    
        }

 }
 export async function getSummaryByUserId(req,res){
    try{
        const {userId}=req.params;
        //IF NO TRANSACTION GIVE ZERO 
        const balanceResult= await sql`
        SELECT COALESCE(SUM(amount),0) as balance FROM transactions WHERE user_id =${userId}
        `
        const incomeResult =await sql`
     SELECT COALESCE(SUM(amount),0) as income FROM transactions
     WHERE user_ID =${userId} AND amount>0
        `
    const expenseResult =await sql`
     SELECT COALESCE(SUM(amount),0) as expenses FROM transactions
     WHERE user_ID =${userId} AND amount<0
    
        `
        //return all the fields 
    res.status(200).json({
        balance:balanceResult[0].balance,
         income:incomeResult[0].income,
          expenses:expenseResult[0].expenses,
    })
        //income +expense-amount>0 amount <0
    
    
    }
    catch(error){
                console.log("Error creating summary",error)
            res.status(500).json({message:"Internal server Error"})
    
    }
 }