import { Container, Spinner } from "react-bootstrap";
import "./Loading.css";

export const Loading = ({ message }) => {
  return (
    <div className="loading py-5">
      <Container className="d-flex flex-column align-items-center justify-content-center py-5">
        <Spinner animation="border" variant="primary" role="status"></Spinner>
        <p className="text-muted mt-3 mb-0">{message}</p>
      </Container>
    </div>
  );
};
