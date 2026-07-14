import React from 'react'
import { useCartItemStore } from '../../cartStore/CartStore'
import { type Product } from './Review'

const CardCheckout = () => {
    const { cartItems }: { cartItems: Product[] } = useCartItemStore()
    const [totalPrice, setTotalPrice] = React.useState(0)
    const [discount, setDiscount] = React.useState(0)
    const handleCheckout = () => {
        alert("Checkout");
    }
    React.useEffect(() => {
        const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
        const totalDiscount =
            cartItems.reduce((acc, item) => {
                const discountedPrice = item.price * ((100 - item.discount) / 100);
                return acc + discountedPrice * item.quantity;
            }, 0)
            ; setTotalPrice(total)
        setDiscount(totalDiscount)
    }, [cartItems])
    return (
        <div className='w-[350px] h-[156px] flex gap-[12px] flex-col '>

            <div className='w-[350px] h-[78px] flex justify-between'>
                <img className='w-[78px] h-[78px]' src='/991e1497c0a1c9e070778c8eb0abab6e98ddb05a.png' />
                <div className='w-[145px] h-[78px] gap-[5px] flex flex-col '>

                    <div className='mt-[5px] flex justify-end '>
                        <p className=' py-[5px] px-[8px]   flex gap-[10px] rounded-[3px] bg-[#4E2FD2] tracking-[-5%] leading-[100%] text-[12px] font-[400] text-[#FFFFFF]'>as low as $19.19/mo</p>
                    </div>

                    <div className='w-[145px] h-[32px] gap-[8px] flex items-center '>
                        <p className='w-[60px] h-[20px] font-[400] line-through leading-[20px] tracking-[0.25%] text-center text-[#6F7882]'>${totalPrice.toFixed(2)}</p>
                        <p className='w-[77px] h-[32px] text-[#4E2FD2] tracking-[-0.13%] font-semibold text-[24px] leading-[32px]'>${discount.toFixed(2)}</p>
                    </div>
                </div>
            </div>

            <div className='w-[350px] h-[74px] pt-[10px] gap-[4px] flex flex-col'>
                <p className='font-semibold text-[12px] leading-[100%] tracking-[-0.06px] text-center text-[#0AA288]'>Congrats! You’re saving ${(totalPrice - discount).toFixed(2)} on your security bundle!</p>
                <div onClick={() => { handleCheckout() }} className="cursor-pointer hover:opacity-90 py-[13px] px-[16px] bg-[#4E2FD2] text-white rounded-[4px] text-[17px] font-[700] text-center">
                    Checkout
                </div>
            </div>

            <p
                className="
                cursor-pointer
    hover:opacity-70
    text-[14px]
    font-normal
    italic
    leading-[120%]
    tracking-[-0.02px]
    text-center
    underline
    text-[#484848]
  "
            >
                Save my system for later
            </p>

        </div>
    )
}

export default CardCheckout