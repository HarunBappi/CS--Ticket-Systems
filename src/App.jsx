import Banner from "./Components/Banner/Banner"
import Navbar from "./Components/Navbar/Navbar"


function App() {


  return (
    <>
     {/* Navbar */}
    <Navbar></Navbar>
    <div className="bg-[#F5F5F5] h-screen">
      {/* Banner */}
    <Banner></Banner>
    </div>
    </>
  )
}

export default App
