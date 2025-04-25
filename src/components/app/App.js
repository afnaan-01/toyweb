import Navbar from "@/components/navbar/App"
import Card from "@/components/ui/card/App"
import Category from "@/components/sections/category/App"
import DealOfDay from "@/components/sections/dealofday/App"
import 'remixicon/fonts/remixicon.css'
import SidePanel from "../panel/SidePanel"
import Hero from "@/components/sections/hero/App"
import Facilities from "@/components/sections/facilities/App"
import SpecialItems from "@/components/sections/specialItems/App"
import PopularToys from "@/components/sections/populartoys/App"
import Footer from "../footer/App"

const App = ({setFont})=> {
    return(
        < >
            <Navbar setFont={setFont} />
            <div className="my-4">
            <Hero/>
            <Facilities />
            {/* <Card /> */}
            <Category />
            <DealOfDay />
            <SpecialItems />
            <SidePanel/>
            <PopularToys/>
            <Footer/>
            </div>
        </>
    )
}


export default App;