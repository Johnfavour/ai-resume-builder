import { Notebook } from "lucide-react";
import { Link } from "react-router-dom";

export default function ResumeCardItem({resume}) {
  return (
    <Link to={'/dashboard/resume/'+resume.documentId+"/edit"}>
      <div className="p-14 bg-secondary flex items-center justify-center shadow-primary
      h-65 border border-primary rounded-lg hover:scale-105 transition-all hover:shadow-md">
        <Notebook/>
      </div>
      <h2 className="text-center my-1">{resume.title}</h2>
    </Link>
  )
}
