import {ResumeInfoContext} from '@/context/ResumeInfoContext'
import {useContext} from 'react'
import {Input} from '@/components/ui/input'

export default function PersonalDetail() {

    const {resumeInfo, setResumeInfo} = useContext(ResumeInfoContext)

  return (
    <div className='p-5 shadow-lg rounded-lg border-purple-500 border-t-4 mt-10'>
      <h2 className='font-bold text-lg'>Personal Detail</h2>
      <p>Get Started with the basic information</p>

      <form>
        <div className='grid grid-cols-2 mt-5 gap-3'>
            <div>
                <label>First Name</label>
                <Input/>
            </div>
        </div>
      </form>
    </div>
  )
}
