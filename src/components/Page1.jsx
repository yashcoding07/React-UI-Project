import Maincontent from "./Maincontent"
import Navbar from "./Navbar"

const Page1 = (props) => {
  return (
    <div className="h-full w-full">
        <Navbar />
        <Maincontent users={props.users}/>
    </div>
  )
}

export default Page1