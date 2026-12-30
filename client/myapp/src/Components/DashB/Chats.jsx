import React, { useContext, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { CiSearch } from 'react-icons/ci';
import sideSearch from '../../images/FunnelSimple.png';
import image from '../../images/Group 3.png';
import ChatProp from './ChatProp';
import MyPeople from './MyPeople';
import CallFriend from './PhoneAFriend';
import Messages from './Messages/Messages';
import { storeContext } from '../Context/storeContext';
import Loading from '../../Pages/Loading';
import IndexMyProfile from '../Settings/IndexMyProfile';

const Chats = ({ setOpen, track }) => {
    const { currUser, loading, setSearch, myDetails } = useContext(storeContext)
    const route = useLocation()
    const [location, setLocation] = useState(route.pathname)

    useEffect(() => {
        setLocation(route.pathname)
    }, [route.pathname])

    const checkRoute = location === "/myprofile"
    const listTitle = location === "/mypeople" ? "People" : location === "/call" ? "Calls" : "Chats"
    const listSubtitle = location === "/mypeople" ? "All People" : location === "/call" ? "All Contacts" : "All Chats"

    if (checkRoute) {
        return (
            <div className='flex md:flex-row w-full h-full min-h-0 bg-[#eef3fb]'>
                <IndexMyProfile />
                <div className='w-full p-6 hidden md:flex h-full flex-col gap-4 justify-center items-center'>
                    {myDetails?.avatar?.url && (
                        <img src={myDetails.avatar.url} alt='' className='w-24 h-24 rounded-full object-cover shadow-md' />
                    )}
                    <p className='text-2xl font-[600] text-black'>
                        {myDetails?.firstname} {myDetails?.lastname}
                    </p>
                    <p className='text-sm text-gray-500'>Manage your Connectify account from the settings panel.</p>
                </div>
            </div>
        )
    }

    return (
        <div className='flex md:flex-row w-full h-full min-h-0 bg-[#eef3fb]'>
            <div className='md:max-w-[430px] md:w-[380px] w-full min-h-0 gap-6 flex flex-col p-4 md:p-7 bg-white border-r border-[#d9e4f5]'>
                <div>
                    <p className='text-black text-2xl font-[600]'>{listTitle}</p>
                </div>
                <div>
                    <form className='relative w-full flex items-center' action='' onSubmit={(e) => e.preventDefault()}>
                        <input
                            onChange={(e) => setSearch(e.target.value)}
                            type='text'
                            placeholder='Search'
                            className='p-4 bg-[#EAF2FE] placeholder:text-[#709CE6] outline-none text-lg flex items-center pl-12 pr-12 w-full rounded-3xl'
                        />
                        <CiSearch size={23} className='absolute left-4 text-[#709CE6]' />
                        <img src={sideSearch} alt='' className='absolute right-4 w-[24px] h-[24px]' />
                    </form>
                </div>
                <div className='mt-4 flex flex-col gap-5 overflow-y-auto no-scrollbar min-h-0 flex-1'>
                    <div>
                        <p className='text-lg text-[#676667] font-[700]'>{listSubtitle}</p>
                        <hr className='mt-3 border-[#B4B4B4]' />
                    </div>
                    <Routes>
                        <Route path='/mychats' element={<ChatProp setOpen={setOpen} />} />
                        <Route path='/mypeople' element={<MyPeople setOpen={setOpen} />} />
                        <Route path='/call' element={<CallFriend />} />
                    </Routes>
                </div>
            </div>
            {
                currUser && !currUser.details ? (
                    <div className='w-full p-3 hidden md:flex h-full min-h-0 flex-1 flex-col gap-5 justify-center items-center'>
                        <img src={image} alt='' />
                        <p className='font-[600] font-sans text-md lg:text-xl'>
                            Select a conversation or start a <span className='text-[#5B96F7]'>new one</span>
                        </p>
                    </div>
                )
                    : (
                        loading && loading ? <Loading /> : <div className='w-full hidden md:flex h-full min-h-0 flex-1'>
                            <Messages currUser={currUser} />
                        </div>
                    )
            }
        </div>
    );
};

export default Chats;
