import React from 'react'
import FastShipping from '../icons/FastShipping'

const CardShipping = () => {
    return (
        <div className='w-[350px]  border-t-[1px] border-[#CED6DE] pt-[15px] gap-[8px] flex flex-col'>
            <div className='flex justify-between gap-[16px] '>

                <div className='flex items-center gap-[12px] '>
                    <FastShipping />
                    <p className='w-[156px] h-[16px] tracking-[0.5%] leading-[16px] text-[14px] text-[#0B0D10]'>Fast Shipping</p>
                </div>

                <div className={`  items-center `}>
                    <p className='line-through text-[#6F7882] tracking-[0.5%] text-[14px] leading-[16px] font-semibold'>$5</p>
                    <p className=' text-[#4E2FD2] tracking-[0.5%] text-[14px] leading-[16px] font-semibold'>FREE</p>
                </div>
            </div>
        </div>
    )
}

export default CardShipping