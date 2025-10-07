import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './pages/Login';
import { Route, Routes } from 'react-router-dom';
import Register from './pages/Register';
import Chat from './pages/Chat';
import CreateGroup from './components/CreateGroup';

function App() {
  const excludedRoutes = ['/', '/register']

  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/chat/:id?/:isGroup?" element={<Chat />} />
        <Route path='/create-group' element={<CreateGroup />} />




      </Routes>
    </>
  )
}

export default App
