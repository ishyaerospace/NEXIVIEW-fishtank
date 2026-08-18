'use client'
import React, { useRef } from 'react'

const Navbar = ({selected_node}) => {
 
    const dropdownRef = useRef();
 
    const openDropdown = () => {
        dropdownRef.current.style.opacity = '1'
        dropdownRef.current.style.pointerEvents = 'auto'
        dropdownRef.current.style.transform = 'translateY(0rem)'
    }
 
    const closeDropdown = () => {
        dropdownRef.current.style.opacity = '0'
        dropdownRef.current.style.pointerEvents = 'none'
        dropdownRef.current.style.transform = 'translateY(-0.5rem)'
    }
 
    const toggleDropdown = () => {
        if (dropdownRef.current.style.opacity === '1') {
            closeDropdown()
        } else {
            openDropdown()
        }
    }
 
  return (
    
      <nav className='relative w-full fixed px-5 lg:px-8 xl:px-10 py-4 flex items-center justify-between z-50 bg-[#0F172A] bg-opacity-100 mb-5 ml-{0px !important}'>
 
        <div className='relative'>
            <span onClick={toggleDropdown} className='font-ovo font-bold cursor-pointer select-none'>{selected_node}</span>
 
            {/* ------dropdown menu------ */}
 
            <ul ref={dropdownRef} className='flex flex-col gap-1 absolute top-10 left-0 w-44 py-3 px-2 rounded-lg bg-[#0F172A] shadow-lg opacity-0 pointer-events-none -translate-y-2 transition-all duration-300 z-50'>
                <li><a className='font-ovo block px-3 py-2 rounded-md hover:bg-gray-600 1F2A3A' onClick={closeDropdown} href="/">home</a></li>
                <li><a className='font-ovo block px-3 py-2 rounded-md hover:bg-gray-600' onClick={closeDropdown} href="/nodes/fishtank">fishtank</a></li>
                <li><a className='font-ovo block px-3 py-2 rounded-md hover:bg-gray-600' onClick={closeDropdown} href="/nodes/garden">garden</a></li>

            </ul>
        </div>
 
      </nav>
    
  )
}
 
export default Navbar