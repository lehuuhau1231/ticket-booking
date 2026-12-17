export const formatPrice = (price) => {
  if (price === null || price === undefined) return "Đang cập nhật";
  return `${new Intl.NumberFormat("vi-VN").format(price)} đ`;
};
