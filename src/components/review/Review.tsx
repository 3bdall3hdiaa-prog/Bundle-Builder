import React from 'react'
import { useCartItemStore } from '../../cartStore/CartStore'
import CartItemCard from './CartItemCard'
import CardShipping from './CardShipping'
import CardCheckout from './CardCheckout'
import CardCategoryData from '../../cartCategory.json'
export type Product = {
    id: number,
    image: string,
    name: string,
    discription: string,
    price: number,
    discount: number,
    category: string,
    color: {
        id: number, color: string, image: string,
    }[]
    quantity: number

}

const Review = () => {
    const { cartItems }: { cartItems: Product[] } = useCartItemStore()

    const cartCategory = CardCategoryData
    return (
        <div className="bg-[#EDF4FF] w-[399px] h-[855px] top-[49.4px] left-[919px] rounded-[10px] pt-[10px] gap-[5px] flex flex-col">

            <p className='px-[15px] font-semibold uppercase text-[12px] text-[#484848] leading-[100%] tracking-[1.6px]'>REVIEW</p>


            <div className='w-[390px] h-[823px] pt-[20px] pb-[31px] px-[20px] gap-[10px] flex flex-col'>

                <div className='gap-[5px] flex  flex-col w-[350px] h-[63px] leading-none'>
                    <p className='tracking-[0.6px] font-semibold text-[22px] text-[#1F1F1F]'>Your security system</p>
                    <p className='leading-[130%] tracking-[0.6px] font-semibold  text-[14px] text-[#1F1F1FBF]'>Review your personalized protection system designed to keep what matters most safe.</p>
                </div>

                {cartCategory.map((el) => <CartItemCard key={el.id} el={el} cartItems={cartItems} />)}
                <CardShipping />
                <CardCheckout />


            </div>
        </div>


    )
}

export default Review