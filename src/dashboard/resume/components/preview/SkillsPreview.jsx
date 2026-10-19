export default function SkillsPreview({ resumeInfo }) {
  const themeColor = resumeInfo?.themeColor || "#ff6340";

  // Only display skills that have a name
  const skills = (resumeInfo?.skills || []).filter(
    (skill) => skill?.name?.trim()
  );

  // Render nothing if there are no skills
  if (skills.length === 0) {
    return null;
  }

  return (
    <div className="my-6">
      <h2
        className="mb-2 text-center text-sm font-bold"
        style={{ color: themeColor }}
      >
        Skills
      </h2>

      <hr style={{ borderColor: themeColor }} />

      <div className="my-4 grid grid-cols-2 gap-3">
        {skills.map((skill, index) => {
          const rating = Number(skill?.rating) || 0;
          const widthPercent = Math.min(
            Math.max(rating * 20, 0),
            100
          );

          return (
            <div
              key={skill.id ?? index}
              className="flex items-center justify-between"
            >
              <h2 className="text-xs">{skill.name}</h2>

              <div className="h-2 w-[120px] bg-gray-200">
                <div
                  className="h-2"
                  style={{
                    backgroundColor: themeColor,
                    width: `${widthPercent}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
