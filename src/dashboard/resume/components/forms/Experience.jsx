import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import RichTextEditor from "../RichTextEditor";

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
                         <div>
                            <label>Company Name</label>
                            <Input name="companyName" onChange={(event)=>handleChange(index, event)}/>
                        </div>
                         <div>
                            <label>City</label>
                            <Input name="city" onChange={(event)=>handleChange(index, event)}/>
                        </div>
                         <div>
                            <label>State</label>
                            <Input name="state" onChange={(event)=>handleChange(index, event)}/>
                        </div>
                         <div>
                            <label>Start Date</label>
                            <Input type="date" name="startDate" onChange={(event)=>handleChange(index, event)}/>
                        </div>
                        <div>
                            <label>End Date</label>
                            <Input type="date" name="endDate" onChange={(event)=>handleChange(index, event)}/>
                        </div>
                        <div className="col-span-2">
                            <RichTextEditor/>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        <div className="flex justify-between">
            <Button variant="outline" className="bg-gray-50 text-purple-500 hover:bg-purple-600">
                + Add More Experience
            </Button>
            <Button className="bg-purple-500 text-white hover:bg-purple-600">
                Save
            </Button>
        </div>
        </div>
    </div>
  )
}
