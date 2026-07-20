import { useState } from 'react';
import {BtnBold, BtnBulletList, BtnClearFormatting, BtnItalic, BtnLink, BtnNumberedList, BtnStrikeThrough, BtnStyles, BtnUnderline, Editor, EditorProvider, HtmlButton, Separator, Toolbar} from 'react-simple-wysiwyg'
export default function RichTextEditor() {
    const [value, setValue] = useState();

  return (
    <div>
      <EditorProvider>
        <Editor value={value} onChange={(e) => setValue(e.target.value)}>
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
