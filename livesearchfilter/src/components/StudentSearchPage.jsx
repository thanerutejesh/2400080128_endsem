import React from 'react';
import StudentSearchFilter from './StudentSearchFilter';


export default function StudentSearchPage(){
const students = [
{ roll: '101', name: 'Tejesh' },
{ roll: '102', name: 'Rahul' },
{ roll: '103', name: 'Anusha' },
{ roll: '104', name: 'Kiran' },
{ roll: '105', name: 'Manoj' },
];


return (
<div style={{padding:20}}>
<h2>Students</h2>
<StudentSearchFilter students={students} />
</div>
);
}