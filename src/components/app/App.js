import Navbar from "@/components/navbar/App"
import Card from "@/components/ui/card/App"
import Category from "@/components/sections/category/App"
import DealOfDay from "@/components/sections/dealofday/App"
import 'remixicon/fonts/remixicon.css'
import SidePanel from "../panel/SidePanel"

const App = ({setFont})=> {
    return(
        < >
            <Navbar setFont={setFont} />
            <div className="my-4">
            <Card />
            <Category />
            <DealOfDay />
            <SidePanel/>
            </div>
        </>
    )
}


export default App;