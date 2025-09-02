
//import { Button } from './src/components/ui/button'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './src/components/ui/Home';
import Login from './src/components/ui/Login';
import Signup from './src/components/ui/Signup';
import { Toaster } from "./src/components/ui/sonner";
const appRouter = createBrowserRouter([
  {
    path: "/",
    element:<Home/>
  },
  
  {
    path: "/login",
    element:<Login/>
  },
  {
    path: "/signup",
    element:<Signup/>
  },

])

function App() {
  
  return (
    <div>
    
    <RouterProvider router = {appRouter}/>
    <Toaster/>
    </div>
  )
}

export default App

