import model from "./model";

export default function ModulesDao() {
  function findModulesForCourse(courseId) {
    return model.find({ course: courseId });
  }

  return {
    findModulesForCourse,
  };
}
