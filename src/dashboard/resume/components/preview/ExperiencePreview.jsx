export default function ExperiencePreview({resumeInfo}) {
  const themeColor = resumeInfo?.themeColor || '#ff6340';

  return (
    <div className='my-6'>
      <h2 className='text-center font-bold text-sm mb-2'
      style={{
        color:themeColor
      }}
      >Professional Experience</h2>
      <hr style={{
        borderColor:themeColor
      }}/>

      {resumeInfo?.experience?.map((experience, index)=>(
        <div key={index} className='my-5'>
          <h2 className='text-sm font-bold'
          style={{color:themeColor}}
          >{experience?.title}</h2>
          <h2 className='text-xs flex justify-between'>{experience?.companyName}, 
            {experience?.city}, 
            {experience?.state} 
            <span>{experience?.startDate} - {experience?.currentlyWorking?'Present':experience.endDate} </span>
          </h2>
          {/* <p className='text-xs my-2'>
            {experience.workSummary}
          </p> */}
          <div className="text-xs rich-text-content" dangerouslySetInnerHTML={{__html:experience?.workSummary}}/>
        </div>
      ))}
    </div>
  )}