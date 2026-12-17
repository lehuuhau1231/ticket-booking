import { CirclePlus, EllipsisVertical, SquarePen, Trash } from "lucide-react";
import {
  Accordion,
  Button,
  Card,
  Col,
  Form,
  Modal,
  Row,
  Spinner,
} from "react-bootstrap";
import { useState } from "react";
import "./ShowtimeStep.css";
import toast from "react-hot-toast";

export const ShowtimeStep = ({
  showtimeFormData,
  onShowtimeChange,
  isSubmitting,
  onAddShowtime,
  onRemoveShowtime,
  onAddTicketType,
  onRemoveTicketType,
  onUpdateTicketType,
  isLoading,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [showAction, setShowAction] = useState(false);
  const [formValidated, setFormValidated] = useState(false);
  const [ticketTypeFormData, setTicketTypeFormData] = useState({});
  const [selectedShowtimeIdx, setSelectedShowtimeIdx] = useState(null);
  const [editingTicketTypeIdx, setEditingTicketTypeIdx] = useState(null);
  const [showActionIdx, setShowActionIdx] = useState(null);

  const handleEditTicketType = (showtimeId, ticketTypeIdx) => {
    const ticketTypeToEdit =
      showtimeFormData[showtimeId].ticketTypes[ticketTypeIdx];
    setTicketTypeFormData(ticketTypeToEdit);
    setSelectedShowtimeIdx(showtimeId);
    setEditingTicketTypeIdx(ticketTypeIdx);
    setShowAction(false);
    setShowModal(true);
  };

  const handleClose = () => setShowModal(false);

  const handleTicketTypeChange = (e) => {
    const { name, value } = e.target;
    setTicketTypeFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTicketTypeSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const form = e.currentTarget;
    if (form.checkValidity() === false) {
      setFormValidated(true);
      console.log("Form validation failed:", ticketTypeFormData);
      return;
    }

    // const isDuplicate = showtimeFormData[selectedShowtimeIdx].ticketTypes.some(
    //   (ticketType, idx) =>
    //     idx !== editingTicketTypeIdx &&
    //     ticketType.name.trim().toLowerCase() ===
    //       ticketTypeFormData.name.trim().toLowerCase(),
    // );

    // if (isDuplicate) {
    //   toast.error("Tên loại vé đã tồn tại. Vui lòng chọn tên khác.", {
    //     id: "duplicate-ticket-type",
    //   });
    //   return;
    // }

    if (editingTicketTypeIdx !== null) {
      onUpdateTicketType(
        selectedShowtimeIdx,
        editingTicketTypeIdx,
        ticketTypeFormData,
      );
      setEditingTicketTypeIdx(null);
      setTicketTypeFormData({});
    } else {
      onAddTicketType(selectedShowtimeIdx, ticketTypeFormData);
    }

    setFormValidated(false);
    setTicketTypeFormData({});
    setSelectedShowtimeIdx(null);
    handleClose();
  };

  return (
    <>
      <Card.Title className="my-2">Bước 2: Thông tin suất chiếu</Card.Title>
      <div className="d-flex justify-content-end">
        <Button
          variant="primary"
          className="mb-3 d-flex align-items-center"
          onClick={onAddShowtime}
          disabled={isSubmitting}
        >
          <CirclePlus size={20} className="me-2" />
          Thêm suất chiếu
        </Button>
      </div>

      {/* Add/Edit ticket type modal */}
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Tạo loại vé</Modal.Title>
        </Modal.Header>

        <Form
          noValidate
          validated={formValidated}
          onSubmit={handleTicketTypeSubmit}
        >
          <Modal.Body>
            <Form.Group className="mb-3" controlId="form.ticketTypeName">
              <Form.Label>Tên loại vé</Form.Label>
              <Form.Control
                type="text"
                required
                placeholder="Nhập tên loại vé"
                name="name"
                value={ticketTypeFormData.name ?? ""}
                onChange={handleTicketTypeChange}
              />
              <Form.Control.Feedback type="invalid">
                Vui lòng nhập tên loại vé.
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="form.ticketTypePrice">
              <Form.Label>Giá vé</Form.Label>
              <Form.Control
                type="number"
                min={1}
                required
                placeholder="Nhập giá vé"
                name="price"
                value={ticketTypeFormData.price ?? ""}
                onChange={handleTicketTypeChange}
              />
              <Form.Control.Feedback type="invalid">
                Vui lòng nhập giá vé hợp lệ.
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group
              className="mb-3"
              controlId="form.ticketTypeTotalCapacity"
            >
              <Form.Label>Sức chứa</Form.Label>
              <Form.Control
                type="number"
                min={1}
                required
                placeholder="Nhập sức chứa"
                name="totalCapacity"
                value={ticketTypeFormData.totalCapacity ?? ""}
                onChange={handleTicketTypeChange}
              />
              <Form.Control.Feedback type="invalid">
                Vui lòng nhập sức chứa hợp lệ.
              </Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3" controlId="form.ticketTypeDescription">
              <Form.Label>Mô tả</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={ticketTypeFormData.description}
                onChange={handleTicketTypeChange}
                required
              />

              <Form.Control.Feedback type="invalid">
                Vui lòng nhập mô tả.
              </Form.Control.Feedback>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose} type="button">
              Huỷ
            </Button>
            <Button variant="primary" type="submit">
              Lưu
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Showtime Form Data */}
      {showtimeFormData.map((showtime, showtimeIdx) => (
        <>
          <Accordion defaultActiveKey={0} key={showtimeIdx}>
            <Accordion.Item eventKey={showtimeIdx}>
              <Accordion.Header>
                <Row>
                  <Col>
                    <strong className="form-label">
                      Suất chiếu {showtimeIdx + 1}
                    </strong>
                  </Col>
                  <Col xs="auto"></Col>
                </Row>
                {showtimeFormData.length > 1 && (
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => onRemoveShowtime(showtimeIdx)}
                    className="d-flex justify-content-end"
                  >
                    <Trash size={20} strokeWidth={2} className="text-danger" />
                  </Button>
                )}
              </Accordion.Header>
              <Accordion.Body>
                <Row>
                  <Col>
                    <Form.Group className="mb-3" controlId="showtimeStartTime">
                      <Form.Label>Thời gian bắt đầu</Form.Label>
                      <Form.Control
                        type="time"
                        required
                        name="startTime"
                        value={showtime.startTime}
                        onChange={(e) => onShowtimeChange(showtimeIdx, e)}
                        disabled={isSubmitting}
                      />
                    </Form.Group>
                  </Col>

                  <Col>
                    <Form.Group className="mb-3" controlId="showtimeEndTime">
                      <Form.Label>Thời gian kết thúc</Form.Label>
                      <Form.Control
                        type="time"
                        required
                        name="endTime"
                        value={showtime.endTime}
                        onChange={(e) => onShowtimeChange(showtimeIdx, e)}
                        disabled={isSubmitting}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col>
                    <Form.Group
                      className="mb-3"
                      controlId="showtimeLocationName"
                    >
                      <Form.Label>Tên địa điểm</Form.Label>
                      <Form.Control
                        required
                        name="locationName"
                        value={showtime.locationName}
                        onChange={(e) => onShowtimeChange(showtimeIdx, e)}
                        disabled={isSubmitting}
                      />
                    </Form.Group>
                  </Col>

                  <Col>
                    <Form.Group className="mb-3" controlId="showtimeBasePrice">
                      <Form.Label>Giá cơ bản</Form.Label>
                      <Form.Control
                        type="number"
                        min="1"
                        required
                        name="basePrice"
                        value={showtime.basePrice}
                        onChange={(e) => onShowtimeChange(showtimeIdx, e)}
                        disabled={isSubmitting}
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <hr className="my-4 border-secondary-subtle border-2" />

                {/* Ticket Types List */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5>Danh sách loại vé</h5>
                  <Button
                    className="mb-3 d-flex align-items-center"
                    onClick={() => {
                      setShowModal(true);
                      setSelectedShowtimeIdx(showtimeIdx);
                    }}
                    disabled={isSubmitting}
                  >
                    <CirclePlus size={20} className="me-2" />
                    Thêm loại vé
                  </Button>
                </div>

                {showtime.ticketTypes.length > 0 && (
                  <div className="ticket-type-list p-3 mb-3">
                    {showtime.ticketTypes.map((ticketType, ticketTypeIdx) => (
                      <>
                        <div
                          className="ticket-type-item p-3 mb-3"
                          key={ticketTypeIdx}
                        >
                          <Row>
                            <Col>
                              <p>
                                <strong>Loại vé: </strong>
                                {ticketType.name}
                              </p>
                            </Col>
                            <Col>
                              <p>
                                <strong>Giá: </strong>
                                {ticketType.price}
                              </p>
                            </Col>
                            <Col>
                              <p>
                                <strong>Sức chứa: </strong>
                                {ticketType.totalCapacity}
                              </p>
                            </Col>
                            <Col
                              className="d-flex justify-content-end cursor-pointer position-relative"
                              style={{
                                padding: 0,
                                marginTop: "-0.8rem",
                                marginRight: "-1rem",
                              }}
                            >
                              <Button
                                variant="link"
                                style={{
                                  color: "black",
                                }}
                                onClick={() => {
                                  setShowAction(!showAction);
                                  setShowActionIdx(ticketTypeIdx);
                                }}
                                disabled={isSubmitting}
                              >
                                <EllipsisVertical size={23} />
                              </Button>
                              {showAction &&
                                showActionIdx === ticketTypeIdx && (
                                  <div className="action-menu">
                                    <button
                                      className="edit-action action-btn d-flex align-items-center"
                                      onClick={() =>
                                        handleEditTicketType(
                                          showtimeIdx,
                                          ticketTypeIdx,
                                        )
                                      }
                                      type="button"
                                      disabled={isSubmitting}
                                    >
                                      <SquarePen size={10} strokeWidth={3} />
                                      Chỉnh sửa
                                    </button>
                                    <hr className="my-0" />
                                    <button
                                      className="delete-action action-btn d-flex align-items-center"
                                      onClick={() => {
                                        onRemoveTicketType(
                                          showtimeIdx,
                                          ticketTypeIdx,
                                        );
                                        setShowAction(false);
                                      }}
                                      type="button"
                                      disabled={isSubmitting}
                                    >
                                      <Trash size={10} strokeWidth={3} />
                                      Xoá
                                    </button>
                                  </div>
                                )}
                            </Col>
                          </Row>
                          <p>
                            <strong>Mô tả: </strong>
                            {ticketType.description}
                          </p>
                        </div>
                      </>
                    ))}
                  </div>
                )}
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </>
      ))}
    </>
  );
};
