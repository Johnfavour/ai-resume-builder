import { ResumeInfoContext } from "@/context/ResumeInfoContext";
import { useContext } from "react";

import PersonalDetailPreview from "./preview/PersonalDetailPreview";
import SummaryPreview from "./preview/SummaryPreview";
import ExperiencePreview from "./preview/ExperiencePreview";
import EducationalPreview from "./preview/EducationalPreview";
import SkillsPreview from "./preview/SkillsPreview";

export default function ResumePreview() {
  const { resumeInfo } = useContext(ResumeInfoContext);

  const themeColor = resumeInfo?.themeColor || "#ff6340";

  const hasPersonalDetails =
    resumeInfo?.firstName?.trim() ||
    resumeInfo?.lastName?.trim() ||
    resumeInfo?.jobTitle?.trim() ||
    resumeInfo?.address?.trim() ||
    resumeInfo?.phone?.trim() ||
    resumeInfo?.email?.trim();

  const hasSummary = resumeInfo?.summary?.trim();

  const hasExperience =
    resumeInfo?.experience?.length > 0;

  const hasEducation =
    resumeInfo?.education?.length > 0;

  const hasSkills =
    resumeInfo?.skills?.length > 0;

  const hasContent =
    hasPersonalDetails ||
    hasSummary ||
    hasExperience ||
    hasEducation ||
    hasSkills;

  return (
    <div
      className="h-full border-t-4 p-7 shadow-lg"
      style={{ borderColor: themeColor }}
    >
      {hasContent && (
        <>
          {hasPersonalDetails && (
            <PersonalDetailPreview resumeInfo={resumeInfo} />
          )}

          {hasSummary && (
            <SummaryPreview resumeInfo={resumeInfo} />
          )}

          {hasExperience && (
            <ExperiencePreview resumeInfo={resumeInfo} />
          )}

          {hasEducation && (
            <EducationalPreview resumeInfo={resumeInfo} />
          )}

          {hasSkills && (
            <SkillsPreview resumeInfo={resumeInfo} />
          )}
        </>
      )}
    </div>
  );
}
