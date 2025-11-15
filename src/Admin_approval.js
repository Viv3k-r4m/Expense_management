// const Admin_approval=()=>{
//     return(
//         <>
//         <label>User</label>
//         <input type="text"></input>
//         <label>Description about rules</label>
//         <input type="text"></input>
//         <label>Manager</label>
//         <input type="text"></input>
//         <table>
//             <tr>
//                 <th>User</th>
//                 <th>Required</th>
//             </tr>
//             <tr>
//                 <td>John</td>
//                 <td><input type="checkbox"></input></td>
//             </tr>
//             <tr>
//                 <td>John</td>
//                 <td><input type="checkbox"></input></td>
//             </tr>
//             <tr>
//                 <td>John</td>
//                 <td><input type="checkbox"></input></td>
//             </tr>
//         </table>
//         <label>Approvers sequence:</label>
//         <input type="checkbox"></input>
//         <label>Minimum Approval Percentage</label>
//         <input type="text"></input>
//         </>
//     )
// }
// export default Admin_approval;

import React, { useState } from 'react';

const Admin_approval = () => {
    const [user, setUser] = useState('');
    const [description, setDescription] = useState('');
    const [manager, setManager] = useState('');
    const [approvers, setApprovers] = useState([
        { id: 1, name: 'John', required: true },
        { id: 2, name: 'Mitchell', required: false },
        { id: 3, name: 'Andreas', required: false }
    ]);
    const [sequence, setSequence] = useState(false);
    const [isManagerApprover, setIsManagerApprover] = useState(false);
    const [minPercentage, setMinPercentage] = useState('');
    const [message, setMessage] = useState('');

    const toggleRequired = (id) => {
        setApprovers(prev => prev.map(app => 
            app.id === id ? { ...app, required: !app.required } : app
        ));
    };

    const handleSave = () => {
        setMessage('Approval rule created successfully!');
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div className="admin-container">
            <div className="admin-header">
                <h2>Approval Rules</h2>
                <button className="btn-new">+ New Rule</button>
            </div>

            {message && <div className="message-box">{message}</div>}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '30px' }}>
                <div>
                    <label>User</label>
                    <input 
                        type="text" 
                        value={user}
                        onChange={e => setUser(e.target.value)}
                        placeholder="e.g., marc"
                    />

                    <label>Description about rules</label>
                    <input 
                        type="text" 
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        placeholder="Approval rule for miscellaneous expenses"
                    />

                    <label>Manager</label>
                    <select 
                        value={manager}
                        onChange={e => setManager(e.target.value)}
                    >
                        <option value="">Select manager</option>
                        <option value="sarah">Sarah</option>
                        <option value="robert">Robert</option>
                        <option value="jennifer">Jennifer</option>
                    </select>
                </div>

                <div style={{ border: '2px solid #e0e0e0', borderRadius: '8px', padding: '20px', backgroundColor: '#fafafa' }}>
                    <h2 style={{ marginBottom: '15px', fontSize: '18px', color: '#333' }}>Approvers</h2>
                    
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '0' }}>
                        <input 
                            type="checkbox"
                            checked={isManagerApprover}
                            onChange={e => setIsManagerApprover(e.target.checked)}
                        />
                        <span>Is manager an approver?</span>
                    </label>

                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Required</th>
                                </tr>
                            </thead>
                            <tbody>
                                {approvers.map(approver => (
                                    <tr key={approver.id}>
                                        <td>{approver.name}</td>
                                        <td>
                                            <input 
                                                type="checkbox"
                                                checked={approver.required}
                                                onChange={() => toggleRequired(approver.id)}
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <input 
                            type="checkbox"
                            checked={sequence}
                            onChange={e => setSequence(e.target.checked)}
                        />
                        <span>Approvers Sequence</span>
                    </label>

                    <label>Minimum Approval percentage: <span style={{ color: '#e74c3c' }}>%</span></label>
                    <input 
                        type="number" 
                        value={minPercentage}
                        onChange={e => setMinPercentage(e.target.value)}
                        placeholder="e.g., 50"
                        min="0"
                        max="100"
                    />
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
                <button onClick={handleSave} className="btn-new">Save Rule</button>
                <button className="btn-new" style={{ background: '#6c757d' }}>Cancel</button>
            </div>
        </div>
    );
};

export default Admin_approval;