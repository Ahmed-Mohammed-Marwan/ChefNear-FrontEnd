import './App.css'
import { Route , Link} from 'react-router-dom'

function App() {

  return (
    <>
       <section >
  <div className="text-2xl font-bold mb-4" >HOME</div>

  <div className='flex justify-around gap-2'>
  <Link to="/login">Login</Link>
  <Link to="/register">Register</Link>
  </div>

      </section>
    </>
  )
}

export default App
