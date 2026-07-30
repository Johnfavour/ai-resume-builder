// import { Notebook } from "lucide-react";
import { Link } from "react-router-dom";

export default function ResumeCardItem({resume}) {
  const themeColor = '#ff6340';
  return (
    <Link to={'/dashboard/resume/'+resume.documentId+"/edit"}>
      <div className="p-14 bg-linear-to-b from-pink-100 via-purple-200 to-blue-200 bg-secondary flex items-center justify-center shadow-primary
      h-65 border border-purple-500 rounded-lg border-t-[8px] hover:scale-105 transition-all hover:shadow-md"
      style={{borderColor:themeColor}}
      >
        {/* <Notebook/> */}
        <img src="/cv.png" width={80} height={80}/>
      </div>
      <h2 className="text-center my-1 group-hover:scale-105">{resume.title}</h2>
    </Link>
  )
}
