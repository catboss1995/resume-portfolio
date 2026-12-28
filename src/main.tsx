import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/main.scss'

const root = document.getElementById('root')
if (!root) throw new Error('找不到 #root')
createRoot(root).render(<StrictMode><App /></StrictMode>)
