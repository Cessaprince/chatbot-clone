import React, { useState } from 'react'
import { Outlet, NavLink, useParams, useNavigate } from 'react-router-dom'
import { AlignLeft, CalendarCheck2, Gift, HatGlasses, Images, LayoutGridCircles, LibraryBig, MessageCircle, PanelLeft, Pin, Plug, Search, SquarePen, Upload } from 'lucide-react'
import gpt from '../images/gpt-icon.png'

const Dashboard = () => {

    const { actualchat } = useParams()
    const navigate = useNavigate()

    // starts open on laptop, but closed on mobile (768px is where md starts)
    const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth >= 768);
    const [isHovered, setIsHovered] = useState(false);

    // dummy pinned chats for the mobile drawer, you can replace these later
    const pinnedChats = [
        'CSC 301 - Data Structures',
        'MIVA_CSC303: Introduction',
        'ICT 305 - Data Communication',
        'CSC 309 - Artificial Intelligence',
    ]

    // only closes the sidebar if we're on a phone
    const closeOnMobile = () => {
        if (window.innerWidth < 768) {
            setSidebarOpen(false)
        }
    }

    return (
        <div>
            {/* max-md:relative and overflow-hidden so the pushed page doesn't make the screen scroll sideways */}
            <div className="flex w-screen h-screen max-md:h-dvh max-md:relative overflow-hidden">                {/* Sidebar */}
                <div className={`flex flex-col overflow-y-auto gap-[25px] py-[10px] border-r-[0.1px] h-full border-gray-200 ${sidebarOpen ? 'px-[15px] max-md:absolute max-md:inset-y-0 max-md:left-0 max-md:w-[80%] max-md:border-r-0' : 'w-[56px] shrink-0 items-center px-[10px] max-md:hidden'}`}>

                    {sidebarOpen ? (<>
                        <div className="w-[350px] flex flex-col gap-[15px] flex-1 min-h-0 max-md:w-full">                            {/* Navbar */}
                            <NavLink className="flex w-full justify-between items-center">
                                <h1 className='font-semibold text-[19px] capitalize max-md:text-[21px]'>chatGPT</h1>
                                <div className="flex items-center gap-[5px]">
                                    <span className="p-[10px] rounded-full group hover:bg-gray-100 max-md:bg-gray-100">
                                        <Search size={17} className='text-gray-400 max-md:text-gray-700' />
                                    </span>
                                    {/* this one is for laptop only, phone uses the hamburger and tapping the page*/}
                                    <span
                                        onClick={() => {
                                            setSidebarOpen(!sidebarOpen)
                                        }}
                                        className="p-[10px] rounded-full group hover:bg-gray-100 max-md:hidden">
                                        <PanelLeft size={18} className='text-gray-400' />
                                    </span>
                                </div>
                            </NavLink>

                            {/* Other side bar content */}
                            <div className='flex flex-col gap-[15px] flex-1 min-h-0 overflow-y-auto overscroll-contain max-md:pb-[90px]'>                                {/* chat sides div*/}
                                <div className="flex flex-col gap-[3px]">
                                    {/* each chat*/}
                                    {/* new chat is hidden on phone because the blue Chat button does that job*/}
                                    <NavLink
                                        onClick={() => {
                                            navigate('/')
                                        }}
                                        className="flex w-full items-center gap-[7px] group py-[8px] px-[12px] hover:bg-gray-100 rounded-[10px cursor-pointer] max-md:hidden">
                                        <SquarePen className='font-light' size={18} />
                                        <p className="text-sm capitalize">New chat</p>
                                    </NavLink>
                                    {/* 2*/}
                                    <NavLink className="flex w-full items-center gap-[7px] group py-[8px] px-[12px] hover:bg-gray-100 rounded-[10px cursor-pointer] max-md:gap-[15px] max-md:py-[12px]">
                                        <Images className='font-light' size={18} />
                                        <p className="text-sm capitalize max-md:text-[15px]">images</p>
                                    </NavLink>
                                    {/* 3*/}
                                    <NavLink className="flex w-full items-center gap-[7px] group py-[8px] px-[12px] hover:bg-gray-100 rounded-[10px cursor-pointer] max-md:gap-[15px] max-md:py-[12px]">
                                        <CalendarCheck2 className='font-light' size={18} />
                                        <p className="text-sm capitalize max-md:text-[15px]">scheduled</p>
                                    </NavLink>
                                    {/* 4*/}
                                    <NavLink className="flex w-full items-center gap-[7px] group py-[8px] px-[12px] hover:bg-gray-100 rounded-[10px cursor-pointer] max-md:gap-[15px] max-md:py-[12px]">
                                        <LibraryBig className='font-light' size={18} />
                                        <p className="text-sm capitalize max-md:text-[15px]">library</p>
                                    </NavLink>
                                    {/* 5*/}
                                    <NavLink className="flex w-full items-center gap-[7px] group py-[8px] px-[12px] hover:bg-gray-100 rounded-[10px cursor-pointer] max-md:gap-[15px] max-md:py-[12px]">
                                        <Plug className='font-light' size={18} />
                                        <p className="text-sm capitalize max-md:text-[15px]">plugins</p>
                                    </NavLink>
                                    {/* 6*/}
                                    <NavLink className="flex w-full items-center gap-[7px] group py-[8px] px-[12px] hover:bg-gray-100 rounded-[10px cursor-pointer] max-md:gap-[15px] max-md:py-[12px]">
                                        <LayoutGridCircles className='font-light' size={18} />
                                        <p className="text-sm capitalize max-md:text-[15px]">explore</p>
                                    </NavLink>
                                </div>

                                {/* pinned chats, phone only (remove md:hidden if you want it on laptop too)*/}
                                <div className="flex flex-col">
                                    <p className="text-gray-500 font-semibold px-[12px] py-[12px] text-[14px]">Pinned</p>
                                    {pinnedChats.map((chat, index) => (
                                        <NavLink
                                            key={index}
                                            onClick={closeOnMobile}
                                            className="flex w-full items-center gap-[15px] py-[10px] px-[12px] group hover:bg-gray-100 rounded-[7px]">
                                            <MessageCircle size={18} className='shrink-0 hidden max-md:block' />
                                            <p className="text-[14px] truncate">{chat}</p>
                                        </NavLink>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* floating buttons at the bottom of the drawer, phone only*/}
                        <button
                            type="button"
                            onClick={() => {
                                navigate('/')
                                closeOnMobile()
                            }}
                            className="md:hidden absolute bottom-[20px] left-[15px] flex items-center gap-[8px] bg-blue-600 text-white font-semibold rounded-full py-[10px] px-[20px] shadow-lg">
                            <SquarePen size={18} />
                            <p className="text-sm capitalize">chat</p>
                        </button>
                        <span className="md:hidden absolute bottom-[20px] right-[15px] w-[46px] h-[46px] flex items-center justify-center rounded-full bg-gray-100 text-sm font-semibold shadow-lg">
                            <p className="text-sm uppercase">pp</p>
                        </span>
                    </>) : (
                        <div className="w-[36px] flex flex-col items-center justify-center gap-[10px]">
                            {/* the icons*/}
                            <div
                                onMouseEnter={() => {
                                    setIsHovered(true)
                                }}
                                onMouseLeave={() => {
                                    setIsHovered(false)
                                }}
                                className='w-full'>
                                {isHovered ? (
                                    <div className="w-[36px] h-[36px]">
                                        <button
                                            type="button"
                                            onClick={() => { setSidebarOpen(!sidebarOpen) }}
                                            className="w-full h-full flex items-center justify-center cursor-pointer rounded-[5px] group hover:bg-gray-200">
                                            <PanelLeft size={18} />
                                        </button>
                                    </div>
                                ) : (
                                    <div className="w-[36px] h-[36px] flex items-center justify-center">
                                        <img src={gpt} alt="ChatGPT" className='w-[28px] h-[28px] object-cover' />
                                    </div>
                                )}

                            </div>

                            <span className="w-[36px] h-[36px] flex items-center justify-center cursor-pointer rounded-[5px] group hover:bg-gray-200">
                                <SquarePen size={18} />
                            </span>
                            <span className="w-[36px] h-[36px] flex items-center justify-center cursor-pointer rounded-[5px] group hover:bg-gray-200">
                                <Search size={18} />
                            </span>
                            <span className="w-[36px] h-[36px] flex items-center justify-center cursor-pointer rounded-[5px] group hover:bg-gray-200">
                                <Pin size={18} />
                            </span>
                            <span className="w-[36px] h-[36px] flex items-center justify-center cursor-pointer rounded-[5px] group hover:bg-gray-200">
                                <MessageCircle size={18} />
                            </span>
                            <span className="w-[36px] h-[36px] flex items-center justify-center cursor-pointer rounded-[5px] group hover:bg-gray-200">
                                <LibraryBig size={18} />
                            </span>
                        </div>
                    )}


                </div>

                {/* main area*/}
                {/* on phone: sits on top of the sidebar, and slides right when sidebarOpen is true so only a small part shows*/}
                <main
                    onClick={() => {
                        // tapping the little visible part of the page closes the drawer (phone only)
                        if (sidebarOpen && window.innerWidth < 768) {
                            setSidebarOpen(false)
                        }
                    }}
                    className={`flex flex-col flex-1 min-h-0 min-w-0 overflow-hidden gap-[20px] py-[10px] px-[20px] max-md:px-[15px] max-md:relative max-md:z-10 max-md:bg-white max-md:transition-transform max-md:duration-300 ${sidebarOpen ? 'max-md:translate-x-[80%] max-md:rounded-l-[30px] max-md:shadow-2xl' : ''}`}>
                    <header className='shrink-0'>
                        {actualchat ? (
                            <div className="flex w-full items-center justify-between">
                                <div className="flex items-center gap-[10px]">
                                    {/* hamburger, phone only*/}
                                    <span
                                        onClick={() => setSidebarOpen(true)}
                                        className="md:hidden p-[12px] rounded-full bg-gray-100 cursor-pointer">
                                        <AlignLeft size={18} />
                                    </span>
                                    <h1 className="font-normal text-[16px] capitalize">{actualchat}</h1>
                                </div>
                                <span className="group p-[10px] hover:bg-gray-100 cursor-pointer rounded-full">
                                    <Upload size={18} />
                                </span>
                            </div>
                        ) : (
                            <div className="flex w-full items-center justify-end max-md:justify-start max-md:gap-[10px]">
                                {/* hamburger, phone only*/}
                                <span
                                    onClick={() => setSidebarOpen(true)}
                                    className="md:hidden p-[12px] rounded-full bg-gray-100 cursor-pointer">
                                    <AlignLeft size={18} />
                                </span>
                                {/* max-md:contents means this div disappears on phone and its children join the row above*/}
                                <div className="flex items-center gap-[10px] max-md:contents">
                                    <div className="flex items-center gap-[4px] py-[7px] max-md:py-[8px] max-md:px-[15px] px-[10px] group hover:bg-blue-50 cursor-pointer rounded-[5px] max-md:bg-gray-100 max-md:rounded-full">
                                        <Gift size={18} className='text-blue-500 max-md:hidden' />
                                        <p className="text-sm capitalize text-blue-500 font-semibold">
                                            <span className="max-md:hidden">free offer</span>
                                            <span className="md:hidden text-[14px]">upgrade</span>
                                        </p>
                                    </div>
                                    <div className="flex items-center rounded-full p-[10px] group hover:bg-gray-100 cursor-pointer max-md:ml-auto max-md:bg-gray-100 max-md:p-[12px]">
                                        <HatGlasses size={18} className='text-gray-400 max-md:text-gray-700' />
                                    </div>
                                </div>
                            </div>
                        )}
                    </header>
                    {/* on phone this fills the leftover height so Home can push the input to the bottom*/}
                    <div className="flex-1 min-h-0 flex flex-col">
                        <Outlet />
                    </div>


                </main>


            </div >

        </div >
    )
}

export default Dashboard