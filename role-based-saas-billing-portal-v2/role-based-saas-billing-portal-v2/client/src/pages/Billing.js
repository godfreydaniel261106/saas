import {useState} from "react";
export default function Billing(){
const [invoices,setInvoices]=useState([
{amount:1200,date:"2026-06-01",status:"Paid"},
{amount:800,date:"2026-06-02",status:"Pending"}
]);
const [amount,setAmount]=useState("");
const addInvoice=()=>{if(amount){setInvoices([...invoices,{amount,date:new Date().toISOString().split("T")[0],status:"Pending"}]);setAmount("");}}
return <div>
<h2>Billing Portal</h2>
<input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Amount"/>
<button onClick={addInvoice}>Create Invoice</button>
<table border="1">
<thead><tr><th>Amount</th><th>Date</th><th>Status</th></tr></thead>
<tbody>{invoices.map((i,idx)=><tr key={idx}><td>₹{i.amount}</td><td>{i.date}</td><td>{i.status}</td></tr>)}</tbody>
</table>
</div>}