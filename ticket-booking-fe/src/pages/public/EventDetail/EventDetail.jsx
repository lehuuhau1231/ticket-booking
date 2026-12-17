import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  Button,
  Accordion,
  Modal,
  Placeholder,
  Alert,
} from "react-bootstrap";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Ticket,
  LogIn,
  AlertCircle,
  Film,
} from "lucide-react";
import { eventApi } from "../../../api/eventApi";
import { useAuth } from "../../../hooks/useAuth";
import "./EventDetail.css";
import { formatPrice } from "../../../utils/FortmatPrice";

const CATEGORY_NAMES = {
  MOVIE: "Điện ảnh",
  MUSIC: "Âm nhạc",
  STAGE: "Sân khấu",
  SPORTS: "Thể thao",
  WORKSHOP: "Hội thảo",
};

const SEAT_TYPE_LABELS = {
  STANDARD: { name: "Ghế Thường", badge: "secondary" },
  VIP: { name: "Ghế VIP", badge: "warning" },
  SWEETBOX: { name: "Ghế Đôi (Sweetbox)", badge: "danger" },
};

export const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal Auth
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [selectedShowtime, setSelectedShowtime] = useState(null);

  const fetchEventDetail = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await eventApi.getEventById(id);
      if (response && response.result) {
        setEvent(response.result);
      } else {
        setError("Không tìm thấy thông tin sự kiện.");
      }
    } catch (err) {
      console.error("Lỗi khi tải chi tiết sự kiện:", err);
      setError(
        err?.response?.message ||
          "Có lỗi xảy ra khi tải thông tin sự kiện. Vui lòng thử lại sau!",
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchEventDetail();
  }, [fetchEventDetail]);

  const formatPriceRange = (range) => {
    if (!range || (!range.minPrice && !range.maxPrice)) {
      return "Đang cập nhật giá";
    }
    if (range.minPrice === range.maxPrice) {
      return formatPrice(range.minPrice);
    }
    return `${formatPrice(range.minPrice)} - ${formatPrice(range.maxPrice)}`;
  };

  const formatDuration = (minutes) => {
    if (!minutes) return null;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0 && mins > 0) {
      return `${hours} giờ ${mins} phút (${minutes} phút)`;
    }
    if (hours > 0) return `${hours} giờ (${minutes} phút)`;
    return `${minutes} phút`;
  };

  const formatShowtimeDateTime = (dateStr) => {
    if (!dateStr) return { date: "", time: "", full: "" };
    try {
      const dateObj = new Date(dateStr);
      const hours = String(dateObj.getHours()).padStart(2, "0");
      const minutes = String(dateObj.getMinutes()).padStart(2, "0");
      const day = String(dateObj.getDate()).padStart(2, "0");
      const month = String(dateObj.getMonth() + 1).padStart(2, "0");
      const year = dateObj.getFullYear();

      return {
        date: `${day}/${month}/${year}`,
        time: `${hours}:${minutes}`,
        full: `${hours}:${minutes} - ${day}/${month}/${year}`,
      };
    } catch {
      return { date: dateStr, time: "", full: dateStr };
    }
  };

  const handleBookingClick = (showtime) => {
    if (!user) {
      setSelectedShowtime(showtime);
      setShowAuthModal(true);
      return;
    }

    // Đã đăng nhập -> Điều hướng thẳng đến trang chọn ghế của suất chiếu
    navigate(`/events/${id}/showtime/${showtime.id}/seats`);
  };

  const handleConfirmLogin = () => {
    setShowAuthModal(false);
    const redirectUrl = selectedShowtime
      ? `/events/${id}/showtime/${selectedShowtime.id}/seats`
      : location;
    navigate("/login", { state: { from: redirectUrl } });
  };

  // Render Skeleton Loading
  if (loading) {
    return (
      <div className="event-detail-page py-4">
        <Container>
          <div className="mb-4">
            <Placeholder.Button variant="light" xs={2} />
          </div>
          <Row className="g-4">
            <Col md={4}>
              <Card className="border-0 shadow-sm">
                <div style={{ height: "420px", background: "#e9ecef" }}>
                  <Placeholder animation="glow" className="w-100 h-100" />
                </div>
              </Card>
            </Col>
            <Col md={8}>
              <Card className="border-0 shadow-sm p-4 h-100">
                <Placeholder as="h1" animation="glow">
                  <Placeholder xs={8} />
                </Placeholder>
                <Placeholder animation="glow" className="mt-3">
                  <Placeholder xs={4} className="me-2" />
                  <Placeholder xs={3} />
                </Placeholder>
                <Placeholder animation="glow" className="mt-4">
                  <Placeholder xs={12} />
                  <Placeholder xs={10} />
                  <Placeholder xs={8} />
                </Placeholder>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  // Render Error
  if (error || !event) {
    return (
      <div className="event-detail-page py-5">
        <Container>
          <Alert variant="danger" className="d-flex align-items-center gap-3">
            <AlertCircle size={28} />
            <div>
              <h5 className="alert-heading mb-1">Không thể tải thông tin</h5>
              <p className="mb-0">{error || "Sự kiện không tồn tại."}</p>
            </div>
          </Alert>
          <Button
            variant="outline-primary"
            className="mt-3 d-inline-flex align-items-center gap-2"
            onClick={() => navigate("/")}
          >
            <ArrowLeft size={16} />
            Quay lại trang chủ
          </Button>
        </Container>
      </div>
    );
  }

  const {
    title,
    posterUrl,
    category,
    cityName,
    locationName,
    description,
    durationMinutes,
    status,
    eventPriceRangeResult,
    showtimeSummaryResults = [],
  } = event;

  return (
    <div className="event-detail-page py-4">
      <Container>
        {/* Nút Quay lại */}
        <div className="mb-3">
          <Button
            variant="light"
            className="d-inline-flex align-items-center gap-2 border bg-white rounded-pill px-3 py-1 shadow-sm"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={16} />
            <span>Quay lại</span>
          </Button>
        </div>

        {/* Hero Section: Poster & Thông tin sự kiện */}
        <Row className="g-4 mb-4">
          <Col md={4} lg={4}>
            <div className="event-detail-poster-wrapper">
              <img
                src={
                  posterUrl ||
                  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80"
                }
                alt={title}
                className="event-detail-poster"
              />
            </div>
          </Col>

          <Col md={8} lg={8}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body className="p-4 d-flex flex-column">
                <div className="d-flex align-items-center gap-2 mb-2 flex-wrap">
                  {category && (
                    <Badge bg="primary" className="px-3 py-2 fs-6 fw-semibold">
                      {CATEGORY_NAMES[category] || category}
                    </Badge>
                  )}
                  {status === "ACTIVE" ? (
                    <Badge bg="success" className="px-3 py-2 fs-6 fw-semibold">
                      Đang mở bán
                    </Badge>
                  ) : (
                    <Badge bg="secondary" className="px-3 py-2 fs-6">
                      Tạm ngưng
                    </Badge>
                  )}
                </div>

                <h1 className="fw-bold text-dark mb-3 mt-1">{title}</h1>

                <div className="d-flex flex-column gap-2 mb-4">
                  {durationMinutes && (
                    <div className="event-meta-item">
                      <Clock size={18} className="event-meta-icon" />
                      <span>Thời lượng: {formatDuration(durationMinutes)}</span>
                    </div>
                  )}

                  <div className="event-meta-item">
                    <MapPin size={18} className="event-meta-icon" />
                    <span>
                      {locationName}
                      {cityName ? ` • ${cityName}` : ""}
                    </span>
                  </div>
                </div>

                {/* Khoảng giá vé */}
                <div className="p-3 bg-light rounded-3 border mb-4 mt-auto">
                  <div className="small text-muted mb-1">Giá vé tham khảo:</div>
                  <div className="fs-4 fw-bold text-danger">
                    {formatPriceRange(eventPriceRangeResult)}
                  </div>
                </div>

                {/* Nút cuộn nhanh tới lịch chiếu */}
                {showtimeSummaryResults.length > 0 && (
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-100 fw-semibold d-flex align-items-center justify-content-center gap-2 rounded-3"
                    onClick={() => {
                      document
                        .getElementById("showtimes-section")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    <Ticket size={20} />
                    <span>
                      Chọn suất chiếu ({showtimeSummaryResults.length})
                    </span>
                  </Button>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Thông tin mô tả sự kiện */}
        <Row className="mb-4">
          <Col xs={12}>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white py-3 border-bottom">
                <h5 className="mb-0 fw-bold d-flex align-items-center gap-2">
                  <Film size={20} className="text-primary" />
                  Mô tả sự kiện
                </h5>
              </Card.Header>
              <Card.Body className="p-4">
                <p
                  className="mb-0 text-secondary"
                  style={{ lineHeight: "1.8", whiteSpace: "pre-line" }}
                >
                  {description || "Chưa có thông tin mô tả chi tiết."}
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Lịch chiếu & Suất chiếu (Accordion) */}
        <Row id="showtimes-section" className="mb-5">
          <Col xs={12}>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white py-3 border-bottom d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fw-bold d-flex align-items-center gap-2">
                  <Calendar size={20} className="text-primary" />
                  Lịch chiếu & Suất vé
                </h5>
                <Badge bg="light" text="dark" className="border px-3 py-2">
                  {showtimeSummaryResults.length} suất chiếu khả dụng
                </Badge>
              </Card.Header>

              <Card.Body className="p-4">
                {showtimeSummaryResults.length === 0 ? (
                  <div className="text-center py-4 text-muted">
                    Hiện chưa có suất chiếu nào được mở bán cho sự kiện này.
                  </div>
                ) : (
                  <Accordion
                    defaultActiveKey="0"
                    className="showtime-accordion"
                  >
                    {showtimeSummaryResults.map((showtime, index) => {
                      const startInfo = formatShowtimeDateTime(
                        showtime.startTime,
                      );
                      const endInfo = formatShowtimeDateTime(showtime.endTime);
                      const isOpen =
                        showtime.showtimeStatus === "OPEN_FOR_BOOKING";

                      const isAllSeatsSoldOut =
                        showtime.seatTypePriceResults?.length > 0 &&
                        showtime.seatTypePriceResults.every(
                          (seat) =>
                            seat.availableSeats !== undefined &&
                            seat.availableSeats !== null &&
                            Number(seat.availableSeats) <= 0,
                        );

                      const isAvailableForBooking =
                        isOpen && !isAllSeatsSoldOut;

                      return (
                        <Accordion.Item
                          eventKey={String(index)}
                          key={showtime.id || index}
                        >
                          <Accordion.Header>
                            <div className="d-flex flex-wrap align-items-center justify-content-between w-100 me-3 gap-2">
                              <div>
                                <span className="fw-bold text-dark fs-6 me-2">
                                  {showtime.auditoriumName}
                                </span>
                                <span className="text-muted small">
                                  ({startInfo.date})
                                </span>
                              </div>
                              <div className="d-flex align-items-center gap-2">
                                <span className="fw-semibold text-primary">
                                  {startInfo.time} - {endInfo.time}
                                </span>
                                <Badge
                                  bg={
                                    !isOpen
                                      ? "secondary"
                                      : isAllSeatsSoldOut
                                        ? "danger"
                                        : "success"
                                  }
                                  className="fw-medium"
                                >
                                  {!isOpen
                                    ? "Đã đóng"
                                    : isAllSeatsSoldOut
                                      ? "Hết vé"
                                      : "Mở đặt vé"}
                                </Badge>
                              </div>
                            </div>
                          </Accordion.Header>

                          <Accordion.Body>
                            <div className="mb-3">
                              <div className="small text-muted fw-semibold mb-2">
                                Bảng giá các loại ghế:
                              </div>
                              <Row className="g-3">
                                {showtime.seatTypePriceResults &&
                                showtime.seatTypePriceResults.length > 0 ? (
                                  showtime.seatTypePriceResults.map(
                                    (seat, seatIdx) => {
                                      const typeInfo = SEAT_TYPE_LABELS[
                                        seat.seatType
                                      ] || {
                                        name: seat.seatType,
                                        badge: "secondary",
                                      };
                                      const isSoldOut =
                                        seat.availableSeats !== undefined &&
                                        seat.availableSeats !== null &&
                                        Number(seat.availableSeats) <= 0;

                                      return (
                                        <Col
                                          xs={12}
                                          sm={6}
                                          md={4}
                                          key={seatIdx}
                                        >
                                          <div
                                            className={`p-3 rounded-3 border h-100 d-flex flex-column justify-content-between ${
                                              isSoldOut
                                                ? "bg-light border-light-subtle text-muted"
                                                : "bg-white shadow-sm border-secondary-subtle"
                                            }`}
                                          >
                                            <div className="d-flex justify-content-between align-items-center mb-2">
                                              <span className="fw-semibold text-dark">
                                                {typeInfo.name}
                                              </span>
                                              <Badge
                                                bg={
                                                  isSoldOut
                                                    ? "secondary"
                                                    : typeInfo.badge
                                                }
                                              >
                                                {seat.seatType}
                                              </Badge>
                                            </div>

                                            <div className="d-flex justify-content-between align-items-center mt-2">
                                              <span
                                                className={`fw-bold fs-6 ${
                                                  isSoldOut
                                                    ? "text-decoration-line-through text-muted"
                                                    : "text-danger"
                                                }`}
                                              >
                                                {formatPrice(seat.price)}
                                              </span>
                                              {isSoldOut && (
                                                <Badge
                                                  bg="danger"
                                                  className="fw-normal px-2 py-1"
                                                >
                                                  Hết vé
                                                </Badge>
                                              )}
                                            </div>
                                          </div>
                                        </Col>
                                      );
                                    },
                                  )
                                ) : (
                                  <Col xs={12}>
                                    <div className="text-center text-muted py-2">
                                      Chưa có chi tiết loại ghế
                                    </div>
                                  </Col>
                                )}
                              </Row>
                            </div>

                            <div className="d-flex justify-content-end">
                              <Button
                                variant={
                                  isAvailableForBooking
                                    ? "primary"
                                    : "secondary"
                                }
                                disabled={!isAvailableForBooking}
                                className="px-4 py-2 fw-semibold d-flex align-items-center gap-2"
                                onClick={() => handleBookingClick(showtime)}
                              >
                                <Ticket size={18} />
                                <span>
                                  {isAllSeatsSoldOut
                                    ? "Đã hết vé"
                                    : "Đặt vé ngay"}
                                </span>
                              </Button>
                            </div>
                          </Accordion.Body>
                        </Accordion.Item>
                      );
                    })}
                  </Accordion>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Modal Yêu cầu đăng nhập */}
      <Modal
        show={showAuthModal}
        onHide={() => setShowAuthModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title className="fs-5 fw-bold d-flex align-items-center gap-2">
            <LogIn size={20} className="text-primary" />
            Yêu cầu đăng nhập
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="py-4">
          <p className="mb-2">
            Bạn cần đăng nhập tài khoản để tiếp tục chọn vị trí ghế và thanh
            toán vé cho suất chiếu:
          </p>
          {selectedShowtime && (
            <div className="p-3 bg-light rounded-3 border">
              <div className="fw-semibold text-dark">
                {selectedShowtime.auditoriumName}
              </div>
              <div className="small text-muted">
                {formatShowtimeDateTime(selectedShowtime.startTime).full}
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="outline-secondary"
            onClick={() => setShowAuthModal(false)}
          >
            Để sau
          </Button>
          <Button
            variant="primary"
            className="d-flex align-items-center gap-2"
            onClick={handleConfirmLogin}
          >
            <LogIn size={16} />
            Đăng nhập ngay
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};
