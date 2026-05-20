import {
  BadgeCheck,
  ClipboardCheck,
  HeartPulse,
  Mail,
  MessageCircle,
  PackageCheck,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  UserRoundCheck
} from "lucide-react";
import FloatingContactButtons from "./components/FloatingContactButtons";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

const contact = {
  hotline: "0395 051 339",
  phoneHref: "tel:0395051339",
  zalo: "0395051339",
  zaloHref: "https://zalo.me/0395051339",
  email: "songkhoemoingay.xuan@gmail.com"
};

const images = {
  hero:
    "https://images.pexels.com/photos/1857308/pexels-photo-1857308.jpeg?auto=compress&cs=tinysrgb&w=1600",
  products:
    "https://images.pexels.com/photos/17820712/pexels-photo-17820712.jpeg?auto=compress&cs=tinysrgb&w=1200",
  consultation:
    "https://images.pexels.com/photos/7582568/pexels-photo-7582568.jpeg?auto=compress&cs=tinysrgb&w=1200",
  wellness:
    "https://images.pexels.com/photos/29107434/pexels-photo-29107434.jpeg?auto=compress&cs=tinysrgb&w=1200"
};

const featuredProducts = products.slice(0, 4);

const trustBadges = [
  { icon: BadgeCheck, title: "Sản phẩm chọn lọc", text: "Ưu tiên nguồn gốc rõ ràng" },
  { icon: UserRoundCheck, title: "Tư vấn tận tâm", text: "Gợi ý theo nhu cầu cá nhân" },
  { icon: Truck, title: "Giao hàng toàn quốc", text: "Xác nhận đơn nhanh chóng" }
];

const whyChoose = [
  {
    icon: PackageCheck,
    title: "Sản phẩm chọn lọc kỹ lưỡng",
    text: "Danh mục tập trung vào các nhóm bổ sung thiết yếu, làm đẹp, miễn dịch, xương khớp và dinh dưỡng."
  },
  {
    icon: MessageCircle,
    title: "Tư vấn tận tâm",
    text: "Lắng nghe nhu cầu, thói quen sinh hoạt và mục tiêu chăm sóc trước khi gợi ý sản phẩm."
  },
  {
    icon: Truck,
    title: "Giao hàng nhanh chóng",
    text: "Hỗ trợ xác nhận đơn rõ ràng, đóng gói cẩn thận và theo dõi sau khi nhận hàng."
  },
  {
    icon: HeartPulse,
    title: "Đồng hành lâu dài",
    text: "Hỗ trợ khách hàng xây dựng routine bổ sung phù hợp, dễ duy trì và dễ điều chỉnh."
  }
];

const processSteps = [
  {
    icon: Phone,
    title: "Nhắn Zalo / gọi điện",
    text: "Liên hệ nhanh qua hotline hoặc Zalo để bắt đầu nhận tư vấn."
  },
  {
    icon: ClipboardCheck,
    title: "Tư vấn nhu cầu",
    text: "Trao đổi mục tiêu chăm sóc, độ tuổi, thói quen sinh hoạt và sản phẩm đang dùng."
  },
  {
    icon: Sparkles,
    title: "Chọn sản phẩm phù hợp",
    text: "Gợi ý sản phẩm và cách bổ sung rõ ràng, ưu tiên sự phù hợp và dễ theo dõi."
  },
  {
    icon: Truck,
    title: "Xác nhận đơn & giao hàng",
    text: "Chốt thông tin đơn hàng, địa chỉ nhận và hỗ trợ sau mua khi cần."
  }
];

const feedbacks = [
  {
    name: "Chị Minh Anh",
    role: "Khách hàng làm đẹp",
    text: "Tôi thích cách tư vấn rõ ràng, không nói quá. Xuân hỏi kỹ nhu cầu trước khi gợi ý sản phẩm nên tôi thấy dễ tin tưởng."
  },
  {
    name: "Anh Quốc Huy",
    role: "Khách hàng dinh dưỡng",
    text: "Danh mục sản phẩm dễ hiểu. Tôi đặt qua Zalo nhanh và được nhắc cách theo dõi routine sau khi nhận hàng."
  },
  {
    name: "Chị Thanh Hương",
    role: "Khách hàng chăm sóc gia đình",
    text: "Tư vấn nhẹ nhàng, phù hợp cho người mới tìm hiểu thực phẩm bổ sung. Hướng dẫn cách dùng và lưu ý rất rõ."
  },
  {
    name: "Anh Minh Quân",
    role: "Khách hàng bận rộn",
    text: "Tôi cần lựa chọn đơn giản để duy trì hằng ngày. Xuân gợi ý vừa đủ, không khiến tôi cảm thấy bị mua quá nhiều."
  }
];

const faqs = [
  {
    question: "Sản phẩm có phải là thuốc không?",
    answer:
      "Không. Đây là thực phẩm bổ sung hoặc sản phẩm hỗ trợ chăm sóc sức khỏe. Bạn nên đọc kỹ nhãn sản phẩm và dùng theo hướng dẫn."
  },
  {
    question: "Bao lâu nhận được hàng?",
    answer:
      "Thời gian nhận hàng tùy khu vực. Sau khi xác nhận đơn, Xuân sẽ báo thông tin giao hàng cụ thể qua Zalo hoặc điện thoại."
  },
  {
    question: "Có được tư vấn trước khi mua không?",
    answer:
      "Có. Bạn có thể nhắn Zalo hoặc gọi hotline để được tư vấn nhu cầu trước khi chọn sản phẩm."
  },
  {
    question: "Làm sao để đặt hàng nhanh?",
    answer:
      "Bạn bấm nút Nhắn Zalo hoặc Gọi hotline trên website, gửi tên sản phẩm quan tâm và thông tin nhận hàng để được hỗ trợ."
  }
];

function ZaloIcon() {
  return <img src="/icons/zalo.svg" alt="" className="h-7 w-7 rounded-full" />;
}

function SectionIntro({ eyebrow, title, description, dark = false }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-gold">{eyebrow}</p>
      <h2 className={`mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl ${dark ? "text-white" : "text-emeraldDeep"}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 text-base leading-7 md:text-lg ${dark ? "text-ivory/70" : "text-emeraldDeep/70"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

function PrimaryActions({ compact = false }) {
  return (
    <div className={`flex flex-col gap-3 ${compact ? "" : "sm:flex-row"}`}>
      <a
        href={contact.phoneHref}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-extrabold text-emeraldDeep shadow-gold transition hover:bg-goldSoft"
      >
        <Phone className="h-4 w-4" />
        Gọi hotline
      </a>
      <a
        href={contact.zaloHref}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/70 bg-emeraldDeep/40 px-6 py-3 text-sm font-extrabold text-goldSoft backdrop-blur transition hover:bg-gold/10"
      >
        <ZaloIcon />
        Nhắn Zalo
      </a>
    </div>
  );
}

function App() {
  return (
    <main className="min-h-screen bg-emeraldDeep text-ivory">
      <header className="sticky top-0 z-50 border-b border-gold/20 bg-emeraldDeep/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-6 md:py-4">
          <a href="#home" className="font-display text-base font-semibold leading-tight text-goldSoft md:text-2xl">
            Sống Khỏe Mỗi Ngày cùng Xuân
          </a>
          <div className="hidden items-center gap-6 text-sm text-ivory/80 lg:flex">
            <a href="#featured" className="hover:text-goldSoft">Nổi bật</a>
            <a href="#products" className="hover:text-goldSoft">Sản phẩm</a>
            <a href="#why" className="hover:text-goldSoft">Lý do chọn</a>
            <a href="#faq" className="hover:text-goldSoft">FAQ</a>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={contact.phoneHref}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold text-emeraldDeep shadow-gold md:h-auto md:w-auto md:gap-2 md:px-4 md:py-2 md:text-sm md:font-extrabold"
              aria-label="Gọi hotline"
            >
              <Phone className="h-4 w-4" />
              <span className="hidden md:inline">Gọi hotline</span>
            </a>
            <a
              href={contact.zaloHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-emeraldInk text-goldSoft md:h-auto md:w-auto md:gap-2 md:px-4 md:py-2 md:text-sm md:font-extrabold"
              aria-label="Nhắn Zalo"
            >
              <ZaloIcon />
              <span className="hidden md:inline">Nhắn Zalo</span>
            </a>
          </div>
        </nav>
      </header>

      <section id="home" className="relative overflow-hidden">
        <img src={images.hero} alt="Lifestyle wellness chuyên nghiệp" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-emeraldDeep/95 via-emeraldDeep/90 to-emeraldDeep md:bg-gradient-to-r md:from-emeraldDeep md:via-emeraldDeep/90 md:to-emeraldDeep/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(216,173,69,0.32),transparent_26%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 pb-14 pt-12 md:grid-cols-[1fr_0.9fr] md:items-center md:px-6 md:pb-24 md:pt-24">
          <div>
            <p className="inline-flex rounded-full border border-gold/50 bg-emeraldDeep/40 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.22em] text-goldSoft backdrop-blur">
              Luxury health brand
            </p>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-white md:text-7xl">
              Thực phẩm bổ sung chọn lọc, tư vấn kỹ trước khi mua.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-ivory/80 md:text-lg md:leading-8">
              Sống Khỏe Mỗi Ngày cùng Xuân đồng hành cùng bạn trong routine chăm sóc sắc đẹp,
              miễn dịch, dinh dưỡng và sức khỏe hằng ngày với cách tư vấn rõ ràng, dễ theo dõi.
            </p>
            <div className="mt-7">
              <PrimaryActions />
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {trustBadges.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-lg border border-gold/25 bg-emeraldDeep/60 p-4 backdrop-blur">
                    <Icon className="h-5 w-5 text-gold" />
                    <p className="mt-3 font-semibold text-white">{item.title}</p>
                    <p className="mt-1 text-sm leading-5 text-ivory/70">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-gold/40 bg-ivory/95 p-3 text-emeraldDeep shadow-gold md:p-5">
            <img src={images.products} alt="Vitamin và sản phẩm bổ sung trên nền xanh" className="h-60 w-full rounded-md object-cover md:h-80" />
            <div className="grid grid-cols-3 gap-3 px-2 py-5 text-center">
              <div>
                <p className="font-display text-3xl text-emeraldDeep">12</p>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emeraldDeep/60">Sản phẩm</p>
              </div>
              <div>
                <p className="font-display text-3xl text-emeraldDeep">1:1</p>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emeraldDeep/60">Tư vấn</p>
              </div>
              <div>
                <p className="font-display text-3xl text-emeraldDeep">24h</p>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emeraldDeep/60">Hỗ trợ</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="featured" className="bg-ivory py-16 text-emeraldDeep md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionIntro
            eyebrow="Sản phẩm nổi bật"
            title="Những lựa chọn được quan tâm nhiều trong routine hằng ngày."
            description="Mỗi sản phẩm đều có nút tư vấn nhanh để hỏi thêm về nhu cầu, cách bổ sung và thông tin đặt hàng."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} featured />
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="bg-emeraldDeep py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionIntro
            eyebrow="Tất cả sản phẩm"
            title="Danh mục đầy đủ, dễ thay ảnh thật khi có sẵn."
            description="Ảnh sản phẩm lấy từ public/products/. Nếu file chưa có hoặc ảnh lỗi, giao diện tự chuyển sang mockup cao cấp."
            dark
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="bg-[#08372f] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-gold">Vì sao chọn chúng tôi?</p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-white md:text-5xl">
                Tư vấn có trách nhiệm, sản phẩm được trình bày minh bạch.
              </h2>
              <p className="mt-5 text-lg leading-8 text-ivory/70">
                Website được tối ưu để khách hàng xem nhanh trên điện thoại, chọn sản phẩm và liên hệ ngay
                qua Zalo hoặc hotline khi cần tư vấn.
              </p>
              <img src={images.wellness} alt="Không gian wellness xanh và tinh tế" className="mt-8 h-72 w-full rounded-lg object-cover shadow-gold" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {whyChoose.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-lg border border-gold/20 bg-emeraldDeep/70 p-5">
                    <Icon className="h-7 w-7 text-gold" />
                    <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-3 leading-7 text-ivory/70">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 text-emeraldDeep md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionIntro
            eyebrow="Quy trình tư vấn"
            title="Từ nhu cầu đến đơn hàng chỉ trong vài bước rõ ràng."
            description="Quy trình ngắn gọn, phù hợp cho khách cần tư vấn nhanh trước khi quyết định."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative rounded-lg border border-gold/30 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-4xl text-gold">0{index + 1}</span>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emeraldDeep text-goldSoft">
                      <Icon className="h-6 w-6" />
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-3 leading-7 text-emeraldDeep/70">{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-emeraldDeep py-16 md:py-20">
        <img src={images.consultation} alt="Tư vấn wellness chuyên nghiệp" className="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-emeraldDeep/80" />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-[1fr_auto] md:items-center md:px-6">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-gold">Cần tư vấn nhanh?</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-white md:text-5xl">
              Gửi tên sản phẩm bạn quan tâm, Xuân sẽ hỗ trợ chọn lựa phù hợp.
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-ivory/70">
              Có thể hỏi về nhóm sản phẩm, cách bổ sung theo nhãn, thời điểm dùng và thông tin giao hàng.
            </p>
          </div>
          <PrimaryActions compact />
        </div>
      </section>

      <section className="bg-ivory py-16 text-emeraldDeep md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionIntro
            eyebrow="Feedback khách hàng"
            title="Phản hồi mô phỏng theo trải nghiệm tư vấn thực tế."
            description="Nội dung tập trung vào sự rõ ràng, hỗ trợ và quá trình chọn sản phẩm, không phóng đại hiệu quả."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {feedbacks.map((feedback) => (
              <figure key={feedback.name} className="rounded-lg border border-gold/30 bg-white p-6 shadow-sm">
                <div className="flex gap-1 text-gold">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-5 leading-7 text-emeraldDeep/80">“{feedback.text}”</blockquote>
                <figcaption className="mt-5">
                  <p className="font-semibold">{feedback.name}</p>
                  <p className="mt-1 text-sm text-emeraldDeep/60">{feedback.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-[#08372f] py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <SectionIntro
            eyebrow="FAQ"
            title="Câu hỏi thường gặp trước khi đặt hàng."
            description="Bạn có thể nhắn Zalo nếu cần tư vấn kỹ hơn cho nhu cầu cá nhân."
            dark
          />
          <div className="mt-10 grid gap-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-lg border border-gold/20 bg-emeraldDeep/70 p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-goldSoft">
                  {faq.question}
                  <ShieldCheck className="h-5 w-5 shrink-0 text-gold" />
                </summary>
                <p className="mt-4 leading-7 text-ivory/75">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gold/20 bg-emeraldDeep px-4 py-10 text-sm text-ivory/70 md:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-start">
          <div>
            <p className="font-display text-3xl text-goldSoft">Sống Khỏe Mỗi Ngày cùng Xuân</p>
            <p className="mt-4 max-w-3xl leading-7">
              Landing page tư vấn thực phẩm bổ sung, tối ưu để khách hàng xem sản phẩm, hỏi thông tin
              và đặt hàng nhanh qua Zalo hoặc hotline.
            </p>
            <p className="mt-5 rounded-lg border border-gold/25 bg-gold/10 p-4 font-semibold leading-6 text-goldSoft">
              Sản phẩm không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh.
            </p>
          </div>
          <div className="rounded-lg border border-gold/25 bg-emeraldInk p-5">
            <p className="font-semibold text-white">Liên hệ</p>
            <div className="mt-4 space-y-3">
              <a href={contact.phoneHref} className="flex items-center gap-3 hover:text-goldSoft">
                <Phone className="h-4 w-4 text-gold" />
                Hotline: {contact.hotline}
              </a>
              <a href={contact.zaloHref} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-goldSoft">
                <ZaloIcon />
                Zalo: {contact.zalo}
              </a>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 hover:text-goldSoft">
                <Mail className="h-4 w-4 text-gold" />
                {contact.email}
              </a>
            </div>
          </div>
        </div>
      </footer>

      <FloatingContactButtons />
    </main>
  );
}

export default App;
