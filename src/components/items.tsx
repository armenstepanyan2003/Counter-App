function Items () {
    return (
        <div className="flex gap-4 items-center">
            <div>
                <i className="fa fa-bell" aria-hidden="true"></i>
            </div>
            <div className="bg-[#21a2b6] py-1 px-6 rounded-lg">
                <p className="text-white">0</p>
            </div>
            <div>
                <p>Items</p>
            </div>
        </div>
    )
}

export default Items