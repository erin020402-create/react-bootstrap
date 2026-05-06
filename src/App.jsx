import './App.css'
import Container from 'react-bootstrap/Container'
import Raw1 from './components/Raw1'
import Raw2 from './components/Raw2';
import Raw3 from './components/Raw3';
import 'bootstrap/dist/css/bootstrap.min.css';
import Raw4 from './components/Raw4';
import Header from './components/Header';
import Abt from './components/Abt';

function App() {
  return (

    <Container fluid>
      <Header/>
      <Raw1/>
      <Raw2/>
      <Abt/>
      <Raw3/>
      <Raw4/>
    </Container>

  )
}

export default App
