import model from "./model";

export default function CoursesDao() {
  function findCourseById(courseId) {
    return model.findById(courseId);
  }

  return {
    findCourseById,
  };
}
