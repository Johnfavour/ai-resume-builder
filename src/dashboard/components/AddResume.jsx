import { PlusSquare } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";


export default function AddResume() {

    const [openDialog, setOpenDialog] = useState(false);

  return (
    <div>
        <div className="p-14 py-24 border item-center flex cursor-pointer border-dashed
        justify-center bg-secondary rounded-lg h-65 hover:scale-105 transition-all hover:shadow-md
        " 
        onClick={() => setOpenDialog(true)}>
            <PlusSquare/>
        </div>

        <Dialog open={openDialog}>
        <DialogContent>
            <DialogHeader>
            <DialogTitle>Create New Resume</DialogTitle>
            <DialogDescription>
                <p>Add a title for your new resume</p>
                <Input className='mt-2'/>
            </DialogDescription>
            <div className='flex justify-end gap-5'>
                <Button variant='ghost'>Cancel</Button>
                <Button>Create</Button>
            </div>
            </DialogHeader>
        </DialogContent>
        </Dialog>
    </div>
  )
}