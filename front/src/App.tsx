import Navbar from "./components/Navbar"
import MainRoutes from "./routes/MainRoutes.js";
const App = () => {
  return (
    <div className="font-mono h-screen ">
      <Navbar/>
      <MainRoutes/>
    </div>
  )
}
export default App