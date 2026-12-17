import { Badge, Col, ProgressBar, Row } from "react-bootstrap";

export const Stepper = ({ steps, currentStep }) => {
  return (
    <>
      <ProgressBar now={(currentStep / steps.length) * 100} />
      <Row className="text-center">
        {steps.map((s, index) => {
          const isActive = index + 1 === currentStep;
          return (
            <Col key={index}>
              <Badge
                bg={isActive ? "primary" : "secondary"}
                className="justify-content-center"
              >
                {index + 1}
              </Badge>
              <div
                className={`mt-1 ${isActive ? "text-primary fw-bold" : "text-muted"}`}
              >
                {s}
              </div>
            </Col>
          );
        })}
      </Row>
    </>
  );
};
