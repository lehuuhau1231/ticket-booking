import { useEffect, useState } from "react";
import { Container, Button, Card, Form, Spinner } from "react-bootstrap";
import { categoryApi } from "../../../api/categoryApi";
import { Stepper } from "./Stepper";
import { EventInfoStep } from "./steps/EventInfoStep";
import toast from "react-hot-toast";
import { ShowtimeStep } from "./steps/ShowtimeStep";
import { eventApi } from "../../../api/eventApi";
import { useNavigate } from "react-router-dom";

export const CreateEventPage = () => {
  const STEPS = ["Thông tin", "Suất chiếu & Loại vé"];
  const [step, setStep] = useState(1);

  const navigate = useNavigate();

  // Event form state
  const [validated, setValidated] = useState(false);
  const [eventFormData, setEventFormData] = useState(() => {
    const eventStorage = JSON.parse(localStorage.getItem("eventFormData"));

    return eventStorage
      ? eventStorage
      : {
          category: "",
          description: "",
          durationMinutes: "",
          startDate: "",
          title: "",
          cityId: "",
        };
  });
  const [posterFile, setPosterFile] = useState(null);

  // Showtime form state
  const [showtimeFormData, setShowtimeFormData] = useState(() => {
    const showtimeStrorage = JSON.parse(
      localStorage.getItem("showtimeFormData"),
    );

    return showtimeStrorage
      ? showtimeStrorage
      : [
          {
            basePrice: "",
            startTime: "",
            endTime: "",
            locationName: "",
            ticketTypes: [],
          },
        ];
  });

  const [categories, setCategories] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createEmptyShowtime = () => ({
    basePrice: "",
    startTime: "",
    endTime: "",
    locationName: "",
    ticketTypes: [],
  });

  const handleAddShowtime = () => {
    setShowtimeFormData((prev) => [...prev, createEmptyShowtime()]);
  };

  const handleRemoveShowtime = (index) => {
    setShowtimeFormData((prev) =>
      prev.length > 1 ? prev.filter((_, i) => i !== index) : prev,
    );
  };

  const handleEventChange = (e) => {
    const { name, value } = e.target;
    setEventFormData((prev) => ({ ...prev, [name]: value }));
  };

  const updateField = (fieldName, fieldValue) => {
    setEventFormData((prev) => ({ ...prev, [fieldName]: fieldValue }));
  };

  const handleShowtimeChange = (index, e) => {
    const { name, value } = e.target;
    setShowtimeFormData((prev) =>
      prev.map((showtime, i) =>
        i === index ? { ...showtime, [name]: value } : showtime,
      ),
    );
  };

  const handleAddTicketType = (showtimeIndex, newTicketType) => {
    setShowtimeFormData((prev) =>
      prev.map((showtime, i) =>
        i === showtimeIndex
          ? {
              ...showtime,
              ticketTypes: [...showtime.ticketTypes, newTicketType],
            }
          : showtime,
      ),
    );
  };

  const handleUpdateTicketType = (
    showtimeIndex,
    ticketTypeIndex,
    updatedTicketType,
  ) => {
    setShowtimeFormData((prev) =>
      prev.map((showtime, i) =>
        i === showtimeIndex
          ? {
              ...showtime,
              ticketTypes: showtime.ticketTypes.map((ticketType, j) =>
                j === ticketTypeIndex ? updatedTicketType : ticketType,
              ),
            }
          : showtime,
      ),
    );
  };

  const handleRemoveTicketType = (showtimeIndex, ticketTypeIndex) => {
    setShowtimeFormData((prev) =>
      prev.map((showtime, i) =>
        i === showtimeIndex
          ? {
              ...showtime,
              ticketTypes: showtime.ticketTypes.filter(
                (_, j) => j !== ticketTypeIndex,
              ),
            }
          : showtime,
      ),
    );
  };

  const fetchCategories = async () => {
    try {
      const response = await categoryApi.getCategories();
      if (response && response.result) {
        setCategories(response.result);
      } else {
        console.log("No categories found in response");
      }
    } catch (error) {
      console.log("Error fetching categories:", error);
    }
  };

  const handleNextStep = () => {
    if (step < STEPS.length) {
      setStep(step + 1);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSaveEvent = async () => {
    try {
      const formData = new FormData();
      const requestData = {
        ...eventFormData,
        showtimes: showtimeFormData,
      };

      formData.append(
        "data",
        new Blob([JSON.stringify(requestData)], {
          type: "application/json",
        }),
      );

      if (posterFile) {
        formData.append("poster", posterFile);
      }

      console.log("requestData: ", requestData);

      const eventResponse = await eventApi.saveEvent(formData);
      const savedEvent = eventResponse?.result ?? eventResponse;
      console.log("savedEvent: ", savedEvent);
      const targetPath = "/organizer/event-draft";
      navigate(targetPath, { state: { event: savedEvent } });
      // localStorage.removeItem("eventFormData");
      // localStorage.removeItem("showtimeFormData");
      toast.success("Sự kiện đã được lưu thành công!", { id: "save-event" });
    } catch (error) {
      toast.error("Đã xảy ra lỗi khi lưu sự kiện. Vui lòng thử lại.", {
        id: "save-event-error",
      });
      console.log("Error saving event:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setIsSubmitting(true);
    try {
      if (form.checkValidity() === false) {
        setValidated(true);
        toast.error("Vui lòng điền đầy đủ thông tin trước khi tiếp tục.", {
          id: "form-validation-error",
        });
        return;
      }
      if (step < STEPS.length) {
        setValidated(false);
        handleNextStep();
      } else {
        await handleSaveEvent();
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    localStorage.setItem("eventFormData", JSON.stringify(eventFormData));
  }, [eventFormData]);

  useEffect(() => {
    localStorage.setItem("showtimeFormData", JSON.stringify(showtimeFormData));
  }, [showtimeFormData]);

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <EventInfoStep
            eventFormData={eventFormData}
            handleEventChange={handleEventChange}
            isSubmitting={isSubmitting}
            categories={categories}
            updateField={updateField}
            posterFile={posterFile}
            setPosterFile={setPosterFile}
          />
        );
      case 2:
        return (
          <ShowtimeStep
            showtimeFormData={showtimeFormData}
            onShowtimeChange={handleShowtimeChange}
            isSubmitting={isSubmitting}
            onAddShowtime={handleAddShowtime}
            onRemoveShowtime={handleRemoveShowtime}
            onAddTicketType={handleAddTicketType}
            onRemoveTicketType={handleRemoveTicketType}
            onUpdateTicketType={handleUpdateTicketType}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Container className="mt-4">
        <Stepper steps={STEPS} currentStep={step} />
      </Container>
      <Container
        style={{
          maxWidth: step === 3 && "80%",
        }}
        className="mt-4"
      >
        <Card>
          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            <Card.Body>{renderStepContent()}</Card.Body>
            {/* Next Button */}
            <Card.Footer
              className={`d-flex ${step > 1 ? "justify-content-between" : "justify-content-end"}`}
            >
              {step > 1 && (
                <Button
                  variant="outline-secondary"
                  onClick={handlePrevStep}
                  disabled={isSubmitting}
                >
                  Quay lại
                </Button>
              )}

              {step < STEPS.length && (
                <Button
                  variant="primary"
                  className="mr-auto"
                  type="submit"
                  disabled={isSubmitting}
                >
                  Tiếp theo
                </Button>
              )}

              {step === STEPS.length && (
                <Button
                  variant="primary"
                  type="submit"
                  disabled={isSubmitting}
                  className="d-flex justify-content-center align-items-center"
                >
                  {isSubmitting && (
                    <Spinner animation="grow" size="sm" className="mr-1" />
                  )}
                  Lưu nháp sự kiện
                </Button>
              )}
            </Card.Footer>
          </Form>
        </Card>
      </Container>
    </>
  );
};
