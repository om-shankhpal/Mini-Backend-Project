import React from 'react'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import CreatePost from './pages/CreatePost';
import Posts from './pages/Posts';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Posts></Posts>}></Route>
        <Route path='/create' element={<CreatePost></CreatePost>}></Route>
      </Routes>
    </Router>
  )
}

export default App
