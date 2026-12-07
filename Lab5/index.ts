import PathParameters from "./PathParameters";
import WorkingWithRemoteObjects from "./WorkingWithRemoteObjects";
import WorkingWithRemoteArrays from "./WorkingWithRemoteArrays";
export default function Lab5(app: { get: any }) {
  app.get(
    "/lab5/welcome",
    (req: any, res: { send: (arg0: string) => void }) => {
      res.send("Welcome to Lab 5");
    },
  );
  PathParameters(app);
  WorkingWithRemoteObjects(app);
  WorkingWithRemoteArrays(app);
}
