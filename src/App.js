import './App.css';

import React, { Component } from 'react'
// import Newsitem from './MyComponent/Newsitem';
import News from './MyComponent/News';
import NavBar from './MyComponent/NavBar';
import About from './MyComponent/About';
import {
  BrowserRouter as Router,
  // Switch,
  Route,
  Routes,

} from "react-router-dom";



export default class App extends Component {



  render() {
    let apikey = "ccc7ecee0d714df3ac7131cc74346e90"
    const categories = [
      'general',
      'business',
      'entertainment',
      'health',
      'science',
      'sports',
      'technology',
    ];

    // const language=[
    //   'en',
    //   'ar',
    //   'de',
    //   'es',
    //   'fr',
    //   'he',
    //   'it',
    //   'nl',
    //   'no',
    //   'pt',
    //   'ru',
    //   'sv',
    //   'zh'
    // ]



    return (

      // <Router>
      //   <NavBar />
      //   <Routes>
      //     <Route exact path="/" key="general" element={<News category="general" apikey={apikey} />} />
      //     <Route exact path="/business" key="business" element={<News category="business" apikey={apikey} />} />
      //     <Route exact path="/entertainment" key="entertainment" element={<News category="entertainment" apikey={apikey} />} />
      //     <Route exact path="/general" key="general" element={<News category="general" apikey={apikey} />} />
      //     <Route exact path="/health" key="health" element={<News category="health" apikey={apikey} />} />
      //     <Route exact path="/science" key="science" element={<News category="science" apikey={apikey} />} />
      //     <Route exact path="/sports" key="sports" element={<News category="sports" apikey={apikey} />} />
      //     <Route exact path="/technology" key="technology" element={<News category="technology" apikey={apikey} />} />

      //   </Routes>
      // </Router>

      <Router>
        <NavBar />
        <Routes>
          {categories.map((category) => (
            <Route
              key={category}
              path={`/${category === 'general' ? '' : category}`}
              element={<News key={category} category={category} apikey={apikey} />}
            />
          ))}

          <Route path="/about" element={<About/>}/>
        </Routes>
      </Router>





    )
  }
}
