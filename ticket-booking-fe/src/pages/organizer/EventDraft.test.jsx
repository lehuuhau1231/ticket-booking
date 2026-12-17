import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { EventDraft } from "./EventDraft";
import { eventApi } from "../../api/eventApi";

jest.mock(
  "react-router-dom",
  () => ({
    useLocation: jest.fn(),
    useNavigate: jest.fn(),
    useParams: jest.fn(),
  }),
  { virtual: true },
);

jest.mock("../../api/eventApi", () => ({
  eventApi: {
    getEventById: jest.fn(),
  },
}));

const mockDraftEvent = {
  id: 42,
  title: "Đêm nhạc Acoustic Mùa Đông",
  category: "MUSIC",
  startDate: "2026-12-24T19:00:00",
  durationMinutes: 120,
  city: "Hồ Chí Minh",
  locationName: "Nhà hát Hòa Bình",
  description: "Chương trình âm nhạc cuối năm.",
  showtimes: [
    {
      id: 1,
      locationName: "Phòng hòa nhạc A",
      startTime: "19:00",
      endTime: "21:00",
      basePrice: 300000,
      ticketTypes: [
        {
          id: 10,
          name: "VIP",
          price: 500000,
          capacity: 50,
          description: "Khu vực gần sân khấu",
        },
      ],
    },
  ],
};

describe("EventDraft", () => {
  const mockNavigate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    useNavigate.mockReturnValue(mockNavigate);
    useParams.mockReturnValue({});
    useLocation.mockReturnValue({ state: null });
  });

  test("renders draft event details, showtimes, ticket types, and action buttons from router state", () => {
    useParams.mockReturnValue({ id: "42" });
    useLocation.mockReturnValue({ state: { event: mockDraftEvent } });

    render(<EventDraft />);

    expect(screen.getByText("Đêm nhạc Acoustic Mùa Đông")).toBeInTheDocument();
    expect(screen.getByText("Bản nháp")).toBeInTheDocument();
    expect(screen.getByText("Âm nhạc")).toBeInTheDocument();
    expect(screen.getByText("Phòng hòa nhạc A")).toBeInTheDocument();
    expect(screen.getByText("VIP")).toBeInTheDocument();
    expect(screen.getByText("50")).toBeInTheDocument();

    const backButton = screen.getByRole("button", {
      name: /Quay lại trang chỉnh sửa/i,
    });
    expect(backButton).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Xuất bản sự kiện/i }),
    ).toBeInTheDocument();

    fireEvent.click(backButton);
    expect(mockNavigate).toHaveBeenCalledWith("/organizer/create-event", {
      state: { event: mockDraftEvent },
    });
  });

  test("fetches draft event by ID when router state is missing on refresh", async () => {
    useParams.mockReturnValue({ id: "42" });
    useLocation.mockReturnValue({ state: null });
    eventApi.getEventById.mockResolvedValue({ result: mockDraftEvent });

    render(<EventDraft />);

    await waitFor(() => {
      expect(eventApi.getEventById).toHaveBeenCalledWith("42");
    });

    expect(
      await screen.findByText("Đêm nhạc Acoustic Mùa Đông"),
    ).toBeInTheDocument();
  });

  test("renders fallback alert when opened without state or ID", () => {
    useParams.mockReturnValue({});
    useLocation.mockReturnValue({ state: null });

    render(<EventDraft />);

    expect(screen.getByText("Không có dữ liệu bản nháp")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Quay lại trang chỉnh sửa/i }),
    ).toBeInTheDocument();
  });
});
