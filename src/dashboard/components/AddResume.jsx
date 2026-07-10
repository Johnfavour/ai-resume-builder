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
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
                This action cannot be undone. This will permanently delete your account
                and remove your data from our servers.
            </DialogDescription>
            <div>
                <Button variant='ghost'>Cancel</Button>
                <Button variant='destructive'>Create</Button>
            </div>
            </DialogHeader>
        </DialogContent>
        </Dialog>
    </div>
  )
}