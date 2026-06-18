import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
// import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css' 
import { BrowserRouter } from 'react-router-dom'







createRoot(document.getElementById('root')).render(
 
<BrowserRouter>
 <App></App>
 </BrowserRouter>
 
)

