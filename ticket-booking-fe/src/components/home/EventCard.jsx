import React from "react";
import { Calendar, MapPin, Ticket } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./EventCard.css";
import { formatDateTime } from "../../utils/FortmatDateTime";

const CATEGORY_NAMES = {
  MUSIC: "Âm nhạc",
  STAGE: "Sân khấu",
  MOVIE: "Điện ảnh",
  SPORTS: "Thể thao",
  WORKSHOP: "Hội thảo",
};

export const EventCard = ({ event }) => {
  const navigate = useNavigate();

  const { id, title, posterUrl, category, cityName, startDate } = event;

  const handleCardClick = () => {
    navigate(`/events/${id}`);
  };

  return (
    <div className="event-card" onClick={handleCardClick}>
      <div className="event-card-media">
        <img
          src={
            posterUrl ||
            "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80"
          }
          alt={title}
          className="event-card-img"
          loading="lazy"
        />
        <span className="event-category-badge">
          {CATEGORY_NAMES[category] || category}
        </span>
      </div>

      <div className="event-card-body">
        <div className="event-date-row">
          <Calendar size={14} className="event-icon" />
          <span>{formatDateTime(startDate)}</span>
        </div>

        <h3 className="event-title" title={title}>
          {title}
        </h3>

        <div className="event-location-row text-truncate">
          <MapPin size={14} className="event-icon" />
          <span>{cityName ? cityName : ""}</span>
        </div>

        <div className="event-card-footer">
          <button
            type="button"
            className="event-buy-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleCardClick();
            }}
          >
            <Ticket size={15} />
            <span>Mua vé</span>
          </button>
        </div>
      </div>
    </div>
  );
};
