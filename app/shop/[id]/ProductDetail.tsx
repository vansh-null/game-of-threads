"use client";
import Image from "next/image";
import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";
import Link from "next/link";

export default function ProductDetail({ product }: { product: any }) {
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [mainImg, setMainImg] = useState(product.images?.[0] || "");
  const addItem = useCartStore((s) => s.addItem);

  const handleAdd = () => {
    if (!selectedSize) return toast.error("Please select a size");
    if (product.colors?.length > 0 && !selectedColor)
      return toast.error("Please select a colour");
    addItem(product, selectedSize, selectedColor || "default");
    toast.success("Added to cart!");
  };

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "3rem 1.5rem" }}>
      <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 32 }}>
        <Link
          href="/"
          style={{ color: "var(--text-muted)", textDecoration: "none" }}
        >
          Home
        </Link>
        {" / "}
        <Link
          href="/shop"
          style={{ color: "var(--text-muted)", textDecoration: "none" }}
        >
          Shop
        </Link>
        {" / "}
        {product.name}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 60,
        }}
      >
        {/* Images */}
        <div>
          <div
            style={{
              position: "relative",
              aspectRatio: "3/4",
              background: "var(--cream2)",
              marginBottom: 12,
              overflow: "hidden",
            }}
          >
            {mainImg && mainImg.startsWith("http") && (
              <Image
                src={mainImg}
                alt={product.name}
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 768px) 100vw, 600px"
              />
            )}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {product.images
              ?.filter((img: string) => img.startsWith("http"))
              .map((img: string, i: number) => (
                <div
                  key={i}
                  onClick={() => setMainImg(img)}
                  style={{
                    width: 70,
                    height: 90,
                    position: "relative",
                    cursor: "pointer",
                    overflow: "hidden",
                    border:
                      mainImg === img
                        ? "2px solid var(--dark)"
                        : "2px solid transparent",
                    flexShrink: 0,
                  }}
                >
                  <Image
                    src={img}
                    alt=""
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="70px"
                  />
                </div>
              ))}
          </div>
        </div>

        {/* Info */}
        <div style={{ padding: "1rem 0" }}>
          <p
            style={{
              fontSize: 11,
              letterSpacing: 3,
              color: "var(--gold)",
              textTransform: "uppercase",
              marginBottom: 10,
              fontFamily: "Cinzel, serif",
            }}
          >
            {product.category}
          </p>
          <h1
            style={{
              fontFamily: "Cinzel, serif",
              fontSize: "2rem",
              fontWeight: 600,
              marginBottom: 16,
              lineHeight: 1.2,
            }}
          >
            {product.name}
          </h1>
          <div
            style={{
              display: "flex",
              gap: 12,
              alignItems: "baseline",
              marginBottom: 24,
            }}
          >
            <span style={{ fontSize: 26, fontWeight: 700 }}>
              ₹{product.price}
            </span>
            {product.original_price && (
              <span
                style={{
                  fontSize: 16,
                  color: "var(--text-muted)",
                  textDecoration: "line-through",
                }}
              >
                ₹{product.original_price}
              </span>
            )}
            {product.original_price && (
              <span
                style={{
                  fontSize: 13,
                  color: "var(--red-got)",
                  fontWeight: 600,
                }}
              >
                {Math.round(
                  ((product.original_price - product.price) /
                    product.original_price) *
                    100,
                )}
                % OFF
              </span>
            )}
          </div>

          <div style={{ height: 1, background: "#e5e5e5", marginBottom: 28 }} />

          {/* Size */}
          <div style={{ marginBottom: 24 }}>
            <p
              style={{
                fontSize: 12,
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 12,
                fontWeight: 600,
              }}
            >
              Size
            </p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {product.sizes?.map((s: string) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  style={{
                    width: 44,
                    height: 44,
                    border: "1px solid",
                    borderColor: selectedSize === s ? "var(--dark)" : "#ccc",
                    background:
                      selectedSize === s ? "var(--dark)" : "transparent",
                    color: selectedSize === s ? "var(--gold)" : "var(--dark)",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "Cinzel, serif",
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          {product.colors?.length > 0 && (
            <div style={{ marginBottom: 28 }}>
              <p
                style={{
                  fontSize: 12,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  marginBottom: 12,
                  fontWeight: 600,
                }}
              >
                Colour:{" "}
                <span style={{ fontWeight: 400, letterSpacing: 0 }}>
                  {selectedColor}
                </span>
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {product.colors.map((c: string) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    style={{
                      padding: "8px 16px",
                      border: "1px solid",
                      fontSize: 12,
                      cursor: "pointer",
                      borderColor: selectedColor === c ? "var(--dark)" : "#ccc",
                      background:
                        selectedColor === c ? "var(--dark)" : "transparent",
                      color:
                        selectedColor === c ? "var(--gold)" : "var(--dark)",
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleAdd}
            className="btn-primary"
            style={{
              width: "100%",
              textAlign: "center",
              marginBottom: 12,
              fontSize: 13,
            }}
          >
            Add to Cart
          </button>
          <Link
            href="/cart"
            className="btn-outline"
            style={{
              width: "100%",
              textAlign: "center",
              display: "block",
              boxSizing: "border-box",
            }}
          >
            View Cart
          </Link>

          {product.description && (
            <div style={{ marginTop: 32 }}>
              <div
                style={{ height: 1, background: "#e5e5e5", marginBottom: 24 }}
              />
              <p
                style={{
                  fontSize: 12,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  marginBottom: 10,
                  fontWeight: 600,
                }}
              >
                Description
              </p>
              <p style={{ fontSize: 14, lineHeight: 1.9, color: "#555" }}>
                {product.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
