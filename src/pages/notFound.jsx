import { Link } from "react-router";
const NotFoundPage = () => {
  return (
    <div className="not-found-container">
      <h1 className="not-found-title">404</h1>
      <p>Page Not Found</p>
      <Link to="/" className="not-found-link">
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
