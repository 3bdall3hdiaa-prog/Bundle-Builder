import React from 'react'

const Quantity = ({ quantity, handleQuantity }: { quantity: number, handleQuantity: (operation: string) => void }) => {
    return (
        <div onClick={(e) => { e.stopPropagation() }} className=" flex h-[28px] w-[72px] items-center justify-between">
            <button onClick={() => { handleQuantity("sub") }} className="cursor-pointer hover:opacity-70 flex h-[20px] w-[20px] items-center justify-center rounded-[4px] border border-[#E6EBF0] bg-[#F0F4F7] text-[#6F7882] leading-none">
                −
            </button>

            <span className="text-[16px] font-normal leading-[20px] text-[#0B0D10]">
                {quantity}
            </span>

            <button onClick={() => { handleQuantity("add") }} className="cursor-pointer hover:opacity-70 flex h-[20px] w-[20px] items-center justify-center rounded-[4px] border border-[#E6EBF0] bg-[#F0F4F7] text-[#6F7882] leading-none">
                +
            </button>
        </div>

    )
}

export default Quantity