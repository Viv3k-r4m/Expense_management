// const Receipt = () => {
//     return (
//         <form>
//             <label>Description</label>
//             <input type="text" onChange={e => setDesc(e.target.value)}></input>
//             <label>Category</label>
//             <input type="text" onChange={e => setCate(e.target.value)}></input>
//             <label>Total amount in</label>
//             <input type="number" onChange={e => setAmount(e.target.value)}></input>
//             <label>Expense Date</label>
//             <input type="date" onChange={e => setExpDate(e.target.value)}></input>
//             <label>Paid by</label>
//             <input type="text" onChange={e => setPaid(e.target.value)}></input>
//             <label>Remarks</label>
//             <input type="text" onChange={e => setRemarks(e.target.value)}></input>
//             <input type="submit" value="Submit"></input>
//         </form>
//     )
// }
// export default Receipt;

import React, { useState } from 'react';

const Receipt = () => {
    const [desc, setDesc] = useState('');
    const [cate, setCate] = useState('');
    const [amount, setAmount] = useState('');
    const [currency, setCurrency] = useState('USD');
    const [expDate, setExpDate] = useState('');
    const [paid, setPaid] = useState('');
    const [remarks, setRemarks] = useState('');
    const [status, setStatus] = useState('Draft');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('Waiting approval');
        setMessage('Expense submitted successfully!');
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <button type="button" className="btn-new">Attach Receipt</button>
                <div style={{ padding: '10px 20px', borderRadius: '5px', border: '2px solid #667eea', color: '#667eea', fontWeight: '600' }}>
                    {status}
                </div>
            </div>

            {message && <p style={{ color: 'green' }}>{message}</p>}

            <label>Description</label>
            <input type="text" onChange={e => setDesc(e.target.value)} value={desc} />

            <label>Expense Date</label>
            <input type="date" onChange={e => setExpDate(e.target.value)} value={expDate} />

            <label>Category</label>
            <select onChange={e => setCate(e.target.value)} value={cate}>
                <option value="">Select category</option>
                <option value="travel">Travel</option>
                <option value="meals">Meals</option>
                <option value="office">Office Supplies</option>
                <option value="miscellaneous">Miscellaneous</option>
            </select>

            <label>Paid by</label>
            <select onChange={e => setPaid(e.target.value)} value={paid}>
                <option value="">Select payment method</option>
                <option value="personal">Personal Card</option>
                <option value="company">Company Card</option>
                <option value="cash">Cash</option>
            </select>

            <label>Total amount in</label>
            <div style={{ display: 'flex', gap: '10px' }}>
                <select onChange={e => setCurrency(e.target.value)} value={currency} style={{ width: '30%' }}>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                    <option value="INR">INR</option>
                </select>
                <input type="number" onChange={e => setAmount(e.target.value)} value={amount} placeholder="0.00" step="0.01" style={{ width: '70%' }} />
            </div>

            <label>Remarks</label>
            <input type="text" onChange={e => setRemarks(e.target.value)} value={remarks} />

            <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '5px' }}>
                <h4 style={{ marginBottom: '10px', color: '#333' }}>Approval History</h4>
                <table>
                    <thead>
                        <tr>
                            <th>Approver</th>
                            <th>Status</th>
                            <th>Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {status !== 'Draft' && (
                            <tr>
                                <td>Sarah</td>
                                <td style={{ color: '#28a745' }}>Approved</td>
                                <td>12:44 4th Oct, 2025</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <input type="submit" value="Submit" onClick={handleSubmit} />

            
        </>
    );
};

export default Receipt;