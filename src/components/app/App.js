import Navbar from "@/components/navbar/App"
import Card from "@/components/ui/card/App"
import Category from "@/components/sections/category/App"
import 'remixicon/fonts/remixicon.css'

const App = ({setFont})=> {
    return(
        < >
            <Navbar setFont={setFont} />
            <div className="my-4 mx-2">
            <Card />
            <Category />
            </div>
        </>
    )
}


export default App;