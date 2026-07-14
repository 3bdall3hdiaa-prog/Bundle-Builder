import React from 'react'

const ColorCard = ({ el, color, setColor }: { el: { id: number, color: string, image: string }, color: number, setColor: any }) => {
    return (
        <div onClick={() => { setColor(el.id) }} key={el.id} className={`cursor-pointer flex items-center overflow-hidden w-[65px] h-[26px] rounded-[2px] py-[1px] px-[3px] border-[0.5px] ${el.id === color ? "border-[#0AA288] bg-[#1DF0BB0A]" : "border-gray-300 bg-white"} `}>
            <img className=' object-contain w-[28px] h-[28px] rounded-[5px]' src={el.image} alt="" />
            <p className='font-[400] text-[10px] text-[#1F1F1F] capitalize'>{el.color}</p>
        </div>
    )
}

export default ColorCard