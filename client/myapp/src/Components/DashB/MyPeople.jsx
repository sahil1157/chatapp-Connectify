import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { storeContext } from '../Context/storeContext'
import random from '../../images/Parrot.png'

const MyPeople = ({ setOpen }) => {
    const navigate = useNavigate()
    const { searchedUsers, getMessages, setCurrentUserId, search } = useContext(storeContext)
    const people = searchedUsers || []

    if (people.length === 0) {
        return (
            <p className='text-sm text-gray-500 px-1 py-4'>
                {search ? "No matching people." : "No other users yet. Create another account to start chatting."}
            </p>
        )
    }

    return (
        <div className='flex mt-2 flex-col gap-3'>
            {people.map((user) => (
                <button
                    key={user._id}
                    type='button'
                    onClick={() => { getMessages(user._id); setCurrentUserId(user._id); setOpen?.(true); navigate('/mychats'); }}
                    className='flex flex-row gap-4 w-full items-center p-3 rounded-xl bg-white hover:bg-[#EAF2FE] text-left'
                >
                    <div className='min-w-[48px] min-h-[48px] max-w-[48px] max-h-[48px] rounded-full overflow-hidden'>
                        <img src={user.avatar?.url || random} alt="" className='w-full h-full object-cover rounded-full' />
                    </div>
                    <p className='text-md text-black font-bold'>{user.firstname} {user.lastname}</p>
                </button>
            ))}
        </div>
    )
}

export default MyPeople
