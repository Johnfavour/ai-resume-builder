export default function ExperiencePreview({ resumeInfo }) {
  const themeColor = resumeInfo?.themeColor || "#ff6340";

  // Check whether the rich-text summary contains actual text.
  const hasText = (value) =>
    typeof value === "string" &&
    value.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").trim() !== "";

  // Ignore empty experience entries.
  const experiences = (resumeInfo?.experience ?? []).filter(
    (experience) =>
      hasText(experience?.title) ||
      hasText(experience?.companyName) ||
      hasText(experience?.city) ||
      hasText(experience?.state) ||
      hasText(experience?.startDate) ||
      hasText(experience?.endDate) ||
      hasText(experience?.workSummary)
  );

  // Hide the entire section if no experience has content.
  if (experiences.length === 0) return null;

  const formatDate = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  return (
    <div className="my-6">
      <h2
        className="mb-2 text-center text-sm font-bold"
        style={{ color: themeColor }}
      >
        Professional Experience
      </h2>

      <hr style={{ borderColor: themeColor }} />

      {experiences.map((experience, index) => {
        const location = [
          experience?.city,
          experience?.state,
        ].filter(hasText);

        const companyDetails = [
          experience?.companyName,
          ...location,
        ].filter(hasText);

        const startDate = formatDate(experience?.startDate);
        const endDate = experience?.currentlyWorking
          ? "Present"
          : formatDate(experience?.endDate);

        const dateRange = [startDate, endDate]
          .filter(Boolean)
          .join(" - ");

        return (
          <div key={index} className="my-5">
            {hasText(experience?.title) && (
              <h2
                className="text-sm font-bold"
                style={{ color: themeColor }}
              >
                {experience.title}
              </h2>
            )}

            {(companyDetails.length > 0 || dateRange) && (
              <div className="flex items-start justify-between gap-3 text-xs">
                <span>{companyDetails.join(", ")}</span>

                {dateRange && (
                  <span className="shrink-0">{dateRange}</span>
                )}
              </div>
            )}

            {hasText(experience?.workSummary) && (
              <div
                className="rich-text-content text-xs"
                dangerouslySetInnerHTML={{
                  __html: experience.workSummary,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

