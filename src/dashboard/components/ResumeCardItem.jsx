// import { Notebook } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {  Loader2Icon, MoreVertical } from "lucide-react";
import { useState } from "react";
import GlobalApi from "../../../service/GlobalApi";
import { toast } from "sonner";
export default function ResumeCardItem({resume, refreshData}) {
  const themeColor = resume?.themeColor || '#ff6340';
  const navigation=useNavigate();
  const [openAlert, setOpenAlert]=useState(false);
  const [loading, setLoading]= useState(false);
  
  const onMenuClick=()=>{

  }

  const onDelete=()=>{
    setLoading(true);
    GlobalApi.DeleteResumeById(resume.documentId).then(resp=>{
      console.log(resp);
      toast('Resume Deleted!');
      refreshData();
      setLoading(false);
      setOpenAlert(false);
    },(error)=>{
      setLoading(false)
    })
  }

  return (
    <div className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-100">
      <Link to={'/dashboard/resume/'+resume.documentId+"/edit"}>
        <div
          className="p-14 bg-linear-to-b from-pink-100 via-purple-200 to-blue-200 flex items-center justify-center
          h-65 border-t-[8px] hover:scale-[1.02] transition-transform duration-200"
          style={{ borderColor: themeColor }}
        >
          <div className="flex items-center justify-center h-[180px]">
            <img src="/cv.png" width={80} height={80} alt="resume"/>
          </div>
        </div>
      </Link>

      <div
        className="p-3 flex items-center justify-between text-white"
        style={{ background: themeColor }}
      >
        <h2 className="text-sm font-medium truncate">{resume.title}</h2>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-white hover:bg-white/20 hover:text-white"
            >
              <MoreVertical className='h-4 w-4'/>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={()=>navigation('/dashboard/resume/'+resume.documentId+"/edit")}>Edit</DropdownMenuItem>
              <DropdownMenuItem onClick={()=>navigation('/my-resume/'+resume.documentId+"/view")}>View</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {/* <DropdownMenuItem onClick={()=>navigation('/my-resume/'+resume.documentId+"/view")}>Download</DropdownMenuItem> */}
              <DropdownMenuItem className="text-red-500 focus:text-red-500" onClick={()=>setOpenAlert(true)}>Delete</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <AlertDialog open={openAlert}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete your resume.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={()=>setOpenAlert(false)}>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={onDelete} disabled={loading}>
                {loading? <Loader2Icon className="animate-spin"/>:'Delete' }
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  )
}
