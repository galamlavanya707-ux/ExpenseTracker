import { useState } from "react"
import TotalTransaction from "../TotalTransaction";
function AddTransaction(){
    const [Amount,setAmount]=useState("");
    const [Description,setDescription]=useState("");
    const [Category,setCategory]=useState("");
    const [transactions,setTransactions]=useState([]);
    const[Date,setDate]=useState("");
   const TotalIncome=transactions.filter((item)=>item.type==="Income").reduce((sum,item)=>sum+Number(item.amount),0);
    const TotalExpenses=transactions.filter((item)=>item.type==="Expense").reduce((sum,item)=>sum+Number(item.amount),0);
    const Balance=TotalIncome-TotalExpenses;
    function add(){
        if(!Amount||!Description||!Category)return;
            const newTransaction={
               description:Description,
                category:Category,
                amount:Amount,
                type:Category==="Income"?"Income":"Expense",
                Date
            };
        setTransactions([...transactions,newTransaction]);
        setDescription("");
         setCategory("");    
         setAmount("");
         setDate("");
    }
    function removeTransaction(indexToDelete){
        const updatedTransactions=transactions.filter(
            (item,index)=>index!==indexToDelete
        );
       setTransactions(updatedTransactions);



    }
    return(
        <> 
        <div className="mainblock">
        <h1>Expense Tracker</h1>
        <div className="Total">
        <TotalTransaction
         TotalIncome={TotalIncome}
         TotalExpenses={TotalExpenses}
         Balance={Balance}
         />
         </div>
        <div className="transaction">
            <label htmlFor="Date" >Date</label>
            <input type="Date" value={Date} onChange={(e)=>setDate(e.target.value)}/>
             <label htmlFor="Amount" id="money" ><h2>Amount:</h2> </label>
              <input type="number" id="Balance" placeholder="Enter Amount"
              value={Amount}
               onChange={(e)=>setAmount(e.target.value)}
               />
        
            <label htmlFor="Description" ><h2>Description:</h2></label>
            <input type="text" id="descri" placeholder="type description" 
            value={Description} onChange={(e)=>setDescription(e.target.value)}/>
    
           <label htmlFor="Category"><h2>Category:</h2></label>
             <select 
               value={Category}
             onChange={(e)=>setCategory(e.target.value)}>
             <option value="">Select Category</option>
             <option value="Income">Income</option>
                <option value="Food">Food</option>
                <option value="Travel">Travel</option>
                <option value="Shopping">Shopping</option>
                <option value="fee">Fee</option>
                <option value="dailythings">Dailythings</option>
                <option value="HealthCare">HealthCare</option>
                <option va>PersonalCare</option>
            </select>
              <button id="add" onClick={add}>Add</button>
            <h3>Transactions </h3>
            <ul className="Transaction-list">
                {transactions.map((item,index)=>(
                <li key={index}>
                {item.amount}| {item.description}|{item.category}|{item.Date}
             <button id="delete" onClick={()=>removeTransaction(index)}>Delete
                </button> 
                </li>
                ))}
             </ul>
         </div>
         </div>
             </>
        
);
}

export default AddTransaction;
