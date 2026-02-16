import React from 'react';
//had a lot of problems, so make sure to name components/App jsx and not to Header, Main, and Footer 
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import './App.css';

const App = () => (
  <div className="App">
    <Header />
    <Main />
    <Footer />
  </div>
);

export default App;