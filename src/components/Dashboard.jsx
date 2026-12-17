import React, { useState } from 'react'
import { Outlet, NavLink, useParams, useNavigate } from 'react-router-dom'
import { AlignLeft, CalendarCheck2, Gift, HatGlasses, Images, LayoutGridCircles, LibraryBig, LogOut, MessageCircle, PanelLeft, Pin, Plug, Search, Settings, SquarePen, Upload } from 'lucide-react'
import gpt from '../images/gpt-icon.png'
import AuthModal from './AuthModal'
import { useAuth } from '../context/AuthContext'

const Dashboard = () => {

    const { actualchat } = useParams();
    const navigate = useNavigate();

    // the real user from firebase, null when logged out
    const { user, loginWithGoogle, logout } = useAuth();
    const isAuthenticated = !!user;

    // letters for the avatar when there's no google photo
    // filter(Boolean) removes empty bits in case the name has double spaces
    const initials = user?.displayName
        ? user.displayName.split(' ').filter(Boolean).map((name) => name[0]).join('').slice(0, 2)
        : user?.email?.[0] || ''

    // google photos sometimes fail to load, so if that happens we fall back to the initials
    const [photoFailed, setPhotoFailed] = useState(false);
    const showPhoto = user?.photoURL && !photoFailed;

    // starts open on laptop, but closed on mobile (768px is where md starts)
    const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth >= 768);
    const [isHovered, setIsHovered] = useState(false);

    // controls the login/signup modal, header and sidebar buttons all share this
    const [authOpen, setAuthOpen] = useState(false);
    const openAuth = () => setAuthOpen(true)
    const closeAuth = () => setAuthOpen(false)

    // A google handler that runs when the google button in the modal is clicked
    const handleGoogle = async () => {
        try {
            await loginWithGoogle()
            // logged in, so close the modal
            closeAuth()
        } catch (error) {
            // closing the popup yourself isn't a real error, so ignore it
            if (error.code !== 'auth/popup-closed-by-user') {
                console.error('google login failed:', error)
            }
        }
    }

    // logs out with firebase, then sends you back home and closes the drawer on phone
    // the ui flips back to logged out by itself because user becomes null
    const handleLogout = async () => {
        try {
            await logout()
            navigate('/')
            closeOnMobile()
        } catch (error) {
            console.error('logout failed:', error)
        }
    }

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
            <div className="flex w-screen h-screen max-md:h-dvh max-md:relative overflow-hidden">
                {/* Sidebar */}
                <div className={`flex flex-col gap-[25px] py-[10px] border-r-[0.1px] h-full border-gray-200 ${sidebarOpen ? 'px-[15px] max-md:absolute max-md:inset-y-0 max-md:left-0 max-md:w-[80%] max-md:border-r-0' : 'w-[56px] shrink-0 items-center px-[10px] max-md:hidden'}`}>

                    {sidebarOpen ? (<>
                        <div className="w-[350px] flex flex-col gap-[15px] flex-1 min-h-0 max-md:w-full">
                            {/* Navbar */}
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

                            {/* Other side bar content, this is the only part of the sidebar that scrolls*/}
                            {/* the bottom padding is only needed when the pinned list shows (logged in), so the last chat clears the floating buttons*/}
                            <div className={`flex flex-col gap-[15px] flex-1 min-h-0 overflow-y-auto overscroll-contain ${isAuthenticated ? 'max-md:pb-[90px]' : ''}`}>
                                {/* chat sides div*/}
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
                                    {/* 7, logout: phone only and only when logged in, same classes as explore so it looks like a normal item*/}
                                    {/* on laptop the logout button is in the profile section at the bottom instead*/}
                                    {isAuthenticated && (
                                        <NavLink
                                            onClick={handleLogout}
                                            className="hidden max-md:flex w-full items-center gap-[7px] group py-[8px] px-[12px] hover:bg-gray-100 rounded-[10px cursor-pointer] max-md:gap-[15px] max-md:py-[12px]">
                                            <LogOut className='font-light' size={18} />
                                            <p className="text-sm capitalize max-md:text-[15px]">logout</p>
                                        </NavLink>
                                    )}
                                </div>

                                {/* pinned chats, only shows when logged in*/}
                                {isAuthenticated && (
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
                                )}
                            </div>

                            {/* bottom of the sidebar, mt-auto pushes it down on laptop*/}
                            {isAuthenticated ? (
                                /* logged in: profile + logout, laptop only (phone uses the logout item above)*/
                                <div className="mt-auto flex flex-col gap-[12px] border-t border-gray-200 pt-[15px] max-md:hidden">
                                    {/* photo on the left, name and plan on the right*/}
                                    <div className="flex items-center gap-[10px] px-[4px]">
                                        <div className="w-[38px] h-[38px] shrink-0 rounded-full bg-gray-100 overflow-hidden flex items-center justify-center">
                                            {showPhoto ? (
                                                <img
                                                    src={user.photoURL}
                                                    alt="profile"
                                                    referrerPolicy="no-referrer"
                                                    onError={() => setPhotoFailed(true)}
                                                    className="w-full h-full object-cover" />
                                            ) : (
                                                <p className="text-sm font-semibold uppercase">{initials}</p>
                                            )}
                                        </div>
                                        {/* min-w-0 lets truncate work so a long name doesn't push the layout*/}
                                        <div className="flex flex-col min-w-0">
                                            <p className="text-sm font-semibold truncate">{user.displayName || user.email}</p>
                                            <p className="text-[11px] text-gray-400">Free</p>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="w-full bg-gray-100 hover:bg-gray-200 text-black text-sm font-medium rounded-[25px] py-[9px] cursor-pointer">
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                /* logged out: login promo box*/
                                /* max-md:mb-[75px] lifts it above the floating buttons on phone*/
                                <div className="mt-auto flex flex-col gap-[8px] border-t border-gray-200 pt-[15px] max-md:mb-[75px]">
                                    <h3 className="text-sm font-semibold text-black">Get responses tailored to you</h3>
                                    <p className="text-[12px] text-gray-600">Log in to get answers based on saved chats, plus create images and upload files.</p>
                                    <button
                                        type="button"
                                        onClick={openAuth}
                                        className="w-full bg-gray-100 hover:bg-gray-200 text-black text-sm font-medium rounded-[25px] py-[9px] cursor-pointer">
                                        Log in
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* floating buttons at the bottom of the drawer, phone only*/}
                        <button
                            type="button"
                            onClick={() => {
                                navigate('/')
                                closeOnMobile()
                            }}
                            className="hidden max-md:flex absolute bottom-[20px] left-[15px] items-center gap-[8px] bg-blue-600 text-white font-semibold rounded-full py-[10px] px-[20px] shadow-lg">
                            <SquarePen size={18} />
                            <p className="text-sm capitalize">chat</p>
                        </button>
                        {/* logged in shows the profile avatar, logged out shows the settings icon*/}
                        {isAuthenticated ? (
                            <span className="hidden max-md:flex absolute bottom-[20px] right-[15px] w-[46px] h-[46px] items-center justify-center rounded-full bg-gray-100 text-sm font-semibold shadow-lg overflow-hidden">
                                {showPhoto ? (
                                    <img
                                        src={user.photoURL}
                                        alt="profile"
                                        referrerPolicy="no-referrer"
                                        onError={() => setPhotoFailed(true)}
                                        className="w-full h-full object-cover" />
                                ) : (
                                    <p className="text-sm uppercase">{initials}</p>
                                )}
                            </span>
                        ) : (
                            <span className="hidden max-md:flex absolute bottom-[20px] right-[15px] w-[46px] h-[46px] items-center justify-center rounded-full bg-gray-100 shadow-lg cursor-pointer">
                                <Settings size={20} className='text-gray-700' />
                            </span>
                        )}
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
                                        className="hidden max-md:block p-[12px] rounded-full bg-gray-100 cursor-pointer">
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
                                    className="hidden max-md:block p-[12px] rounded-full bg-gray-100 cursor-pointer">
                                    <AlignLeft size={18} />
                                </span>

                                {isAuthenticated ? (
                                    /* logged in: your old header stuff*/
                                    /* max-md:contents means this div disappears on phone and its children join the row above*/
                                    <div className="flex items-center gap-[10px] max-md:contents">
                                        <div className="flex items-center gap-[4px] py-[7px] max-md:py-[8px] max-md:px-[15px] px-[10px] group hover:bg-blue-50 cursor-pointer rounded-[5px] max-md:bg-gray-100 max-md:rounded-full">
                                            <Gift size={18} className='text-blue-500 max-md:hidden' />
                                            <div className="text-sm capitalize text-blue-500 font-semibold">
                                                <p className="max-md:hidden">free offer</p>
                                                <p className="hidden max-md:block text-[14px]">upgrade</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center rounded-full p-[10px] group hover:bg-gray-100 cursor-pointer max-md:ml-auto max-md:bg-gray-100 max-md:p-[12px]">
                                            <HatGlasses size={18} className='text-gray-400 max-md:text-gray-700' />
                                        </div>
                                    </div>
                                ) : (
                                    /* logged out: login and signup buttons, both open the same modal*/
                                    /* max-md:ml-auto pushes them to the right of the hamburger on phone*/
                                    <div className="flex items-center gap-[10px] max-md:ml-auto">
                                        <button
                                            type="button"
                                            onClick={openAuth}
                                            className="bg-black hover:bg-gray-800 text-white text-sm font-medium rounded-full py-[8px] px-[18px] cursor-pointer max-md:px-[15px]">
                                            Login
                                        </button>
                                        <button
                                            type="button"
                                            onClick={openAuth}
                                            className="bg-white hover:bg-gray-50 text-black text-sm font-medium border border-gray-300 rounded-full py-[8px] px-[18px] cursor-pointer max-md:px-[15px]">
                                            Signup for free
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </header>
                    {/* this is the only part of the main area that scrolls*/}
                    <div className="flex-1 min-h-0 flex flex-col">
                        <Outlet />
                    </div>


                </main>


            </div >

            {/* the modal sits out here and not inside main, because main gets translate-x on phone and that breaks fixed positioning for anything inside it*/}
            <AuthModal isOpen={authOpen} onClose={closeAuth} onGoogle={handleGoogle} />

        </div >
    )
}

export default Dashboard