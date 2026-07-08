import {Button} from '@/components/ui/button'
import { Link } from 'react-router-dom'
import { UserButton, useUser} from '@clerk/clerk-react'
export default function Header() {
    const {user, isSignedIn} = useUser();


  return (
    <div className='px-5 p-3 flex justify-between shadow-md'>
      <img src='logo.svg' width={40} height={40}/>
      
      {isSignedIn ?
        <div className='flex gap-2 items-center'>
            <Link to ={'/dashboard'}>
                <Button variant='outline'>Dashboard</Button>
            </Link>
            <UserButton/>
        </div> :
        <Link to={'/auth/sign-in'}>
        <Button>Get Started</Button>
        </Link>
      }
    </div>
  )
}
