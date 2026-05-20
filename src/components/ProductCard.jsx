import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import ProductImage from "./ProductImage";

const phoneHref = "tel:0395051339";
const zaloHref = "https://zalo.me/0395051339";

function ZaloIcon() {
  return <img src="/icons/zalo.svg" alt="" className="h-7 w-7 rounded-full" />;
}

function ProductCard({ product, featured = false }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-gold/20 bg-emeraldInk shadow-[0_22px_70px_rgba(0,0,0,0.24)] transition duration-300 hover:-translate-y-1 hover:border-gold/60">
      <div className={featured ? "p-3" : "p-4 pb-0"}>
        <ProductImage src={product.image} alt={product.name} product={product} />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-goldSoft">{product.category}</p>
          <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-bold text-goldSoft">
            {product.priceLabel}
          </span>
        </div>

        <h3 className="mt-3 font-display text-2xl font-semibold leading-8 text-white">{product.name}</h3>
        <p className="mt-3 text-sm leading-6 text-ivory/70">{product.shortDescription}</p>

        <ul className="mt-5 space-y-3">
          {product.benefits.map((benefit) => (
            <li key={benefit} className="flex gap-3 text-sm leading-6 text-ivory/80">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="mb-4 rounded-lg border border-gold/25 bg-emeraldDeep/50 p-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-goldSoft">Giá tham khảo</p>
            <div className="mt-2 flex flex-wrap items-end gap-2">
              <p className="font-display text-3xl font-semibold text-white">{product.price || "Liên hệ"}</p>
              {product.oldPrice ? <p className="pb-1 text-sm text-ivory/45 line-through">{product.oldPrice}</p> : null}
            </div>
            <p className="mt-2 text-xs leading-5 text-ivory/65">
              {product.priceNote || "Giá có thể thay đổi theo thời điểm. Inbox để được báo giá chính xác."}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={zaloHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-4 py-3 text-sm font-extrabold text-emeraldDeep shadow-gold transition hover:bg-goldSoft"
            >
              <ZaloIcon />
              Nhắn Zalo tư vấn
            </a>
            <a
              href={phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 px-4 py-3 text-sm font-bold text-goldSoft transition hover:bg-gold/10"
            >
              <Phone className="h-4 w-4" />
              Gọi hotline
            </a>
          </div>
          <a
            href={zaloHref}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center justify-center gap-2 text-sm font-bold text-goldSoft hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
            {product.ctaText}
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
