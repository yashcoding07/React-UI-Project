const RightCard = (props) => {    
    return (
        <div className="h-full w-75 shrink-0 rounded-4xl overflow-hidden relative">
            <img className="h-full w-full object-cover" src={props.users.img} alt="" />
            <div className="flex flex-col justify-between h-full">
                <h2 className="absolute top-7 left-7 px-4 py-2 text-xl bg-white rounded-full">{props.users.id}</h2>
                <div className="absolute bottom-7 flex flex-col items-center">
                    <p className="text-white mb-10 text-lg tracking-tighter px-8 pb-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit earum, at dolor dignissimos doloremque itaque.</p>
                    <div className="flex items-center justify-between w-full px-6">
                        <button style={{backgroundColor: props.users.color}} className="text-white px-6 py-2 rounded-full">{props.users.tag}</button>
                        <button style={{backgroundColor: props.users.color}} className="text-white px-6 py-2 rounded-full"><i className="ri-arrow-right-line"></i></button>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default RightCard