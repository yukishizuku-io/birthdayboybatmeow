import './App.css'
import './LoveLetter.css'
import './components/BookCanvas.css'
import { createHashRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Layout from './layout/Layout'
import Flowers from './pages/Flowers'
import Home from './pages/Home'
import Desk from './pages/Desk'
import LoveLetter from './pages/LoveLetter'
import Message from './pages/Message'
import Preview from './pages/Preview'
import Scrapbook from './pages/Scrapbook'

const router = createHashRouter(createRoutesFromElements(
  <Route path='/' element={<Layout />}>
    <Route index element={<Home />} />
    <Route path='flowers' element={<Flowers />} />
    <Route path='preview' element={<Preview />} />
    <Route path='desk' element={<Desk />} />
    <Route path='love-letter' element={<LoveLetter />} />
    <Route path='scrapbook' element={<Scrapbook />} />
    <Route path='message' element={<Message />} />
  </Route>
))

const App = () => <RouterProvider router={router} />

export default App
