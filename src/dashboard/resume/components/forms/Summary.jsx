import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ResumeInfoContext } from "@/context/ResumeInfoContext";
import { Brain, LoaderCircle } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import GlobalApi from './../../../../../service/GlobalApi'
import {generateAIContent} from './../../../../../service/AIModel'
import {useParams} from 'react-router-dom'
import { toast } from "sonner";

const prompt="Job Title: {jobTitle}, Depends on job title give me a summaryfor my resume within 3-4 lines in JSON format with field experience level and Summary with Experience level for Fresher, Mid-Level and Experienced"
export default function Summary({enabledNext}) {
    const {resumeInfo, setResumeInfo} = useContext(ResumeInfoContext);
    const [summary, setSummary]= useState();
    const [loading, setLoading]= useState(false);
    const params =useParams();
    const [aiGeneratedSummaryList, setAiGeneratedSummaryList]= useState();

    useEffect(()=>{
        summary&&setResumeInfo({
            ...resumeInfo,
            summary:summary
        })
    },[summary])

    // const GenerateSummaryFromAI= async () =>{
    //     setLoading(true);
    //     const PROMPT= prompt.replace('{jobTitle}', resumeInfo?.jobTitle);
    //     console.log(PROMPT);

    //     const result = await generateAIContent(PROMPT); 
    //     console.log(JSON.parse(result));
    //     // setSummary(result);
    //     setAiGeneratedSummaryList(JSON.parse(result));

    //     setLoading(false);
    // }

 const GenerateSummaryFromAI = async () => {
  setLoading(true);
  try {
    const PROMPT = prompt.replace('{jobTitle}', resumeInfo?.jobTitle);
    const result = await generateAIContent(PROMPT);

    const cleaned = result
      .trim()
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```\s*$/i, '')
      .trim();

    const parsed = JSON.parse(cleaned);

    // ✅ Handle both array and object responses
    const list = Array.isArray(parsed)
      ? parsed                          // already an array ✅
      : parsed.summaries                // { summaries: [...] } shape
      ?? parsed.data                    // { data: [...] } shape
      ?? parsed.results                 // { results: [...] } shape
      ?? Object.values(parsed);         // any other object → grab its values

    console.log(list);
    setAiGeneratedSummaryList(list);

  } catch (e) {
    console.error(e);
    toast.error('Failed to generate summary. Try again.');
  } finally {
    setLoading(false);
  }
};

    const onSave=(e)=>{
        e.preventDefault();
            setLoading(true)
            const data={
                data:{
                    summary:summary
                }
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
            <Button 
                variant='outline' 
                onClick={()=>GenerateSummaryFromAI()}
                type="button" 
                size='sm' 
                className='border-purple-500 bg-gray-50 text-purple-500 flex gap-2'>
             <Brain className='h-4 w-4'/> Generate from AI
            </Button>
          </div>
          <Textarea className='mt-5' required
          onChange={(e)=>setSummary(e.target.value)}
          />
          <div className='mt-3 flex justify-end'>
            <Button type="submit" 
                disabled={loading}
                className='bg-purple-500'>
                {loading?<LoaderCircle className='animate-spin'/>:'Save'}
            </Button>
          </div>
        </form>
        </div>

        {aiGeneratedSummaryList&&
            <div >
                <h2 className='font-bold text-lg'>Suggestions</h2>
                {aiGeneratedSummaryList?.map((item, index)=>(
                    <div key={index} className='p-5 shadow-lg rounded-lg border-purple-500 border-t-4 mt-10'>
                        <h2 className='font-bold my-1'>Experience Level: {item?.experienceLevel}</h2>
                        <p>{item?.summary}</p>
                    </div>
                ))}
            </div>
        }

    </div>
  )
}
