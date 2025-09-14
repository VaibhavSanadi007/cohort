import { Route, Routes } from "react-router-dom"
import Caption from "../components/Caption"
import Home from "../components/Home"

const MainRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/caption" element={<Caption/>} />
    </Routes>
  )
}
export default MainRoutes