'use client'
import React, { useRef } from 'react'
const selected_node = "nodes";

const Navbar = () => {
 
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
    <>
      <nav className='w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 bg-opacity-100'>
 
        <div className='relative'>
            <span onClick={toggleDropdown} className='font-ovo cursor-pointer select-none'>{selected_node}</span>
 
            {/* ------dropdown menu------ */}
 
            <ul ref={dropdownRef} className='flex flex-col gap-1 absolute top-10 left-0 w-44 py-3 px-2 rounded-lg bg-gray-100 shadow-lg opacity-0 pointer-events-none -translate-y-2 transition-all duration-300 z-50'>
                <li><a className='font-ovo block px-3 py-2 rounded-md hover:bg-gray-200' onClick={closeDropdown} href="/fishtank">fishtank</a></li>
                <li><a className='font-ovo block px-3 py-2 rounded-md hover:bg-gray-200' onClick={closeDropdown} href="/garden">garden</a></li>

            </ul>
        </div>
 
      </nav>
    </>
  )
}
 
export default Navbar