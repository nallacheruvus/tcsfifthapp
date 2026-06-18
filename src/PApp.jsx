import React, { useState } from "react";
import { NavLink, Route, Routes, useParams } from "react-router-dom";


function Home(props) {
    return <h1>This is a home page</h1>
}

function About(props) {
    return <h1>This is about us page</h1>
}

function ProductDetail(props) {
    const { productId } = useParams();
    return <>
        <h1 className="alert alert-info">Viewing Product Id: {productId}</h1>
    </>
}

function NavBar(props) {
    const [a, SetA] = useState();
    return <>
        <nav style={{
            backgroundColor: '#f2f2f2',
            padding: '10px',
            display: 'flex',
            justifyContent: 'center'
        }}>
            <NavLink to="/" style={({ isActive }) => ({
                color: isActive ? "red" : "blue",
                fontWeight: isActive ? "bold" : "normal",
                textDecoration: 'none',
                marginRight: '10px'
            })} >Home</NavLink>
            <NavLink to="/about" style={({ isActive }) => ({
                color: isActive ? "red" : "blue",
                fontWeight: isActive ? "bold" : "normal",
                textDecoration: 'none',
                marginRight: '10px'
            })} >About</NavLink>
            <NavLink to={`/products/${a}`} style={({ isActive }) => ({
                color: isActive ? "red" : "blue",
                fontWeight: isActive ? "bold" : "normal",
                textDecoration: 'none',
                marginRight: '10px'
            })} >product details</NavLink>
        </nav>
        <select onChange={(e) => SetA(e.target.value)}>
            {
                [1, 2, 3, 4, 5].map(n => <option key={n}>{n}</option>)
            }
        </select>
    </>
}


function NApp(props) {
    return <>
        <div className="jumbotron">
            <h1>NavLink Demo</h1>
        </div>
        <NavBar />
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products/:productId" element={<ProductDetail />} />
        </Routes>
    </>
}

export default NApp;