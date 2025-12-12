import RightCard from "./RightCard"

const RightContent = (props) => {
    return (
        <div id="right-content" className="h-full w-4/6 p-10 flex gap-10 overflow-x-scroll rounded-xl">
            {props.users.map((user, index) => (
                <RightCard key={index} users={user} />
            ))}
        </div>
    )
}

export default RightContent