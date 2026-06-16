import { useSelector } from "react-redux";
import CourseCard from "../components/CourseCard";

const Course = () => {
  const courses = useSelector((state) => state.course.courses);

  const isLoading = courses.length === 0;

  return (
    <div className="pt-39 min-h-[calc(100vh-100px)] bg-[#0a0a0a] px-6 py-16 md:px-20">
      
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
          <span className="w-2 h-2 rounded-full bg-[#f06525]"></span>
          <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold">
            Explore Cohorts
          </p>
        </div>

        <h1 className="text-white text-4xl md:text-6xl font-black mb-4 text-center md:text-left tracking-tighter">
          Level Up Your Skills With <br />
          <span className="text-zinc-500">Expert-Led Courses.</span>
        </h1>

        <p className="text-zinc-400 text-lg max-w-2xl text-center md:text-left leading-relaxed">
          Pick the cohort that suits your goals. From foundation to business mastery,
          we’ve got you covered.
        </p>
      </div>

      {/* Course Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 place-items-center">
        {isLoading
          ? [...Array(6)].map((_, index) => (
              <div
                key={index}
                className="flex flex-col w-full max-w-sm border border-zinc-800 rounded-[1.5rem] overflow-hidden bg-[#0a0a0a] p-4"
              >
                {/* Traffic lights */}
                <div className="flex gap-1.5 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                </div>

                {/* Image Skeleton */}
                <div className="aspect-video w-full rounded-2xl bg-zinc-900 animate-pulse"></div>

                <div className="mt-6 flex flex-col gap-4">
                  {/* Tags */}
                  <div className="flex gap-2">
                    <div className="h-7 w-20 bg-zinc-900 rounded-full animate-pulse"></div>
                    <div className="h-7 w-16 bg-zinc-900 rounded-full animate-pulse"></div>
                    <div className="h-7 w-24 bg-zinc-900 rounded-full animate-pulse"></div>
                  </div>

                  {/* Title */}
                  <div>
                    <div className="h-8 bg-zinc-900 rounded animate-pulse mb-2"></div>
                    <div className="h-8 w-3/4 bg-zinc-900 rounded animate-pulse"></div>
                  </div>

                  {/* Instructor */}
                  <div className="h-4 w-1/2 bg-zinc-900 rounded animate-pulse"></div>

                  {/* Price */}
                  <div className="flex justify-between items-center">
                    <div className="h-8 w-24 bg-zinc-900 rounded animate-pulse"></div>
                    <div className="h-6 w-16 bg-zinc-900 rounded animate-pulse"></div>
                  </div>

                  {/* Button */}
                  <div className="h-14 w-full bg-zinc-900 rounded-2xl animate-pulse"></div>
                </div>
              </div>
            ))
          : courses.map((course) => (
              <CourseCard key={course._id} course={course} />
            ))}
      </div>

      {/* Bottom Gradient */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full h-32 bg-gradient-to-t from-[#f06525]/5 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default Course