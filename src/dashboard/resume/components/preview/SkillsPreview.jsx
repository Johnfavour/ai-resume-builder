
export default function SkillsPreview({resumeInfo}) {
  const themeColor = resumeInfo?.themeColor || '#ff6340';

  return (
    <div className='my-6'>
      <h2 className='text-center font-bold text-sm mb-2'
      style={{
        color:themeColor
      }}
      >Skills</h2>
      <hr style={{
        borderColor:themeColor
      }}/>
      
      <div className='grid grid-cols-2 gap-3 my-4'>
        {resumeInfo?.skills?.map((skill,index) =>{
            const rating = Number(skill?.rating) || 0;
            const widthPercent = Math.min(Math.max(rating * 20, 0), 100);
            return (
                <div key={index} className='flex items-center justify-between'>
                    <h2 className='text-xs'>
                        {skill.name}
                    </h2>
                    <div className='h-2 bg-gray-200 w-[120px]'>
                        <div className='h-2'
                            style={{
                                backgroundColor: themeColor,
                                width: widthPercent + '%'
                            }}
                        >  
                        </div>
                    </div>
                </div>
            )
        })}
      </div>
    </div>
  )
}
