import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useContext, useRef, useEffect, useState } from "react";
import RichTextEditor from "../RichTextEditor";
import { ResumeInfoContext } from "@/context/ResumeInfoContext";
import { LoaderCircle } from "lucide-react";
import GlobalApi from "../../../../../service/GlobalApi";
import { toast } from "sonner";
import { useParams } from "react-router-dom";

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
    const [experienceList, setExperienceList] = useState([{...formField}]);

    const {resumeInfo, setResumeInfo} = useContext(ResumeInfoContext)
    const [loading, setLoading]= useState(false);
    const params=useParams();

    const hasLoadedExperience = useRef(false);
    const loadedForId = useRef(null);

    useEffect(() => {
        const id = resumeInfo?.resumeId ?? resumeInfo?.id;
        if (id && loadedForId.current !== id && resumeInfo?.experience?.length > 0) {
            setExperienceList(resumeInfo.experience);
            loadedForId.current = id;
            hasLoadedExperience.current = true;
        }
    }, [resumeInfo]);

    // useEffect(()=>{
    //     resumeInfo&&setExperienceList(resumeInfo?.experience)
    // },[resumeInfo])
    

    const handleChange=(index, event)=>{
        const {name, value} = event.target;
        const newEntries = experienceList.map((item, i)=> 
            i === index ? {...item, [name]: value}: item
    );
        // newEntries[index] [name] = value;
        setExperienceList(newEntries);
    }

    const AddNewExperience=()=>{
        setExperienceList([...experienceList, {...formField}])
    }

    const RemoveExperience=()=>{
        setExperienceList(experienceList=>experienceList.slice(0, -1))
    }

    const handleRichTextEditor=(e, name, index)=>{
        const newEntries = experienceList.map((item, i)=> 
            i === index ? {...item, [name]: e.target.value}: item
    ); 
        setExperienceList(newEntries);
    }

    useEffect(()=>{
        setResumeInfo({
            ...resumeInfo,
            experience: experienceList
        })
    },[experienceList])

    // const onSave=()=>{
    //     // e.preventDefault();
    //     setLoading(true)
    //         const data={
    //             data:{
    //                 experience:experienceList
    //             }
    //         }
    //         GlobalApi.UpdateResumeDetail(params?.resumeId, data).then(resp => {
    //             console.log(resp);
    //             // enabledNext(true);
    //             setLoading(false);
    //             toast('Details Updated')
    //         },(error)=>{
    //             console.error(error?.response?.data);
    //             setLoading(false);
    //         })
    //  }

    const onSave = () => {
    setLoading(true);
    const data = {
        data: {
            experience: experienceList.map(({ id, ...rest }) => rest)
        }
    };
    GlobalApi.UpdateResumeDetail(params?.resumeId, data).then(
        (resp) => {
            setLoading(false);
            toast('Details Updated');
        },
        (error) => {
            console.error(error?.response?.data);
            setLoading(false);
        }
    );
};

  return (
    <div>
       <div className='p-5 shadow-lg rounded-lg border-purple-500 border-t-4 mt-10'>
        <h2 className='font-bold text-lg'>Professional Experience</h2>
        <p>Add your previous Job experiences</p>
        <div>
            {experienceList.map((item, index)=>(
                <div key={index}>
                    <div className='grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg'>
                        <div>
                            <label>Position Title</label>
                            <Input name="title" defaultValue={item.title} onChange={(event)=>handleChange(index, event)}/>
                        </div>
                         <div>
                            <label>Company Name</label>
                            <Input name="companyName" value={item.companyName} onChange={(event)=>handleChange(index, event)}/>
                        </div>
                         <div>
                            <label>City</label>
                            <Input name="city" value={item.city} onChange={(event)=>handleChange(index, event)}/>
                        </div>
                         <div>
                            <label>State</label>
                            <Input name="state" value={item.state} onChange={(event)=>handleChange(index, event)}/>
                        </div>
                         <div>
                            <label>Start Date</label>
                            <Input type="date" name="startDate" value={item.startDate} onChange={(event)=>handleChange(index, event)}/>
                        </div>
                        <div>
                            <label>End Date</label>
                            <Input type="date" name="endDate" value={item.endDate} onChange={(event)=>handleChange(index, event)}/>
                        </div>
                        <div className="col-span-2 text-sm">
                            <RichTextEditor
                            index={index}
                            defaultValue={item.workSummary}
                            onRichTextEditorChange={(event)=>handleRichTextEditor(event, 'workSummary', index)}
                            />
                        </div>
                    </div>
                </div>
            ))}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
                <Button
                variant="outline"
                onClick={AddNewExperience}
                className="bg-gray-50 text-purple-500 hover:bg-purple-600 hover:text-white"
                >
                + Add More Experience
                </Button>

                <Button
                variant="outline"
                onClick={RemoveExperience}
                disabled={experienceList.length === 0}
                className="bg-gray-50 text-purple-500 hover:bg-purple-600 hover:text-white"
                >
                - Remove
                </Button>
            </div>

                <Button
                    disabled={loading}
                    onClick={onSave}
                    className="w-full bg-purple-500 text-white hover:bg-purple-600 sm:w-auto sm:shrink-0"
                >
                    {loading ? (
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                    ) : (
                    "Save"
                    )}
                </Button>
            </div>
        </div>
    </div>
  )
}
