import LeftContent from "./LeftContent"
import RightContent from "./RightContent"

const Maincontent = (props) => {
  return (
    <div className="h-[80vh] flex w-full mt-10">
        <LeftContent />
        <RightContent users={props.users}/>
    </div>
  )
}

export default Maincontent