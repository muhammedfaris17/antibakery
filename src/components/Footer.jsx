import { MapPin, Phone ,Mail } from ''
import React from 'react'
import  {Facebook,Instagram,Youtube} from ''

const Footer = () => {
  return (
    <footer className=' container-x  border-t border-line grid grid-cols-3 pt-4'>
      <div className='flex flex-col gap-6'>
        <h1 className="font-script  text-4xl text-primary">Anti</h1>
        <p className='text-[15px] text-slate-700 leading-[30px]'>Baking happiness into every bite. <br /> Fresh ingredients, handmade with <br /> love.</p>

        <div className='flex gap-3'>
          <Facebook className="w-4"/>
          <Instagram/>
          <Youtube/>
        </div>
    
      </div>

      

      <div className='flex flex-col gap-4'>
        <h1 className='font-bold'>Quick Links</h1>
       <a href="" className='flex gap-1'>Home</a>
        <a href="" className='flex gap-1'>Menu</a> 
       <a href="" className='flex gap-1'>About Us</a>
       <a href=""className='flex gap-1'>Contact</a>
      </div>
      
      <div className='flex flex-col gap-6'>
        <h1 className=' font-bold'>Visit or Talk to Us</h1>
        <p className='flex gap-4'><MapPin/> 123 Sweet Avenue, Bakery Town, USA</p>
        <p  className='flex gap-4'><Phone/>+1 234 567 890</p>
        <p  className='flex gap-4'><Mail/>hello@anti.com</p>
      </div>

    </footer>
    
  )
}

export default Footer