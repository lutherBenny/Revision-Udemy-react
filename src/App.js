import Navbar from "./components/Navbar"
import Categories from "./components/Categories"
import Footer from "./components/Footer"
import Popularsection from "./components/Popularsection"
import Recommended from "./components/Recommended"
import Saleimage from "./components/Saleimage"
import Topics from "./components/Topics"




function App()
{
    return(
        <div>
            <Navbar></Navbar>
            <Categories></Categories>
            <Saleimage></Saleimage>
            <Recommended></Recommended>
            <Topics></Topics>
            <Popularsection></Popularsection>
            <Footer></Footer>

           
            
        </div>
        
    )
}

export default App