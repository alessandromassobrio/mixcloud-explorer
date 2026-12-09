import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Home from './components/pages/Home';
import About from './components/pages/About';
import Cast from './components/cloudcasts/Cast';
import NotFound from './components/pages/NotFound';
import Warning from './components/layout/Warning';
import MixcloudState from './context/mixcloud/MixcloudState';
import WarnState from './context/warning/WarnState';

import './App.css';

const App = () => {
  return (
    <MixcloudState>
      <WarnState>
        <Router>
          <div className='App'>
            <Navbar />
              <div className='container'>
                <Warning />
                  <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/about' element={<About />} />
                    <Route path='/cast/:username/:slug' element={<Cast />} />
                    <Route path='*' element={<NotFound />} />
                  </Routes>
              </div>
          </div>
        </Router>
      </WarnState>
    </MixcloudState>
  );
};

export default App;
