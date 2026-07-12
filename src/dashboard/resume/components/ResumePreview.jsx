import { ResumeInfoContext } from "@/context/ResumeInfoContext"
import { useContext } from "react"
import PersonalDetailPreview from "./preview/PersonalDetailPreview"

export default function ResumePreview() {

    const{resumeInfo, setResumeInfo} = useContext(ResumeInfoContext)

  return (
    <div>
      {/* Personal Detail */}
        <PersonalDetailPreview resumeInfo={resumeInfo}/>
      {/* Summary */}

      {/* Professional exp */}

      {/* Education */}

      {/* Skills */}
    </div>
  )
}
