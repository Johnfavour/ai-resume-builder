import { Input } from "@/components/ui/input";
import { useState } from "react";

const formField={
    title:'',
    companyName:'',
    city:'',
    state:'',
    startDate:'',
    endDate:'',
    workSummary:''
}
export default function Experience() {
    const [experienceList, setExperienceList] = useState([formField]);

    const handleChange=(index, event)=>{

    }

  return (
    <div>
       <div className='p-5 shadow-lg rounded-lg border-purple-500 border-t-4 mt-10'>
        <h2 className='font-bold text-lg'>Professional Experience</h2>
        <p>Add your previous Job experiences</p>
        <div>
            {experienceList.map((item, index)=>(
                <div>
                    <div className='grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg'>
                        <div>
                            <label>Position Title</label>
                            <Input name="title" onChange={(event)=>handleChange(index, event)}/>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        </div>
    </div>
  )
}
