import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ResumeInfoContext } from "@/context/ResumeInfoContext";
import { LoaderCircle } from "lucide-react"
import { useContext, useEffect, useRef, useState } from "react"
import { useParams } from "react-router-dom";
import GlobalApi from "../../../../../service/GlobalApi";
import { toast } from "sonner";

export default function Education() {
    const [loading, setLoading]= useState(false);
    const {resumeInfo, setResumeInfo} = useContext(ResumeInfoContext);
    const params=useParams();
    const [educationalList, setEducationalList] = useState([
        {
            universityName:'',
            degree:'',
            major:'',
            startDate:'',
            endDate:'',
            description:''
        }
     ])

    const hasLoadedEducation = useRef(false);
    const loadedForId = useRef(null);

    useEffect(() => {
        const id = resumeInfo?.resumeId ?? resumeInfo?.id;
        if (id && loadedForId.current !== id && resumeInfo?.education?.length > 0) {
            setEducationalList(resumeInfo.education);
            loadedForId.current = id;
            hasLoadedEducation.current = true;
        }
    }, [resumeInfo]);

    const handleChange=(event, index)=>{
        const newEntries = educationalList.slice();
        const {name, value} = event.target;
        newEntries[index] [name] = value;
        setEducationalList(newEntries);
    }

    const AddNewEducation=()=>{
        setEducationalList([...educationalList,
            {
                universityName:'',
                degree:'',
                major:'',
                startDate:'',
                endDate:'',
                description:''
            }
        ])
    }  
     

    const RemoveEducation=()=>{
        setEducationalList(educationalList=>educationalList.slice(0, -1))
    }

    const onSave = () => {
        setLoading(true);
        const data = {
            data: {
                education: educationalList.map(({ id, ...rest }) => rest)
            }
        }

        GlobalApi.UpdateResumeDetail(params.resumeId, data).then(resp => {
            console.log(resp);
            setLoading(false);
            toast('Details Updated')
        }, (error) => {
            console.error(error?.response?.data);
            setLoading(false);
            toast('Failed to update details. Please try again.')
        })
    }

    useEffect(()=>{
        setResumeInfo({
            ...resumeInfo,
            education:educationalList
        })
    },[educationalList])

  return (
      <div className='p-5 shadow-lg rounded-lg border-purple-500 border-t-4 mt-10'>
        <h2 className='font-bold text-lg'>Education</h2>
        <p>Add your educational details</p>
        <div>
            {educationalList.map((item, index)=>(
                <div>
                    <div className='grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg'>
                        <div className='col-span-2'>
                            <label>University Name</label>
                            <Input name="universityName" value={item.universityName} onChange={(e)=>handleChange(e, index)}/>
                        </div>
                        <div>
                            <label>Degree</label>
                            <Input name="degree" value={item.degree} onChange={(e)=>handleChange(e, index)}/>
                        </div>
                        <div>
                            <label>Major</label>
                            <Input name="major" value={item.major} onChange={(e)=>handleChange(e, index)}/>
                        </div>
                        <div>
                            <label>Start Date</label>
                            <Input name="startDate" value={item.startDate} type="date" onChange={(e)=>handleChange(e, index)}/>
                        </div>
                        <div>
                            <label>End Date</label>
                            <Input name="endDate" value={item.endDate} type="date" onChange={(e)=>handleChange(e, index)}/>
                        </div>
                        <div className="col-span-2">
                            <label>Description</label>
                            <Textarea name="description" value={item.description} onChange={(e)=>handleChange(e, index)}/>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
                <Button
                variant="outline"
                onClick={AddNewEducation}
                className="bg-gray-50 text-purple-500 hover:bg-purple-600 hover:text-white"
                >
                + Add More Education
                </Button>

                <Button
                variant="outline"
                onClick={RemoveEducation}
                disabled={educationalList.length === 0}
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
  )
}
