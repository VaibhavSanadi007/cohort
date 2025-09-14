import { useNavigate } from "react-router-dom";


const Navbar = () => {
  const navigation = useNavigate();

    const handlenav = ()=>{
    navigation('/caption')
  }

  return (
    <div className="border  border-b-neutral-500 xl:py-5 xl:px-25 flex justify-between items-center  ">
      <h1>Caption Craft</h1>
      <div className="flex justify-between items-center xl:gap-7">
        <h1>features</h1>
        <h1>Pricing</h1>
        <button className="bg-purple-500 active:scale-95 rounded cursor-pointer text-neutral-50 xl:py-2 xl:px-4 " onClick={()=>handlenav()} >Get Started</button>
      </div>
    </div>
  )
}
export default Navbar