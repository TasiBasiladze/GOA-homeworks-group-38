import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
    const allowed = localStorage.getItem("allowed");

    if (allowed !== "true") {
        return <Navigate to="/" />;
    }

    return children;
}

export default ProtectedRoute;