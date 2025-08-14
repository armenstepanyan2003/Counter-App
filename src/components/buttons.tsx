import {useState} from "react";
import Items from "./items";

interface NumberItem {
    id: number;
    num: number;
}

function Buttons () {

    const numberItems = [
        { id: 1, num: 0 },
        { id: 2, num: 0 },
        { id: 3, num: 0 },
        { id: 4, num: 0 },
        { id: 5, num: 0 },
    ];

    const [numbers, setNumbers] = useState<NumberItem[]>(numberItems)

    function numbersMap () {
        const numMap = numbers.map(({id, num}) => (
            <div key={id} className="flex gap-4">
                <button className="bg-[#0480fb] rounded-md py-3 px-6 text-white">{num}</button>
                <button className="cursor-pointer bg-[#6d747c] rounded-md py-3 px-6 text-white" onClick={()=> handleAdd(id)}>+</button>
                <button className="cursor-pointer bg-[#21a2b6] rounded-md py-3 px-6 text-white"
                        disabled={num === 0}
                        onClick={()=> handleRemove(id)}>
                    -
                </button>
                <button className="cursor-pointer bg-[#da3448] rounded-md py-3 px-6"
                        onClick={()=> handleDelete(id)}>
                    <i className="fa fa-trash" aria-hidden="true"></i>
                </button>
            </div>
        ));
        return numMap;
    }

    console.log('numberItems', numbers);

    const handleClickRefresh = () => {
        const refresh = numbers.map(item => ({...item, num:0}))
        setNumbers(refresh);
    }
    const handleClickRestore = () => {
        setNumbers(numberItems);
    }

    const handleAdd = (id: number) => {
        const updated = numbers.map((item) =>
            item.id === id ? { ...item, num: item.num + 1 } : item
        );
        setNumbers(updated);
    };

    const handleRemove = (id: number) => {

        const updated = numbers.map((item) =>
        item.id === id ? { ...item, num: item.num - 1 } : item
        );
        setNumbers(updated);
    }

    const handleDelete = (id: number) => {
        const updated = numbers.filter(item => item.id !== id);
        setNumbers(updated);
    };
    return (
        <>
            <Items/>
            <div className="flex flex-col gap-5 items-center ">
                <div className="flex gap-4">
                    <button
                        onClick={handleClickRefresh}
                        className="bg-[#30a54d] text-white rounded-md p-3 cursor-pointer">
                        Refresh numbers
                    </button>
                    <button
                        disabled={numbers.length > 0}
                        onClick={handleClickRestore}
                        className="bg-[#5bacfc] text-white rounded-md p-3 cursor-pointer">
                        Restore
                    </button>
                </div>

                {numbersMap()}

            </div>
        </>

    )
}

export default Buttons;