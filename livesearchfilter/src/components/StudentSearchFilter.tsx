import React, { useState, useMemo } from 'react';


type Student = { roll: string; name: string };


interface Props { students?: Student[] }


export default function StudentSearchFilterTS({ students: propStudents }: Props){
const defaultStudents: Student[] = [
{ roll: '101', name: 'Tejesh' },
{ roll: '102', name: 'Rahul' },
{ roll: '103', name: 'Anusha' },
];


const students = (propStudents && propStudents.length) ? propStudents : defaultStudents;
const [query, setQuery] = useState<string>('');
const normalized = query.trim().toLowerCase();


const filtered = useMemo(()=>{
if(!normalized) return students;
return students.filter(s => s.name.toLowerCase().includes(normalized) || s.roll.includes(normalized));
}, [students, normalized]);


return (
<div>
<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by name or roll" />
<div>{filtered.length}/{students.length} shown</div>
<ul>
{filtered.map(s => <li key={s.roll}>{s.roll} - {s.name}</li>)}
</ul>
</div>
);
}