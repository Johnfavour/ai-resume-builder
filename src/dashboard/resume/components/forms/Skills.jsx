import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useContext, useRef} from "react";
import { LoaderCircle } from "lucide-react";
import { Rating } from '@smastrom/react-rating'
import '@smastrom/react-rating/style.css'
import { ResumeInfoContext } from "@/context/ResumeInfoContext";
import { useParams } from "react-router-dom";
import GlobalApi from "../../../../../service/GlobalApi";
import { toast } from "sonner";
export default function Skills() {
  const [loading, setLoading]= useState(false);
  const {resumeId}= useParams()
  const {resumeInfo, setResumeInfo} = useContext(ResumeInfoContext)

  const [skillsList, setSkillsList] = useState([{
    name:'',
    rating:0
  }]);

  const hasLoadedSkills = useRef(false);
  const loadedForId = useRef(null);

  useEffect(() => {
      const id = resumeInfo?.resumeId ?? resumeInfo?.id;
      if (id && loadedForId.current !== id && resumeInfo?.skills?.length > 0) {
          setSkillsList(resumeInfo.skills);
          loadedForId.current = id;
          hasLoadedSkills.current = true;
      }
  }, [resumeInfo]);

  const handleChange=(index, name, value)=>{
    const newEntries = skillsList.slice();
    newEntries[index] [name] = value;
    setSkillsList(newEntries);
  }

  const AddNewSkills=()=>{
    setSkillsList([...skillsList,{
      name:'',
      rating:0
    }])
  }

  const RemoveSkills=()=>{
    setSkillsList(skillsList=>skillsList.slice(0,-1))
  }

  const onSave=()=>{
    setLoading(true);
    const data={
      data:{
        skills: skillsList.map(({ id, ...rest }) => rest)
      }
    }
    GlobalApi.UpdateResumeDetail(resumeId, data)
    .then(resp=>{
      console.log(resp);
      setLoading(false);
      toast('Details Updated')
    },(error)=>{
      console.error(error?.response?.data);
      setLoading(false);
      toast('Server Error, Try again')
    })
  }

  useEffect(()=>{
    setResumeInfo({
            ...resumeInfo,
            skills: skillsList
        })
    },[skillsList])

  return (
    <div className='p-5 shadow-lg rounded-lg border-purple-500 border-t-4 mt-10'>
      <h2 className='font-bold text-lg'>Skills</h2>
      <p>Add your professional key skills</p>
      <div>
        {skillsList.map((item, index)=>(
          <div className='flex justify-between border rounded-lg p-3 mb-2'>
            <div>
              <label className='text-xs'>Name</label>
              <Input value={item.name} onChange={(e)=>handleChange(index,'name', e.target.value)}/>
            </div>
            <Rating style={{maxWidth:120}} value={item.rating} onChange={(v)=>handleChange(index,'rating',v)} />
          </div>
        ))}
      </div>
      <div className="flex justify-between">
        <div className="flex gap-2">
          <Button variant="outline" onClick={AddNewSkills} className="bg-gray-50 text-purple-500 hover:bg-purple-600">
            + Add More Skills
          </Button>
          <Button variant="outline" onClick={RemoveSkills} className="bg-gray-50 text-purple-500 hover:bg-purple-600">
            - Remove
          </Button>
        </div>
                  
        <Button disabled={loading} onClick={()=>onSave()} className="bg-purple-500 text-white hover:bg-purple-600">
          {loading?<LoaderCircle className='animate-spin'/>: 'Save'}
        </Button>
      </div>
    </div>
  )
}
