import React from 'react'
import CameraIcon from '../icons/CameraIcon'
import CarrotUp from '../icons/CarrotUp'
import ProductCard from './ProductCard'
import { type Accordion, type Product } from './Builder'
import productsData from '../../products.json'
import AccodionData from '../../accordions.json'

export const DropDown = ({ setIsOpen, card }: { setIsOpen: any, card: Accordion }) => {
    const [arr, setArr] = React.useState<number[]>([])
    const products: Product[] = productsData
    const accordion = AccodionData
    const filterProducts: Product[] = products.filter((el: Product) => el.category === card.name)

    const findAccordion: Accordion | undefined = accordion.find((el: Accordion) => el.name === card.name)
    const index = accordion.indexOf(findAccordion as Accordion)
    const getNextAccordion = accordion[index + 1]

    const handle = (id: number) => {
        if (arr.includes(id)) setArr(arr.filter((el: number) => el !== id))
        else {
            setArr([...arr, id])
        }
    }

    return (
        <div className="rounded-[10px]    py-[15px]  gap-[5px]  bg-[#EDF4FF]">

            <div className='flex flex-col '>
                <div className='flex   px-[15px] font-[400] pb-1 uppercase text-[#484848] text-[12px] '>step {card.numStep} of 4</div>

                <div className='px-[15px] py-[20px] flex flex-col  gap-[15px] border-t-[0.5px] border-[#1F1F1F]'>

                    <div className='flex justify-between items-center'>

                        <div className='flex items-center gap-[8px]'>
                            <CameraIcon />
                            <p className='leading-[100%]  text-[22px] font-semibold'>{card.title}</p>
                        </div>

                        <div className='flex items-center gap-[4px]'>
                            <p className='leading-[16px]  text-[#4E2FD2] font-semibold text-[14px]'>{arr.length} selected </p>
                            <div className='cursor-pointer hover:opacity-70' onClick={() => { setIsOpen(null) }}>
                                <CarrotUp />
                            </div>
                        </div>

                    </div>
                    {/*list cards for products */}
                    <div className='flex flex-wrap justify-center gap-[15px]'>
                        {filterProducts.map((product: any) => (
                            <ProductCard arr={arr} handle={handle} key={product.id} product={product} />
                        ))}
                    </div>


                </div>
                <div className='flex justify-center'>
                    {getNextAccordion && <p onClick={() => { setIsOpen(getNextAccordion.title) }} className='cursor-pointer hover:opacity-70 rounded-[7px] font-semibold text-[18px] text-[#4E2FD2] line-height-[24px] border-1 border-[#4E2FD2] py-[5px] px-[24px] gap-[10px] flex'>Next: {getNextAccordion?.title}</p>}
                </div>
            </div>

        </div>)
}
