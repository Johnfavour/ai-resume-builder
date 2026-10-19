import { useEffect, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import AddResume from "./components/AddResume";
import ResumeCardItem from "./components/ResumeCardItem";
import GlobalApi from "./../../service/GlobalApi";
import { Loader2 } from "lucide-react";

export default function Dashboard() {
  const { user, isLoaded, isSignedIn } = useUser();

  const [resumeList, setResumeList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const email = user?.primaryEmailAddress?.emailAddress;

  useEffect(() => {
    if (!isLoaded) return;

    if (!isSignedIn || !email) {
      return;
    }

    let cancelled = false;

    const fetchResumes = async () => {
      setLoading(true);
      setError("");

      try {
        const startTime = performance.now();

        const resp = await GlobalApi.GetUserResumes(email);

        console.log(
          `Resume API took ${(
            performance.now() - startTime
          ).toFixed(0)}ms`
        );

        if (!cancelled) {
          setResumeList(resp.data.data ?? []);
        }
      } catch (err) {
        console.error("Failed to fetch resumes:", err);

        if (!cancelled) {
          setError("Unable to load your resumes. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchResumes();

    return () => {
      cancelled = true;
    };
  }, [isLoaded, isSignedIn, email]);

  const GetResumesList = async () => {
    if (!email) return;

    setLoading(true);
    setError("");

    try {
      const resp = await GlobalApi.GetUserResumes(email);
      setResumeList(resp.data.data ?? []);
    } catch (err) {
      console.error("Failed to fetch resumes:", err);
      setError("Unable to load your resumes. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="p-10 md:px-20 lg:px-32">
      <h2 className="text-3xl font-bold">My Resume</h2>

      <p>Start creating AI resumes for your next job role.</p>

      <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
        <AddResume />

        {isSignedIn && email && loading && (
          <p className="col-span-full text-sm text-gray-500">
            Loading your resumes...
          </p>
        )}

        {!loading && error && (
          <div className="col-span-full">
            <p className="text-sm text-red-500">{error}</p>
            <button
              onClick={GetResumesList}
              className="mt-2 text-sm underline"
            >
              Try again
            </button>
          </div>
        )}

        {!loading &&
          !error &&
          resumeList.map((resume) => (
            <ResumeCardItem
              resume={resume}
              key={resume.documentId}
              refreshData={GetResumesList}
            />
          ))}

        {!loading && !error && isSignedIn && email && resumeList.length === 0 && (
          <p className="col-span-full text-sm text-gray-500">
            You haven't created a resume yet. Create one to get started.
          </p>
        )}
      </div>
    </div>
  );
}
