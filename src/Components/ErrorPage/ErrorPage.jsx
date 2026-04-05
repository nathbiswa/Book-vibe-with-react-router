import React from "react";
import { Link} from "react-router";

const ErrorPage = () => {
  return (
    <div style={{textAlign: "center", marginTop: "100px"}}>
      <h1 style={{fontSize: "60px", color: "red"}}>404</h1>
      <h2 className="text-2xl">Page Not Found</h2>
      <p>Sorry, the page you are looking for does not exist.</p>

      <Link to="/">
        <button style={{
          padding: "10px 20px",
          marginTop: "20px",
          cursor: "pointer",
          background:"blue",
          color: "white",
          borderRadius:"15px"
        }}>
          Go Back Home
        </button>
      </Link>
    </div>
  );
};

export default ErrorPage;