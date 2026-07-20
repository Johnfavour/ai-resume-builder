import { Button } from '@/components/ui/button';
import { ResumeInfoContext } from '@/context/ResumeInfoContext';
import { Brain, LoaderCircle } from 'lucide-react';
import { useContext, useState } from 'react';
import {BtnBold, BtnBulletList, BtnItalic, BtnLink, BtnNumberedList, BtnStrikeThrough, BtnUnderline, Editor, EditorProvider, Separator, Toolbar} from 'react-simple-wysiwyg'
import { toast } from 'sonner';
import { generateAIContent } from '../../../../service/AIModel';

 const PROMPT= "position title: {positionTitle}, Depends on position title give me 5-7 bullet points for my experience in resume, give me the result in HTML format"

export default function RichTextEditor({onRichTextEditorChange, index}) {
    const [value, setValue] = useState();
    const {resumeInfo, setResumeInfo} = useContext(ResumeInfoContext)
    const [loading, setLoading]= useState(false);


    const GenerateSummaryFromAI= async()=>{
        if(!resumeInfo.experience[index].title){
            toast('Please add position Title');
            return;
        }
        setLoading(true); 
        try {
            const prompt = PROMPT.replace('{positionTitle}', resumeInfo.experience[index].title);
            const result = await generateAIContent(prompt);
            console.log(result);
            setValue(result.replace('[', '').replace(']', ''));
        } catch (e) {
            console.error(e);
            toast.error('Failed to generate. Try again.');
        } finally {
            setLoading(false); 
        }
        };

  return (
    <div>
        <div className="flex justify-between my-2">
            <label className="text-xs">Summary</label>
            <Button variant="outline" size="sm" 
            onClick={GenerateSummaryFromAI}
            className="flex gap-2 border-purple-500 text-purple-500">
                {loading?
                    <LoaderCircle className='animate-spin'/>:
                <>
                    <Brain className="h-4 w-4"/>Generate from AI
                </>
                }
            </Button>
        </div>
      <EditorProvider>
        <Editor value={value} onChange={(e) => {
            setValue(e.target.value);
            onRichTextEditorChange(e)
        }}>
            <Toolbar>
            <BtnBold/>
            <BtnItalic/>
            <BtnUnderline/>
            <BtnStrikeThrough/>
            <Separator/>
            <BtnNumberedList/>
            <BtnBulletList/>
            <Separator/>
            <BtnLink/>
            </Toolbar>
        </Editor>
      </EditorProvider>
    </div>
  )
}
