import Header from "@/components/custom/Header";
import { Button } from "@/components/ui/button";
import { ResumeInfoContext } from "@/context/ResumeInfoContext";
import ResumePreview from "@/dashboard/resume/components/ResumePreview";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import GlobalApi from "../../../../service/GlobalApi";
import { Download, Share2, Link2, Mail } from "lucide-react";
import {
  FacebookShareButton,
  WhatsappShareButton,
  LinkedinShareButton,
  XShareButton,
} from "react-share";
import { FaFacebook, FaWhatsapp, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { toast } from "sonner";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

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

    const shareUrl = window.location.href;
    const shareTitle = "Check out my resume!";

    const handleCopyLink = () => {
        navigator.clipboard.writeText(shareUrl);
        toast("Link copied to clipboard");
    };

  return (
    <ResumeInfoContext.Provider value={{resumeInfo, setResumeInfo}}>
    <div id="no-print" >
      <Header/>
      <div className="my-10 mx-10 md:mx-20 lg:mx-36">
        <h2 className="text-center text-2xl font-medium">Congrats! Your Ultimate AI generated Resume is ready !</h2>
        <p className="text-center text-gray-400">Download and share your resume</p>
        <div className="flex justify-between px-44 my-5">
            <Button onClick={HandleDownload}>
                <Download className="h-4 w-4"/>Download
            </Button>
            <Popover>
                <PopoverTrigger asChild>
                    <Button className="flex gap-2">
                        <Share2 className="h-4 w-4"/> Share
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-fit p-3">
                    <div className="flex gap-3 items-center">
                        <FacebookShareButton url={shareUrl} quote={shareTitle}>
                            <FaFacebook className="w-7 h-7 text-[#1877F2] hover:scale-110 transition-transform" />
                        </FacebookShareButton>

                        <WhatsappShareButton url={shareUrl} title={shareTitle}>
                            <FaWhatsapp className="w-7 h-7 text-[#25D366] hover:scale-110 transition-transform" />
                        </WhatsappShareButton>

                        <LinkedinShareButton url={shareUrl} title={shareTitle}>
                            <FaLinkedin className="w-7 h-7 text-[#0A66C2] hover:scale-110 transition-transform" />
                        </LinkedinShareButton>

                        <XShareButton url={shareUrl} title={shareTitle}>
                            <FaXTwitter className="w-7 h-7 text-black hover:scale-110 transition-transform" />
                        </XShareButton>

                        <button onClick={handleCopyLink} title="Copy link">
                            <Link2 className="w-7 h-7 text-gray-500 hover:scale-110 transition-transform" />
                        </button>

                        <a href={`mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(shareUrl)}`} title="Share via email">
                            <Mail className="w-7 h-7 text-gray-500 hover:scale-110 transition-transform" />
                        </a>
                    </div>
                </PopoverContent>
            </Popover>
        </div>
        </div>
      </div>
        <div id="print-area" className="my-10 mx-10 md:mx-20 lg:mx-36">
            <ResumePreview/>
        </div>
    </ResumeInfoContext.Provider>
  )
}
