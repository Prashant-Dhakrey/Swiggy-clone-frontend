import React, { useState } from 'react'
import { RxCaretDown } from 'react-icons/rx'
import { IoIosSearch } from 'react-icons/io'
import { CiDiscount1 } from "react-icons/ci";


const Header = () => {

  const [toggle, setToggle] = useState(false);

  const showSideMenu = () => {

    console.log("Hii !")
    setToggle(true);

  }

  const hideSideMenu = (e) => {
    e.preventDefault()
    setToggle(false);
  }

  const link = [
    {
      icon: <IoIosSearch />,
      name: "Search"
    },
    {
      icon: <CiDiscount1 />,
      name: "offer",
      sup: "New"
    },
    {
      icon: "",
      name: "Help"
    },
    {
      icon: "",
      name: "Sign In"
    },
    {
      icon: "",
      name: "Cart",
      
    },

  ]


  return (
    <>

      <div className='black-overlay w-full h-full fixed duration-500' onClick={hideSideMenu}
        style={{
          opacity: toggle ? 1 : 0,
          visibility: toggle ? "visible" : "hidden"

        }}>

        <div

          onClick={(e) => {
            e.stopPropagation();
          }}

          className='w-[500px] bg-white h-full absolute duration-[300ms]'
          style={{
            left: toggle ? "0%" : "-100%"

          }}></div>
      </div>
      <header className='p-[15px] shadow-xl'>
        <div className='max-w-[1200px] mx-auto border border-red-500 flex items-center'>
          <div className='w-[100px] '>
            <img src="images/logo.png" className='w-full' />
          </div>
          <div >
            <h3> <span className='font-bold  border-b-[3px]'>Ratanada</span>
              Jodhpur,Rajastan, India
              <RxCaretDown
                onClick={showSideMenu}
                fontSize={25} className='inline text-[#fc8019] cursor-pointer' /></h3>
          </div>
          <nav className='flex list-none gap-5 ml-auto font-semibold tex-xl'>

            {
              link.map(
                (link,  index ) => {
                  return <li key={index} className='flex items-center gap-2 hover:text-[#fc8019] cursor-pointer ' >
                    {link.icon}
                    {link.name}
                    <super>{link.sup}</super>
                  </li>
                }
              )
            }


          </nav>
        </div>
      </header>
    </>
  )
}

export default Header
