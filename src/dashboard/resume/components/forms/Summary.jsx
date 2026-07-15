import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ResumeInfoContext } from "@/context/ResumeInfoContext";
import { FormIcon } from "lucide-react";
import { useContext, useEffect, useState } from "react";

export default function Summary() {
    const {resumeInfo, setResumeInfo} = useContext(ResumeInfoContext);
    const [summary, setSummary]= useState();

    useEffect(()=>{
        summary&&setResumeInfo({
            ...resumeInfo,
            summary:summary
        })
    },[summary])

    const onSave=(e)=>{
        e.preventDefault();
                setLoading(true)
                const data={
                    data:formData
                }
                GlobalApi.UpdateResumeDetail(params?.resumeId, data).then(resp => {
                    console.log(resp);
                    enabledNext(true);
                    setLoading(false);
                    toast('Details Updated')
                },(error)=>{
                    setLoading(false);
                })
            }

  return (
    <div>
        <div className='p-5 shadow-lg rounded-lg border-purple-500 border-t-4 mt-10'>
        <h2 className='font-bold text-lg'>Summary</h2>
        <p>Add Summary for your job title</p>

        <form className='mt-7' onSubmit={onSave}>
          <div className='flex justify-between items-end'>
            <label className='text-sm'> Add Summary</label>
            <Button variant='outline' size='sm' className='border-purple-500 bg-gray-50 text-purple-500'>Generate from AI</Button>
          </div>
          <Textarea className='mt-5' required
          onChange={(e)=>setSummary(e.target.value)}
          />
          <div className='mt-3 flex justify-end'>
            <Button>Save</Button>
          </div>
        </form>

        </div>
    </div>
  )
}
