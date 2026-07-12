import {useParams} from 'react-router-dom'
import {useEffect} from 'react'

export default function EditResume() {
    const params=useParams();

    useEffect(()=> {
        console.log(params.resumeId)
    }, [])


  return (
    <div>
        edit
    </div>
  )}