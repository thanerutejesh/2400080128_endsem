import React, { useState, useMemo } from 'react';
export default function StudentSearchFilter({ students: propStudents } = {}){
const defaultStudents = [
{ roll: '101', name: 'Tejesh' },
{ roll: '102', name: 'Rahul' },
{ roll: '103', name: 'Anusha' },
{ roll: '104', name: 'Kiran' },
{ roll: '105', name: 'Manoj' },
];
const students = Array.isArray(propStudents) && propStudents.length ? propStudents : defaultStudents;
const [query, setQuery] = useState('');
const normalized = query.trim().toLowerCase();
const filtered = useMemo(()=>{
if(!normalized) return students;
return students.filter(s => s.name.toLowerCase().includes(normalized) || s.roll.includes(normalized));
}, [students, normalized]);


return (
<div>
<div style={{display:'flex',justifyContent:'space-between', marginBottom:8}}>
<input
value={query}
onChange={e=>setQuery(e.target.value)}
placeholder="Search by name or roll..."
style={{padding:8, width:'60%'}}
/>
<div style={{alignSelf:'center'}}>{filtered.length}/{students.length} shown</div>
</div>


<table style={{width:'100%',borderCollapse:'collapse'}}>
<thead>
<tr style={{textAlign:'left', borderBottom:'1px solid #ddd'}}>
<th style={{padding:8}}>Roll No</th>
<th style={{padding:8}}>Name</th>
</tr>
</thead>
<tbody>
{filtered.length === 0 ? (
<tr><td colSpan={2} style={{padding:12}}>No students found</td></tr>
) : (
filtered.map(s => (
<tr key={s.roll} style={{borderTop:'1px solid #f2f2f2'}}>
<td style={{padding:8}}>{s.roll}</td>
<td style={{padding:8}}>{s.name}</td>
</tr>
))
)}
</tbody>
</table>
</div>
);
}