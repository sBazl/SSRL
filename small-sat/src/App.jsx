import './App.css';
import Nav from './components/Nav';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Landing from './components/Landing';
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import Submit from './components/Submit';
import Gallery from './components/Gallery';
import Make from './components/Make';


function App() {

  
  return (
    <>
    <Router>
    <Row >
       <Col sm={2}>
          <Nav></Nav>
       </Col>        
      <Col col={8}>
        <Routes>
          <Route exact path="/" element={<Landing></Landing>}></Route>
          <Route exact path="/new-meme" element={<Submit></Submit>}></Route>
          <Route exact path="/all" element={<Gallery></Gallery>}></Route>
          <Route exact path="/maker" element={<Make></Make>}></Route>

        </Routes>
         
      </Col>
    </Row>
    </Router> 

    
</>
  );
}

export default App;
