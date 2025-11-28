import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import StudentSearchPage from './StudentSearchPage';


export default function App() {
return (
<Router>
<div className="app-shell">
<nav style={{padding:12, borderBottom:'1px solid #eee'}}>
<Link to="/">Home</Link> | <Link to="/students" style={{marginLeft:8}}>Students</Link>
</nav>


<Routes>
<Route path="/" element={<div style={{padding:20}}>Welcome — open <Link to="/students">Students</Link></div>} />
<Route path="/students" element={<StudentSearchPage/>} />
</Routes>
</div>
</Router>
);
}