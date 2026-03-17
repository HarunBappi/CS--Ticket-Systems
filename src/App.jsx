import Banner from "./Components/Banner/Banner"
import Footer from "./Components/Footer/Footer"
import Navbar from "./Components/Navbar/Navbar"


function App() {


  return (
    <>
     {/* Navbar */}
    <Navbar></Navbar>
    <div className="bg-[#F5F5F5]">
      {/* Banner */}
    <Banner></Banner>
    </div>
    {/* Footer */}
    <div  className='bg-[#000000] text-white'>
      <Footer></Footer>
    </div>
    </>
  )
}

export default App
