import React from 'react'
import Quantity from '../Quantity'
import { type Product } from './Builder'
import ColorCard from './ColorCard'
import { useCartItemStore } from '../../cartStore/CartStore'

const ProductCard = ({ handle, product, arr }: { handle: (id: number) => void, product: Product, arr: number[] }) => {
    const { addToCart } = useCartItemStore()
    const [color, setColor] = React.useState<number>(0)
    const [quantity, setQuantity] = React.useState<number>(0)
    const handleQuantity = (operation: string) => {
        if (operation === "add") {
            setQuantity(quantity + 1)
        }
        if (operation === "sub") {
            if (quantity > 0) setQuantity(quantity - 1)
        }

    }
    return (
        <div onClick={() => { handle(product.id); addToCart(product, quantity) }} className={`flex bg-[#FFFFFF] w-[361.5px] h-[159px] rounded-[10px] p-[11px] gap-[19px]  ${arr.includes(product.id) ? "border-[#4E2FD2] border-[2px]" : ""}`}>
            <div className=' flex  items-end rounded-[5px] relative'>
                <img className='object-contain w-[101] h-[137px] pt-4' src={product.image} alt="" />
                {product.discount && <div className='absolute top-0 left-0 rounded-[10px] flex gap-[10px] bg-[#4E2FD2] py-[2px] px-[6px] '><span className='text-white font-[400] text-[12px]'>Save {product.discount}%</span></div>}
            </div>
            <div className='w-[219.5px] h-[137px] gap-[10px] flex flex-col'>

                <div className='flex flex-col leading-none gap-[8px] '>
                    <p className='font-[400] text-[16px] text-[#1F1F1F]'>{product.name}</p>
                    <p className='font-[400] text-[12px] text-[#1F1F1FBF] '>{product.discription} <span className='underline text-blue-700'>Learn More</span></p>
                </div>
                {/*colors */}
                <div onClick={(e) => { e.stopPropagation() }} className='grid grid-cols-3 gap-[6px]'>


                    {
                        product.colors.map((el: { id: number, color: string, image: string }) =>
                            <ColorCard key={el.id} el={el} color={color} setColor={setColor} />
                        )
                    }

                </div>
                {/*quantity and price */}
                <div className="flex items-center justify-between">
                    {/* Quantity */}
                    <Quantity handleQuantity={handleQuantity} quantity={quantity} />
                    {/* Price */}
                    <div className="flex flex-col items-end leading-none">
                        <span className="text-[16px] font-normal text-[#D8392B] line-through">
                            {product.discount > 0 ? `$${product.price * (100 - product.discount) / 100}` : null}
                        </span>

                        <span className="text-[16px] font-normal text-[#0B0D10]">
                            ${product.price}
                        </span>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default ProductCard