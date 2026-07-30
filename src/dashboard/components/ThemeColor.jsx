import { useContext, useState } from "react";
import { ResumeInfoContext } from "@/context/ResumeInfoContext";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { LayoutGrid } from "lucide-react";
import GlobalApi from "../../../../service/GlobalApi";
import { useParams } from "react-router-dom";

const colors = [
  "#FF6666", "#FF9933", "#FFFF66", "#66FF66",
  "#66FFFF", "#6666FF", "#FF66FF", "#c084fc", "#7c3aed"
];

export default function ThemeColor() {
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
  const { resumeId } = useParams();

  const onColorSelect = (color) => {
    setResumeInfo({ ...resumeInfo, themeColor: color });
    GlobalApi.UpdateResumeDetail(resumeId, { data: { themeColor: color } })
      .then(() => console.log("theme color saved"))
      .catch((err) => console.error(err?.response?.data));
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          <LayoutGrid className="h-4 w-4 mr-1" /> Theme
        </Button>
      </PopoverTrigger>
      <PopoverContent className="grid grid-cols-5 gap-2 w-fit">
        {colors.map((color) => (
          <div
            key={color}
            onClick={() => onColorSelect(color)}
            className="w-6 h-6 rounded cursor-pointer hover:scale-110 border"
            style={{ backgroundColor: color }}
          />
        ))}
      </PopoverContent>
    </Popover>
  );
}