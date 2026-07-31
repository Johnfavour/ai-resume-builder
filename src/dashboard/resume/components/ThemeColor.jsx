import { useContext, useState } from "react";
import { ResumeInfoContext } from "@/context/ResumeInfoContext";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { LayoutGrid, Loader2Icon } from "lucide-react";
import GlobalApi from "../../../../service/GlobalApi";
import { useParams } from "react-router-dom";
import { toast } from "sonner";

const colors = [
  "#FF6666", "#FF9933", "#FFFF66", "#66FF66", "#33FFA1",
  "#66FFFF", "#6666FF", "#FF66FF", "#c084fc", "#7c3aed"
];

export default function ThemeColor() {
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
  const { resumeId } = useParams();
  const [loading, setLoading] = useState(false);

  const onColorSelect = (color) => {
    setLoading(true);
    setResumeInfo({ ...resumeInfo, themeColor: color });
    GlobalApi.UpdateResumeDetail(resumeId, { data: { themeColor: color } })
      .then(() => {
        toast("Theme color updated!");
        setLoading(false);
      })
      .catch((err) => {
        console.error(err?.response?.data);
        toast.error("Failed to update theme color. Try again.");
        setLoading(false);
      });
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" 
          size='sm' 
          className='flex gap-2'
        >
          {loading ? <Loader2Icon className="h-4 w-4 animate-spin"/> : <LayoutGrid className="h-4 w-4"/>} Theme
        </Button>
      </PopoverTrigger>
      <PopoverContent className="grid grid-cols-5 gap-2 w-fit">
        {colors.map((color) => (
          <div
            key={color}
            onClick={() => onColorSelect(color)}
            className="w-6 h-6 rounded cursor-pointer hover:scale-110 border relative"
            style={{ backgroundColor: color }}
          >
            {resumeInfo?.themeColor === color && (
              <div className="absolute inset-0 rounded ring-2 ring-offset-1 ring-black"/>
            )}
          </div>
        ))}
      </PopoverContent>
    </Popover>
  );
}