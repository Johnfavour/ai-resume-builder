import { ResumeInfoContext } from "@/context/ResumeInfoContext"
import { useContext } from "react"
import PersonalDetailPreview from "./preview/PersonalDetailPreview"
import SummaryPreview from "./preview/SummaryPreview"
import ExperiencePreview from "./preview/ExperiencePreview"
import EducationalPreview from "./preview/EducationalPreview"
import SkillsPreview from "./preview/SkillsPreview"


export default function ResumePreview() {
    
    const{resumeInfo, setResumeInfo} = useContext(ResumeInfoContext)
    const themeColor = resumeInfo?.themeColor || '#ff6340';

  return (
    <div className='shadow-lg h-full p-7 border-t-'
    style={{
        borderColor:themeColor
    }}
    >
      {/* Personal Detail */}
        <PersonalDetailPreview resumeInfo={resumeInfo}/>
      {/* Summary */}
        <SummaryPreview resumeInfo={resumeInfo}/>
      {/* Professional exp */}
        <ExperiencePreview resumeInfo={resumeInfo}/>
      {/* Education */}
        <EducationalPreview resumeInfo={resumeInfo}/>
      {/* Skills */}
      <SkillsPreview resumeInfo={resumeInfo}/>
    </div>
  )
}
