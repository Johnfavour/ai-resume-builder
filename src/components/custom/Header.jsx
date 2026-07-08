import {Button} from '@/components/ui/button'

export default function Header() {
  return (
    <div className='px-5 p-3 flex justify-between shadow-md'>
      <img src='logo.svg' width={40} height={40}/>

      <Button>Get Started</Button>
    </div>
  )
}
