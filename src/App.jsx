import TinyBarChart from './components/charts';
import data from "./data/data.json";
import "./index.scss"




function App() {

  let sum = 0;
  data.forEach(item => sum += item.amount);

  return(
  <section>
  <div className='d1'>
    <div>
      <p className='p1'>My balance</p>
      <p className='p2'>921.48€</p>
    </div>
      <img src="./logo.svg" alt="logo" />
  </div>
  
  <div className='d2'>
    <h2>Spending - Last 7 days</h2>
  <TinyBarChart /> 
  <hr></hr>
    <div className='div9'>
      <div> 
        <p className='p3'>Total this week</p>
        <p className='p4'>{sum}€</p>
      </div>
      <div className='div8'>
        <p className='p5'>+2.4%</p>
        <p className='p3'>from last week</p>
      </div>
    </div>
  </div>
  </section>
  )
}
export default App
