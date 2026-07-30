import Header from "@/components/custom/Header";
import { Button } from "@/components/ui/button";
import { ResumeInfoContext } from "@/context/ResumeInfoContext";
import ResumePreview from "@/dashboard/resume/components/ResumePreview";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import GlobalApi from "../../../../service/GlobalApi";

export default function ViewResume() {
    const [resumeInfo, setResumeInfo] = useState();
    const {resumeId} = useParams();

    const GetResumeInfo=()=>{
        GlobalApi.GetResumeById(resumeId).then(resp=>{
            console.log(resp.data.data);
            setResumeInfo(resp.data.data)
           
        })
    }

     useEffect(()=> {
        GetResumeInfo();
    }, []);

    const HandleDownload=()=>{
        window.print();
    }

  return (
    <ResumeInfoContext.Provider value={{resumeInfo, setResumeInfo}}>
    <div id="no-print" >
      <Header/>
      <div className="my-10 mx-10 md:mx-20 lg:mx-36">
        <h2 className="text-center text-2xl font-medium">Congrats! Your Ultimate AI generated Resume is ready !</h2>
        <p className="text-center text-gray-400">Download and share your resume</p>
        <div className="flex justify-between px-44 my-5">
            <Button onClick={HandleDownload}>Download</Button>
            <Button>Share</Button>
        </div>
        </div>
      </div>
        <div id="print-area" className="my-10 mx-10 md:mx-20 lg:mx-36">
            <ResumePreview/>
        </div>
    </ResumeInfoContext.Provider>
  )
}
