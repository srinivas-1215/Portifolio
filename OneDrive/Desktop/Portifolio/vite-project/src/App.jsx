import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Layout from './pages/Layout';
import Contacts from './pages/Contacts';
import Projects from './pages/Projects';

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
        </Route>
        <Route path='/Contact' element={<Contacts />} />
        <Route path='/Projects' element={<Projects />} />
      </Routes>
    </>
  );
};

export default App;
