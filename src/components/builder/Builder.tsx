import React from 'react'
import AccordionCard from './AccordionCard'
import AccodionData from '../../accordions.json'
export type Accordion = {
    id: number,
    title: string,
    icon: string,
    name: string,
    numStep: number
}
export type Product = {
    id: number,
    image: string,
    name: string,
    discription: string,
    price: number,
    discount: number,
    category: string,
    colors: { id: number, color: string, image: string }[],

}

const Builder = () => {

    const [isOpen, setIsOpen] = React.useState("Choose your cameras");

    const accordion = AccodionData
    // const [count, setCount] = useState(1);
    return (
        <div className='flex flex-col  w-[768px] gap-[13px]'>
            {/* accordion */}
            {accordion.map((card: any) => (<AccordionCard isOpen={isOpen} setIsOpen={setIsOpen} key={card.id} card={card} />))}

        </div>
    )
}

export default Builder