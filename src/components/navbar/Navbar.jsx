import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Navbar.css'
import { useDispatch, useSelector } from 'react-redux';
import { clearUser } from '../../redux/AuthSlice';

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  console.log(user);

  const handleLogout = () => {
    navigate('/login');
    dispatch(clearUser());
  }

  return (
    <div className='navbarWrapper'>
      <div className='titleWrapper'>
        <h1 onClick={() => navigate('/')}>📰News App🗞️</h1>
        <p>{user?.email}</p>
      </div>
      <div className='buttonWrapper'>
        { 
          user ? 
          <button className='text' onClick={handleLogout}>Logout</button> :
          <button className='text' onClick={() => navigate('/login')}>Login</button> 
        }
      </div>
    </div>
  )
}

export default Navbar
