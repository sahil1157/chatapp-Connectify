import React, { useContext } from 'react'
import { CiPhone } from 'react-icons/ci'
import { storeContext } from '../Context/storeContext'
import random from '../../images/Parrot.png'

const CallFriend = () => {
    const { searchedUsers, search } = useContext(storeContext)
    const people = searchedUsers || []

    if (people.length === 0) {
        return (
            <p className='text-sm text-gray-500 px-1 py-4'>
                {search ? "No matching contacts." : "No contacts available to call."}
            </p>
        )
    }

    return (
        <div className='flex mt-2 flex-col gap-3'>
            {people.map((user) => (
                <div key={user._id} className='flex items-center flex-row justify-between w-full p-3 rounded-xl bg-white'>
                    <div className='flex flex-row gap-4 items-center'>
                        <div className='min-w-[48px] min-h-[48px] max-w-[48px] max-h-[48px] rounded-full overflow-hidden'>
                            <img src={user.avatar?.url || random} alt="" className='w-full h-full object-cover rounded-full' />
                        </div>
                        <p className='text-md text-black font-bold'>{user.firstname} {user.lastname}</p>
                    </div>
                    <CiPhone className='text-black' size={25} />
                </div>
            ))}
        </div>
    )
}

export default CallFriend
