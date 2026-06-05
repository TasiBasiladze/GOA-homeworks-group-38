import { Routes, Route } from "react-router-dom"
import CardInfo from "./cardinfo"
import Complete from "./complete"
import ProtectedRoute from "./components/protectedRoute"

function App() {
  
  return (
    <Routes>
      <Route path="/" element={<CardInfo />}/>
      <Route path="/complete" element={
        <ProtectedRoute>
            <Complete />
        </ProtectedRoute>
    }
/>
    </Routes>
  )
    
}

export default App
