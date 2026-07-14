import React from 'react'
import PlanIcon from '../icons/PlanIcon'
import CarrotDown from '../icons/CarrotDown'
import SensorsIcon from '../icons/SensorsIcon'
import ExtraIcon from '../icons/ExtraIcon'
import CameraIcon from '../icons/CameraIcon'
import { type Accordion } from './Builder'
import { DropDown } from './DropDown'


const AccordionCard = ({ card, isOpen, setIsOpen }: { card: Accordion, isOpen: string, setIsOpen: any }) => {
    return (
        <>
            {isOpen === card.title ? <DropDown setIsOpen={setIsOpen} card={card} /> : (
                <div className='flex flex-col gap-[5px]'>
                    <div className='px-[15px] font-[400] pb-1 uppercase text-[#484848] text-[12px] '>step {card.numStep} of 4</div>
                    <div className='flex justify-between items-center border-y-[0.5px] py-[20px] px-[15px] gap-[3px] border-[#1F1F1F]  h-[67px] '>

                        <div className='flex gap-[8px]'>
                            {card.icon == "PlanIcon" ? <PlanIcon /> : card.icon == "SensorsIcon" ? <SensorsIcon /> : card.icon == "ExtraIcon" ? <ExtraIcon /> : <CameraIcon />}
                            <p className='text-[#0B0D10] leading-[100%]  text-[22px] font-semibold'>{card.title}</p>
                        </div>

                        <div className='cursor-pointer hover:opacity-70' onClick={() => { setIsOpen(card.title) }}>
                            <CarrotDown />
                        </div>
                    </div>

                </div>
            )}
        </>
    )
}

export default AccordionCard