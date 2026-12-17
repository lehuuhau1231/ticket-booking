import { useEffect, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Col,
  Container,
  Row,
} from "react-bootstrap";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  Clock,
  FileText,
  Image as ImageIcon,
  MapPin,
  Send,
  Ticket,
} from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { eventApi } from "../../api/eventApi";
import { formatDateTime } from "../../utils/FortmatDateTime";
import { formatPrice } from "../../utils/FortmatPrice";
import "./EventDraft.css";
import { Loading } from "../../components/loading/Loading";

const formatShowtimeTime = (value) => {
  if (!value) return "--:--";
  console.log("value: ", value);
  return value.slice(0, 5);
};

const formatNumericPrice = (value) => {
  if (value === "" || value === null || value === undefined) {
    return formatPrice(null);
  }
  const num = Number(value);
  return Number.isNaN(num) ? formatPrice(null) : formatPrice(num);
};

/**
 * Displays an organizer's draft event preview from router state or by fetching by ID.
 */
export const EventDraft = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [event, setEvent] = useState(state?.event);
  const [loading, setLoading] = useState(!state?.event);
  const [error, setError] = useState(null);
  const [isPublishing, setIsPublishing] = useState(false);

  const handleBackToEdit = () => {
    navigate("/organizer/create-event", { state: { event } });
  };

  const handlePublishEvent = async () => {
    if (!event) return;

    setIsPublishing(true);
    try {
      await eventApi.publishEvent(event.id);
      toast.success("Xuất bản sự kiện thành công!", { id: "publish-success" });
      navigate(event.id ? `/events/${event.id}` : "/");
    } catch (err) {
      toast.error(
        err?.message || "Đã xảy ra lỗi khi xuất bản sự kiện. Vui lòng thử lại.",
        { id: "publish-error" },
      );
    } finally {
      setIsPublishing(false);
    }
  };

  if (loading) {
    return <Loading message="Đang tải bản nháp sự kiện..." />;
  }

  if (error || !event) {
    return (
      <div className="event-draft-page py-5">
        <Container>
          <Alert variant="warning" className="d-flex align-items-center gap-3">
            <AlertCircle size={24} className="flex-shrink-0" />
            <div>
              <h5 className="alert-heading mb-1">Không có dữ liệu bản nháp</h5>
              <p className="mb-0">
                {error ||
                  "Dữ liệu xem trước bản nháp không còn khả dụng. Vui lòng quay lại trang tạo sự kiện."}
              </p>
            </div>
          </Alert>
          <Button
            variant="primary"
            className="mt-2 d-inline-flex align-items-center gap-2"
            onClick={handleBackToEdit}
          >
            <ArrowLeft size={16} />
            Quay lại trang chỉnh sửa
          </Button>
        </Container>
      </div>
    );
  }

  const showtimes = event.showtimes ?? [];
  const cityLabel = event.city?.name;
  const categoryLabel = event.category;

  return (
    <div className="event-draft-page py-4">
      <Container>
        {/* Top Action Bar */}
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <Button
            type="button"
            variant="outline-secondary"
            className="d-inline-flex align-items-center gap-2 bg-white"
            onClick={handleBackToEdit}
            disabled={isPublishing}
          >
            <ArrowLeft size={16} />
            <span>Quay lại trang chỉnh sửa</span>
          </Button>

          <Button
            type="button"
            variant="primary"
            className="d-inline-flex align-items-center gap-2"
            onClick={handlePublishEvent}
            disabled={isPublishing}
          >
            <Send size={16} />
            <span>
              {isPublishing ? "Đang xuất bản..." : "Xuất bản sự kiện"}
            </span>
          </Button>
        </div>

        {/* Draft Status Banner */}
        <div className="draft-status-banner d-flex align-items-center gap-2 px-3 py-2 mb-4">
          <FileText size={18} className="flex-shrink-0" />
          <span className="small fw-medium">
            Đây là bản nháp sự kiện. Vui lòng kiểm tra kỹ thông tin trước khi
            xuất bản.
          </span>
        </div>

        {/* Hero Summary: Poster + Event Metadata */}
        <Row className="g-4 mb-4">
          <Col md={4}>
            <div className="event-draft-poster-wrapper shadow-sm">
              {event.posterUrl ? (
                <img
                  src={event.posterUrl}
                  alt={event.title || "Poster sự kiện"}
                  className="event-draft-poster"
                />
              ) : (
                <div className="event-draft-poster-placeholder">
                  <ImageIcon size={40} />
                  <span className="small">Chưa có poster</span>
                </div>
              )}
            </div>
          </Col>

          <Col md={8}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body className="p-4 d-flex flex-column">
                <div className="d-flex align-items-center gap-2 flex-wrap mb-2">
                  <Badge bg="warning" text="dark" className="px-3 py-2">
                    Bản nháp
                  </Badge>
                  {categoryLabel && (
                    <Badge bg="primary" className="px-3 py-2">
                      {categoryLabel}
                    </Badge>
                  )}
                </div>

                <h1 className="h2 fw-bold text-dark mb-3">
                  {event.title || "Sự kiện chưa đặt tên"}
                </h1>

                <div className="d-flex flex-column gap-2 mb-4">
                  <div className="draft-meta-item">
                    <Calendar size={18} className="draft-meta-icon" />
                    <span>
                      <strong>Ngày bắt đầu: </strong>
                      {formatDateTime(event.startDate)}
                    </span>
                  </div>

                  {event.durationMinutes && (
                    <div className="draft-meta-item">
                      <Clock size={18} className="draft-meta-icon" />
                      <span>
                        <strong>Thời lượng: </strong>
                        {event.durationMinutes} phút
                      </span>
                    </div>
                  )}

                  {(event.locationName || cityLabel) && (
                    <div className="draft-meta-item">
                      <MapPin size={18} className="draft-meta-icon" />
                      <span>
                        <strong>Địa điểm: </strong>
                        {[event.locationName, cityLabel]
                          .filter(Boolean)
                          .join(" • ")}
                      </span>
                    </div>
                  )}
                </div>

                <div className="border-top pt-3">
                  <h6 className="fw-bold text-dark mb-2">Mô tả sự kiện</h6>
                  <p
                    className="mb-0 text-secondary"
                    style={{ lineHeight: 1.7, whiteSpace: "pre-line" }}
                  >
                    {event.description || "Chưa có mô tả chi tiết."}
                  </p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Showtimes & Ticket Types */}
        <Card className="border-0 shadow-sm">
          <Card.Header className="bg-white py-3 border-bottom d-flex justify-content-between align-items-center">
            <h5 className="mb-0 fw-bold d-flex align-items-center gap-2">
              <Calendar size={20} className="text-primary" />
              Suất chiếu & Loại vé
            </h5>
            <Badge bg="light" text="dark" className="border px-3 py-2">
              {showtimes.length} suất chiếu
            </Badge>
          </Card.Header>

          <Card.Body className="p-4">
            {showtimes.length === 0 ? (
              <p className="text-muted text-center mb-0 py-3">
                Chưa có suất chiếu nào được thiết lập.
              </p>
            ) : (
              <div className="d-flex flex-column gap-3">
                {showtimes.map((showtime, showtimeIdx) => {
                  const ticketTypes = showtime.ticketTypes ?? [];

                  return (
                    <div
                      key={showtime.id ?? showtimeIdx}
                      className="draft-showtime-card p-3 p-md-4"
                    >
                      <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 pb-3 border-bottom">
                        <div>
                          <h6 className="fw-bold text-dark mb-1">
                            Suất chiếu {showtimeIdx + 1}
                          </h6>
                          <div className="d-flex flex-wrap gap-3 text-muted small">
                            {showtime.locationName && (
                              <span className="d-inline-flex align-items-center gap-1">
                                <MapPin size={14} className="text-primary" />
                                {showtime.locationName}
                              </span>
                            )}
                            <span className="d-inline-flex align-items-center gap-1">
                              <Clock size={14} className="text-primary" />
                              {formatShowtimeTime(showtime.startTime)} -{" "}
                              {formatShowtimeTime(showtime.endTime)}
                            </span>
                          </div>
                        </div>

                        {showtime.basePrice !== undefined &&
                          showtime.basePrice !== "" && (
                            <div className="text-md-end">
                              <div className="small text-muted">Giá cơ bản</div>
                              <div className="fw-bold text-primary">
                                {formatNumericPrice(showtime.basePrice)}
                              </div>
                            </div>
                          )}
                      </div>

                      <div className="pt-3">
                        <div className="small fw-semibold text-muted mb-2 d-flex align-items-center gap-1">
                          <Ticket size={15} className="text-primary" />
                          <span>Danh sách loại vé ({ticketTypes.length})</span>
                        </div>

                        {ticketTypes.length === 0 ? (
                          <p className="text-muted small mb-0">
                            Chưa có loại vé nào cho suất chiếu này.
                          </p>
                        ) : (
                          <Row className="g-3">
                            {ticketTypes.map((ticketType, ticketIdx) => {
                              return (
                                <Col
                                  xs={12}
                                  md={6}
                                  lg={4}
                                  key={ticketType.id ?? ticketIdx}
                                >
                                  <div className="draft-ticket-card p-3">
                                    <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                                      <strong className="text-dark">
                                        {ticketType.name}
                                      </strong>
                                      <span className="fw-bold text-danger text-nowrap">
                                        {formatNumericPrice(ticketType.price)}
                                      </span>
                                    </div>
                                    <div className="small text-muted mb-2">
                                      Sức chứa:{" "}
                                      <strong>
                                        {ticketType.totalCapacity}
                                      </strong>
                                    </div>
                                    <p className="small text-secondary mb-0">
                                      {ticketType.description ||
                                        "Không có mô tả."}
                                    </p>
                                  </div>
                                </Col>
                              );
                            })}
                          </Row>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};
