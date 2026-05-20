// Ảnh sản phẩm phải được lưu trong public/products.
// Muốn thay ảnh chỉ cần đặt đúng tên file bên dưới rồi reload web.

export const products = [
  {
    id: 1,
    slug: "evening-primrose-oil",
    name: "Evening Primrose Oil",
    category: "Nội tiết nữ / làm đẹp",
    shortDescription:
      "Bổ sung tinh dầu hoa anh thảo cho routine chăm sóc sắc đẹp và sự cân bằng hằng ngày.",
    benefits: ["Hỗ trợ cân bằng nội tiết", "Hỗ trợ da", "Hỗ trợ giảm khó chịu"],
    ctaText: "Tư vấn sản phẩm",
    priceLabel: "Liên hệ",
    price: "Từ 390.000đ",
    priceNote: "Giá có thể thay đổi theo thời điểm. Inbox để được báo giá chính xác.",
    // Thay ảnh sản phẩm thật tại đây: public/products/evening-primrose-oil.jpg
    image: "/products/evening-primrose-oil.jpg",
    themeColor: "#d8ad45",
    fallbackTheme: "beauty",
    mockupType: "bottle"
  },
  {
    id: 2,
    slug: "liposomal-glutathione",
    name: "Liposomal Glutathione",
    category: "Chống oxy hóa / làm đẹp",
    shortDescription:
      "Công thức liposomal dành cho người chú trọng chăm sóc vẻ sáng khỏe từ bên trong.",
    benefits: ["Hỗ trợ chống oxy hóa", "Hỗ trợ bảo vệ tế bào", "Hỗ trợ thanh lọc cơ thể"],
    ctaText: "Tư vấn qua Zalo",
    priceLabel: "Liên hệ",
    price: "Từ 890.000đ",
    priceNote: "Giá có thể thay đổi theo thời điểm. Inbox để được báo giá chính xác.",
    // Thay ảnh sản phẩm thật tại đây: public/products/liposomal-glutathione.jpg
    image: "/products/liposomal-glutathione.jpg",
    themeColor: "#f4df9b",
    fallbackTheme: "detox",
    mockupType: "dropper"
  },
  {
    id: 3,
    slug: "dong-trung-ha-thao-nghe",
    name: "Đông Trùng Hạ Thảo & Nghệ Hàn Quốc",
    category: "Hỗ trợ gan",
    shortDescription:
      "Kết hợp thành phần thảo mộc chọn lọc cho nhu cầu chăm sóc gan và sức khỏe tổng thể.",
    benefits: ["Hỗ trợ bảo vệ gan", "Hỗ trợ thanh lọc", "Hỗ trợ tăng cường chức năng gan"],
    ctaText: "Đặt hàng qua Zalo",
    priceLabel: "Liên hệ",
    price: "Từ 690.000đ",
    priceNote: "Giá có thể thay đổi theo thời điểm. Inbox để được báo giá chính xác.",
    // Thay ảnh sản phẩm thật tại đây: public/products/dong-trung-ha-thao-nghe.jpg
    image: "/products/dong-trung-ha-thao-nghe.jpg",
    themeColor: "#c7902f",
    fallbackTheme: "herbal",
    mockupType: "box"
  },
  {
    id: 4,
    slug: "omega-3",
    name: "Omega 3 EPA/DHA",
    category: "Tim mạch / trí não",
    shortDescription:
      "Bổ sung EPA/DHA cho người muốn duy trì chế độ dinh dưỡng cân bằng và lối sống năng động.",
    benefits: ["Hỗ trợ tim mạch", "Hỗ trợ não bộ", "Hỗ trợ thị lực"],
    ctaText: "Tư vấn sản phẩm",
    priceLabel: "Liên hệ",
    price: "Từ 490.000đ",
    priceNote: "Giá có thể thay đổi theo thời điểm. Inbox để được báo giá chính xác.",
    // Thay ảnh sản phẩm thật tại đây: public/products/omega-3.jpg
    image: "/products/omega-3.jpg",
    themeColor: "#d6b35f",
    fallbackTheme: "heart",
    mockupType: "bottle"
  },
  {
    id: 5,
    slug: "vitamin-d3",
    name: "Vitamin D3",
    category: "Xương / miễn dịch",
    shortDescription:
      "Bổ sung Vitamin D3 cho người ít tiếp xúc nắng hoặc cần chăm sóc xương và miễn dịch.",
    benefits: ["Hỗ trợ hấp thu canxi", "Hỗ trợ xương", "Hỗ trợ miễn dịch"],
    ctaText: "Tư vấn qua Zalo",
    priceLabel: "Liên hệ",
    price: "Từ 260.000đ",
    priceNote: "Giá có thể thay đổi theo thời điểm. Inbox để được báo giá chính xác.",
    // Thay ảnh sản phẩm thật tại đây: public/products/vitamin-d3.jpg
    image: "/products/vitamin-d3.jpg",
    themeColor: "#f0c866",
    fallbackTheme: "sun",
    mockupType: "dropper"
  },
  {
    id: 6,
    slug: "multi-vitamin",
    name: "Multi Vitamin",
    category: "Vitamin tổng hợp",
    shortDescription:
      "Bổ sung vitamin và khoáng chất thiết yếu cho người bận rộn cần routine đơn giản.",
    benefits: ["Bổ sung vitamin & khoáng chất", "Hỗ trợ năng lượng", "Hỗ trợ sức khỏe toàn diện"],
    ctaText: "Tư vấn sản phẩm",
    priceLabel: "Liên hệ",
    price: "Từ 680.000đ",
    priceNote: "Giá có thể thay đổi theo thời điểm. Inbox để được báo giá chính xác.",
    // Thay ảnh sản phẩm thật tại đây: public/products/multi-vitamin.jpg
    image: "/products/multi-vitamin.jpg",
    themeColor: "#e2b957",
    fallbackTheme: "energy",
    mockupType: "box"
  },
  {
    id: 7,
    slug: "immune-support",
    name: "Immune Support",
    category: "Tăng đề kháng",
    shortDescription:
      "Công thức bổ sung dành cho nhu cầu chăm sóc miễn dịch và duy trì thể trạng ổn định.",
    benefits: ["Hỗ trợ miễn dịch", "Hỗ trợ bảo vệ cơ thể", "Hỗ trợ giảm mệt mỏi"],
    ctaText: "Đặt hàng qua Zalo",
    priceLabel: "Liên hệ",
    price: "Từ 550.000đ",
    priceNote: "Giá có thể thay đổi theo thời điểm. Inbox để được báo giá chính xác.",
    // Thay ảnh sản phẩm thật tại đây: public/products/immune-support.jpg
    image: "/products/immune-support.jpg",
    themeColor: "#b8d46b",
    fallbackTheme: "immune",
    mockupType: "bottle"
  },
  {
    id: 8,
    slug: "collagen-beauty",
    name: "Collagen Beauty",
    category: "Làm đẹp",
    shortDescription:
      "Bổ sung collagen cho người quan tâm đến làn da, độ đàn hồi và routine chăm sóc sắc đẹp.",
    benefits: ["Hỗ trợ làn da", "Hỗ trợ độ đàn hồi", "Hỗ trợ chăm sóc sắc đẹp"],
    ctaText: "Tư vấn qua Zalo",
    priceLabel: "Liên hệ",
    price: "Từ 650.000đ",
    priceNote: "Giá có thể thay đổi theo thời điểm. Inbox để được báo giá chính xác.",
    // Thay ảnh sản phẩm thật tại đây: public/products/collagen-beauty.jpg
    image: "/products/collagen-beauty.jpg",
    themeColor: "#f3c7a7",
    fallbackTheme: "collagen",
    mockupType: "pouch"
  },
  {
    id: 9,
    slug: "gh-creation-ex-plus",
    name: "GH Creation EX+",
    category: "Hỗ trợ phát triển",
    shortDescription:
      "Gợi ý bổ sung dinh dưỡng cho nhu cầu chăm sóc phát triển thể chất và sức khỏe tổng thể.",
    benefits: ["Hỗ trợ dinh dưỡng", "Hỗ trợ phát triển thể chất", "Hỗ trợ sức khỏe tổng thể"],
    ctaText: "Tư vấn sản phẩm",
    priceLabel: "Liên hệ",
    price: "Từ 990.000đ",
    priceNote: "Giá có thể thay đổi theo thời điểm. Inbox để được báo giá chính xác.",
    // Thay ảnh sản phẩm thật tại đây: public/products/gh-creation-ex-plus.jpg
    image: "/products/gh-creation-ex-plus.jpg",
    themeColor: "#c9b070",
    fallbackTheme: "growth",
    mockupType: "box"
  },
  {
    id: 10,
    slug: "cao-gam",
    name: "Cao Gắm",
    category: "Xương khớp",
    shortDescription:
      "Sản phẩm bổ sung cho người muốn chăm sóc xương khớp, vận động và thể trạng hằng ngày.",
    benefits: ["Hỗ trợ xương khớp", "Hỗ trợ vận động", "Hỗ trợ chăm sóc cơ thể"],
    ctaText: "Đặt hàng qua Zalo",
    priceLabel: "Liên hệ",
    price: "Từ 490.000đ",
    priceNote: "Giá có thể thay đổi theo thời điểm. Inbox để được báo giá chính xác.",
    // Thay ảnh sản phẩm thật tại đây: public/products/cao-gam.jpg
    image: "/products/cao-gam.jpg",
    themeColor: "#a67c38",
    fallbackTheme: "joint",
    mockupType: "jar"
  },
  {
    id: 11,
    slug: "kem-dha",
    name: "Kẽm DHA",
    category: "Trẻ em / trí não",
    shortDescription:
      "Bổ sung vi chất cho trẻ trong routine dinh dưỡng, trí não và đề kháng theo nhu cầu.",
    benefits: ["Hỗ trợ bổ sung vi chất", "Hỗ trợ phát triển não bộ", "Hỗ trợ đề kháng"],
    ctaText: "Tư vấn qua Zalo",
    priceLabel: "Liên hệ",
    price: "Từ 390.000đ",
    priceNote: "Giá có thể thay đổi theo thời điểm. Inbox để được báo giá chính xác.",
    // Thay ảnh sản phẩm thật tại đây: public/products/kem-dha.jpg
    image: "/products/kem-dha.jpg",
    themeColor: "#78b9a6",
    fallbackTheme: "kids",
    mockupType: "bottle"
  }
];
