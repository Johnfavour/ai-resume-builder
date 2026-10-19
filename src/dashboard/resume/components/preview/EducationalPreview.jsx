export default function EducationalPreview({ resumeInfo }) {
  const themeColor = resumeInfo?.themeColor || "#ff6340";

  // Keep only education entries that contain actual content.
  const educationList = (resumeInfo?.education || []).filter(
    (education) =>
      education?.universityName?.trim() ||
      education?.degree?.trim() ||
      education?.major?.trim() ||
      education?.startDate?.trim() ||
      education?.endDate?.trim() ||
      education?.description?.trim()
  );

  // Display nothing when there is no education content.
  if (educationList.length === 0) {
    return null;
  }

  return (
    <div className="my-6">
      <h2
        className="mb-2 text-center text-sm font-bold"
        style={{ color: themeColor }}
      >
        Education
      </h2>

      <hr style={{ borderColor: themeColor }} />

      {educationList.map((education, index) => (
        <div key={index} className="my-5">
          {education.universityName?.trim() && (
            <h2
              className="text-sm font-bold"
              style={{ color: themeColor }}
            >
              {education.universityName}
            </h2>
          )}

          {(education.degree?.trim() || education.major?.trim()) && (
            <h2 className="flex justify-between gap-2 text-xs">
              <span>
                {education.degree?.trim()}
                {education.degree?.trim() && education.major?.trim()
                  ? ` in ${education.major.trim()}`
                  : education.major?.trim()}
              </span>

              {(education.startDate?.trim() ||
                education.endDate?.trim()) && (
                <span className="shrink-0">
                  {education.startDate}
                  {education.startDate?.trim() &&
                  education.endDate?.trim()
                    ? " - "
                    : ""}
                  {education.endDate}
                </span>
              )}
            </h2>
          )}

          {education.description?.trim() && (
            <p className="my-2 whitespace-pre-wrap text-xs">
              {education.description}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
