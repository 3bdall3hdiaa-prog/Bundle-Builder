import React from 'react'
import ItemCard from './ItemCard'
import { type Product } from './Review'

const CartItemCard = ({ cartItems, el }: { cartItems: Product[], el: { id: number, name: string, category: string } }) => {
    const filterItems = cartItems.filter((item: any) => item.category === el.name)
    return (
        <div className='w-[350px]  border-t-[1px] border-[#CED6DE] pt-[15px] gap-[8px] flex flex-col'>
            <p className='text-[#A8B2BD] text-[12px] font-[400] uppercase tracking-[3%] leading-[16px]'>{el.name}</p>
            <div className='w-[350px] flex flex-col gap-[12px]'>
                {/*card */}
                {filterItems.map((el: any) => <ItemCard key={el.id} product={el} />)}
            </div>
        </div>
    )
}

export default CartItemCard