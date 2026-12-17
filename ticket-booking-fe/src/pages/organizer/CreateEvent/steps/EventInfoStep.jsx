import { Card, Col, Form, Modal, Row } from "react-bootstrap";
import { CitySelect } from "../../../../components/citySelect/CitySelect";
import { useState } from "react";
import { useObjectUrl } from "../../../../hooks/useObjectUrl";

export const EventInfoStep = ({
  eventFormData,
  handleEventChange,
  isSubmitting,
  categories,
  updateField,
  posterFile,
  setPosterFile,
}) => {
  const [showImageModal, setShowImageModal] = useState(false);

  const previewPoster = useObjectUrl(posterFile);

  const handleClose = () => {
    setShowImageModal(false);
  };

  const handleShow = () => {
    setShowImageModal(true);
  };

  return (
    <>
      <Card.Title className="my-2">Bước 1: Thông tin sự kiện</Card.Title>

      {/* Event name */}
      <Form.Group className="my-3" controlId="eventTitle">
        <Form.Label>Tên sự kiện</Form.Label>
        <Form.Control
          required
          name="title"
          value={eventFormData.title}
          onChange={handleEventChange}
          disabled={isSubmitting}
        />
      </Form.Group>

      {/* Event description */}
      <Form.Group className="mb-3" controlId="eventDescription">
        <Form.Label>Mô tả sự kiện</Form.Label>
        <Form.Control
          required
          name="description"
          value={eventFormData.description}
          onChange={handleEventChange}
          disabled={isSubmitting}
          as="textarea"
          rows={3}
        />
      </Form.Group>

      <Row>
        <Col>
          <Form.Group className="mb-3" controlId="eventCategory">
            <Form.Label>Thể loại</Form.Label>
            <Form.Select
              // required
              name="category"
              value={eventFormData.category}
              onChange={handleEventChange}
              disabled={isSubmitting}
            >
              <option value="">Chọn thể loại</option>
              {categories.map((category) => (
                <option key={category.code} value={category.code}>
                  {category.label}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>

        <Col>
          <Form.Group className="mb-3" controlId="eventDuration">
            <Form.Label>Thời lượng (phút)</Form.Label>
            <Form.Control
              type="number"
              min="1"
              name="durationMinutes"
              value={eventFormData.durationMinutes}
              onChange={handleEventChange}
              disabled={isSubmitting}
              required
            />
          </Form.Group>
        </Col>
      </Row>

      {/* Event location */}
      <Row>
        <Col>
          <Form.Group className="mb-3" controlId="eventLocation">
            <Form.Label>Địa điểm</Form.Label>
            <Form.Control
              required
              name="locationName"
              value={eventFormData.locationName}
              onChange={handleEventChange}
              disabled={isSubmitting}
            />
          </Form.Group>
        </Col>

        <Col>
          <Form.Group className="mb-3" controlId="eventCity">
            <Form.Label>Thành phố</Form.Label>
            <CitySelect
              value={eventFormData.cityId}
              onChange={(selectedCity) => updateField("cityId", selectedCity)}
              required
            />
          </Form.Group>
        </Col>
      </Row>

      {/* Event start date */}
      <Row>
        <Col>
          <Form.Group className="mb-3" controlId="eventStartDate">
            <Form.Label>Ngày bắt đầu</Form.Label>
            <Form.Control
              type="datetime-local"
              required
              name="startDate"
              value={eventFormData.startDate}
              onChange={handleEventChange}
              disabled={isSubmitting}
            />
          </Form.Group>
        </Col>

        <Col>
          <Form.Group className="mb-3" controlId="eventPoster">
            <Form.Label>Poster</Form.Label>
            <Form.Control
              type="file"
              name="poster"
              onChange={(e) => setPosterFile(e.target.files[0])}
              disabled={isSubmitting}
              required
            />
          </Form.Group>

          {previewPoster && (
            <img
              src={previewPoster}
              alt="poster"
              onClick={handleShow}
              style={{
                width: "200px",
                height: "200px",
                objectFit: "cover",
                cursor: "pointer",
              }}
            />
          )}
        </Col>
      </Row>

      <Modal show={showImageModal} onHide={handleClose} centered>
        <Modal.Body>
          <img
            src={previewPoster}
            alt="poster"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </Modal.Body>
      </Modal>
    </>
  );
};
