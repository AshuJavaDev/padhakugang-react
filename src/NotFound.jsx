import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="pg-notes">
      <h1>This page is not here</h1>
      <p>The link may be old or mistyped.</p>
      <p><Link to="/">Go to the home page</Link> · <Link to="/studyroom">Join a study room</Link></p>
    </main>
  );
}
