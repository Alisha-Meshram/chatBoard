
import './App.css'
import Reciver from './components/Reciver'
import Sender from './components/Sender'

function App() {
 

  return (
    
    <div className='container-fluid py-4 app-container'>
      <h1 style={{textAlign:'center',fontSize:'2rem',fontSize:'600',color:'white'}}>ChatBoard</h1>
      <div className=' justify-content-center d-flex gap-5 my-5'>

     
      <Sender />
      <Reciver />
      </div>
 
    </div>
  )
}

export default App
