import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {

  type obj = {
    title:string,
    text:string
  }

  const [items,] = useState<obj[]>([
    {
      title:"AI-Powered Generation",
      text:"Our advanced AI algorithms generate unique and engaging captions tailored to your content."
    },
    {
       title:"Platform Optimization",
      text:"Customize captions for different social media platforms to maximize reach and engagement."
    },
    {
       title:"Time-Saving Efficiency",
      text:"Create high-quality captions in seconds, freeing up your time for other creative tasks."
    }
  ])

  const navigation = useNavigate();

   const handlenav = ()=>{
    navigation('/caption')
  }

  return (
    <div className="h-full">
    <div className="w-full h-[90%] flex l items-center  justify-center ">
      <div className="xl:w-[70%] xl:h-[80%] rounded-2xl overflow-hidden bg-cover bg-no-repeat bg-neutral-600 text-neutral-50 flex flex-col items-center justify-center xl:gap-10 xl:px-10 ">
        <h1 className="text-5xl ">Generate Captivating Captions with AI</h1>
        <h1 className="xl:px-10">
          Elevate your social media presence with AI-powered captions. Our tool
          crafts engaging and relevant captions for any platform, saving you
          time and boosting your content's impact.
        </h1>
        <button className="bg-purple-400 xl:px-4 xl:py-2 rounded text-xl active:scale-95 cursor-pointer " onClick={()=>handlenav()}>
          Get Started
        </button>
      </div>
    </div>
        <div className=" w-full xl:px-25 xl:py-10">
        <h1 className="text-4xl xl:my-2">Key Features</h1>
      <h1 className="xl:my-2"> Explore the powerful features that make CaptionCraft the ultimate caption generation tool.</h1>
        <div className="w-full flex items-center xl:gap-5  justify-center">
          {
            items && items.map((items,index)=>(
              <div key={index} className="border rounded flex items-start justify-center flex-col border-neutral-600 xl:gap-3 xl:p-4">
                <h1 className="text-xl font-extrabold">{items.title}</h1>
                <h1 className="text-neutral-400">{items.text}</h1>
              </div>
            ))
          }
        </div>
      </div>
       <footer className="flex justify-center">
          <div className="flex max-w-[960px] flex-1 flex-col">
            <footer className="flex flex-col gap-6 px-5 py-10 text-center @container">
              <div className="flex flex-wrap items-center justify-center gap-6 @[480px]:flex-row @[480px]:justify-around">
                <a className="text-[#734e97] text-base font-normal leading-normal min-w-40" href="#">Terms of Service</a>
                <a className="text-[#734e97] text-base font-normal leading-normal min-w-40" href="#">Privacy Policy</a>
                <a className="text-[#734e97] text-base font-normal leading-normal min-w-40" href="#">Contact Us</a>
              </div>
              <p className="text-[#734e97] text-base font-normal leading-normal">@2024 CaptionCraft. All rights reserved.</p>
            </footer>
            </div>
            </footer>
    </div>
  );
};
export default Home;
