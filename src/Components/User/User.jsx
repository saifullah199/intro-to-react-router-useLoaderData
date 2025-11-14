import { Suspense, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import UserDetails2 from "../UserDetail/UserDetails2";


const User = ({user}) => {
    
    const {id,name,email,phone} = user;

    const [showInfo, setShowInfo] =useState(false)

    const [visited, setVisited] =useState(false)

    const userPromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    .then(res => res.json())

    const navigate = useNavigate();

    const handleNavigate = () => {
        navigate('/mobiles')
    }

    const userStyle ={
        border: '2px solid aqua',
        borderRadious: '10px',
        padding: '10px'
    }

    if(visited){
        return <Navigate to="/"></Navigate>

    }

    return (
        <div style={userStyle}>
            <h3>user name : {name}</h3>
            <p>email : {email}</p>
            <p>phone: {phone}</p>
            <Link to={`/users/${id}`}>
               <button>Show Details</button>
            </Link>
            <button onClick={handleNavigate}> Details of :{name}</button>
            <button onClick={() => setShowInfo(!showInfo)}>
                {showInfo ? 'Hide': 'Show'} info </button>

                {
                    showInfo && <Suspense>
                       <UserDetails2 userPromise={userPromise}></UserDetails2>
                    </Suspense>
                }
            <button onClick={() => setVisited(true)}> Visit Home</button>
        </div>
    );
};

export default User;