import { Notebook } from "lucide-react";

export default function ResumeCardItem({resume}) {
  return (
    <div>
      <div className="p-14 bg-secondary">
        <Notebook/>
      </div>
      <h2>{resume.title}</h2>
    </div>
  )
}
