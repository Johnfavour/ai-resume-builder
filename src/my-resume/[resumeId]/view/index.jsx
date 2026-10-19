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
      <div className="my-10 mx-5 md:mx-20 lg:mx-36">
        <h2 className="text-center text-2xl font-medium">Congrats! Your Ultimate AI generated Resume is ready !</h2>
        <p className="text-center text-gray-400">Download and share your resume</p>
        <div className="my-5 flex flex-col items-stretch justify-center gap-3 px-0 sm:flex-row sm:items-center sm:justify-center sm:gap-5 md:px-10 lg:px-44">
            <Button
                onClick={HandleDownload}
                className="w-full gap-2 sm:w-auto"
            >
                <Download className="h-4 w-4" />
                Download
            </Button>

            <Popover>
                <PopoverTrigger asChild>
                <Button className="w-full gap-2 sm:w-auto">
                    <Share2 className="h-4 w-4" />
                    Share
                </Button>
                </PopoverTrigger>

                <PopoverContent
                align="center"
                className="w-fit max-w-[calc(100vw-2rem)] p-3"
                >
                <div className="flex flex-wrap items-center justify-center gap-3">
                    <FacebookShareButton url={shareUrl} quote={shareTitle}>
                    <FaFacebook className="h-7 w-7 text-[#1877F2] transition-transform hover:scale-110" />
                    </FacebookShareButton>

                    <WhatsappShareButton url={shareUrl} title={shareTitle}>
                    <FaWhatsapp className="h-7 w-7 text-[#25D366] transition-transform hover:scale-110" />
                    </WhatsappShareButton>

                    <LinkedinShareButton url={shareUrl} title={shareTitle}>
                    <FaLinkedin className="h-7 w-7 text-[#0A66C2] transition-transform hover:scale-110" />
                    </LinkedinShareButton>

                    <XShareButton url={shareUrl} title={shareTitle}>
                    <FaXTwitter className="h-7 w-7 text-black transition-transform hover:scale-110" />
                    </XShareButton>

                    <button onClick={handleCopyLink} title="Copy link">
                    <Link2 className="h-7 w-7 text-gray-500 transition-transform hover:scale-110" />
                    </button>

                    <a
                    href={`mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(shareUrl)}`}
                    title="Share via email"
                    >
                    <Mail className="h-7 w-7 text-gray-500 transition-transform hover:scale-110" />
                    </a>
                </div>
                </PopoverContent>
            </Popover>
        </div>
        </div>
      </div>
        <div id="print-area" className="my-10 mx-5 md:mx-20 lg:mx-36">
            <ResumePreview/>
        </div>
    </ResumeInfoContext.Provider>
  )
}
