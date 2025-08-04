import { useNavigate } from "react-router-dom"


const Homepage = () => {
    const navigate  = useNavigate(); 
  return (
    <div className="text-blue-500 text-xl">
    
    <button onClick={() => navigate('/login')} className="px-3 py-2 bg-teal-500 text-sm rounded-lg">
        Go to login
    </button>
    
    </div>

  )
}

export default Homepage