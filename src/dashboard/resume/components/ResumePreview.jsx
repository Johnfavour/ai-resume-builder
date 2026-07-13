import { ResumeInfoContext } from "@/context/ResumeInfoContext"
import { useContext } from "react"
import PersonalDetailPreview from "./preview/PersonalDetailPreview"
import SummaryPreview from "./preview/SummaryPreview"
import ExperiencePreview from "./preview/ExperiencePreview"


export default function ResumePreview() {

    const{resumeInfo, setResumeInfo} = useContext(ResumeInfoContext)

  return (
    <div className='shadow-lg h-full p-14 border-t-[20px]'
    style={{
        borderColor:resumeInfo?.themeColor
    }}
    >
      {/* Personal Detail */}
        <PersonalDetailPreview resumeInfo={resumeInfo}/>
      {/* Summary */}
        <SummaryPreview resumeInfo={resumeInfo}/>
      {/* Professional exp */}
        <ExperiencePreview resumeInfo={resumeInfo}/>
      {/* Education */}

      {/* Skills */}
    </div>
  )
}
