import React from 'react'
import Quantity from '../Quantity'
import { type Product } from './Review'
import { useCartItemStore } from '../../cartStore/CartStore'

const ItemCard = ({ product }: { product: Product }) => {
    const [quantity, setQuantity] = React.useState<number>(product.quantity)
    const { updateQuantity } = useCartItemStore()
    const handleQuantity = (operation: string) => {
        if (operation === "add") {
            updateQuantity(product.id, quantity + 1)
            setQuantity(quantity + 1)
        }
        if (operation === "sub") {
            updateQuantity(product.id, quantity - 1)
            if (quantity > 0) setQuantity(quantity - 1)
        }

    }
    return (
        <div className='flex justify-between gap-[16px] '>
            <div className='flex items-center gap-[12px] '>
                <img className='w-[41px] h-[41px] rounded-[5px] bg-white' src={product.image} />
                <p className='w-[156px] h-[16px] tracking-[0.5%] leading-[16px] text-[14px] text-[#0B0D10]'>{product.name}</p>
                {product.category !== "plan" && <Quantity quantity={quantity} handleQuantity={handleQuantity} />}
            </div>
            <div className={`${product.discount > 0 ? "" : "flex items-center"}`}>
                {product.discount > 0 && <p className='line-through text-[#6F7882] tracking-[0.5%] text-[14px] leading-[16px] font-semibold'>${product.price * (100 - product.discount) / 100}</p>}
                <p className=' text-[#4E2FD2] tracking-[0.5%] text-[14px] leading-[16px] font-semibold'>{product.discount == 100 ? "FREE" : "$" + product.price}</p>
            </div>
        </div>
    )

}

export default ItemCard