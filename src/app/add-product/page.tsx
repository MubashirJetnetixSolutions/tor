"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, UploadCloud, Plus, Save, Check } from "lucide-react";
import {
  TorCard,
  PrimaryPurpleButton,
  StatusPill,
  torInputClass,
} from "@/components/TorUI";

export default function AddProductPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [categories, setCategories] = useState<string[]>([""]);
  const [zeroVat, setZeroVat] = useState(false);
  const [prices, setPrices] = useState<{ currency: string; amount: string }[]>([
    { currency: "£", amount: "" },
  ]);
  const [sku, setSku] = useState("");
  const [stockQty, setStockQty] = useState("");
  const [weightUnit, setWeightUnit] = useState("KG");
  const [weightVal, setWeightVal] = useState("");
  const [deliveryCurrency, setDeliveryCurrency] = useState("£");
  const [deliveryPrice, setDeliveryPrice] = useState("");
  const [noDeliveryAddress, setNoDeliveryAddress] = useState(false);
  const [allowOutOfStock, setAllowOutOfStock] = useState("Please Select");
  const [outOfStockLimit, setOutOfStockLimit] = useState("");
  const [variations, setVariations] = useState<
    { optionName: string; options: string }[]
  >([{ optionName: "", options: "" }]);
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2400);
  };

  return (
    <form onSubmit={handleSave} className="space-y-4">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/product"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-[#141418] border border-[#24242D] text-[12px] text-[#C8C8D2] hover:text-white hover:border-[#3A3A48] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Products</span>
          </Link>
          <h1 className="text-[20px] font-medium tracking-[-0.02em] text-white">
            Add Product
          </h1>
        </div>
        <div className="flex items-center gap-2.5">
          <StatusPill status="New Draft" tone="purple" />
          <PrimaryPurpleButton
            onClick={() => {
              setSavedToast(true);
              setTimeout(() => setSavedToast(false), 2400);
            }}
            icon={
              savedToast ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )
            }
          >
            {savedToast ? "Saved!" : "Save Product"}
          </PrimaryPurpleButton>
        </div>
      </div>

      {/* 1. Product Details */}
      <TorCard className="p-5 sm:p-6 space-y-4">
        <div className="px-4 py-2.5 rounded-[10px] bg-[#16161C] border border-[#24242E]">
          <h2 className="text-[14px] font-medium text-white">Product Details</h2>
        </div>
        <p className="text-[12px] font-medium text-[#A1A1AA]">
          Enter a name and description for the product.
        </p>

        <div className="space-y-3">
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1.5">
              Title/Name
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Abercarn United Training Pack"
              className={torInputClass}
            />
          </div>
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1.5">
              Description
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description about the product"
              className={`${torInputClass} resize-y`}
            />
          </div>
        </div>
      </TorCard>

      {/* 2. Images & Video */}
      <TorCard className="p-5 sm:p-6 space-y-4">
        <div className="px-4 py-2.5 rounded-[10px] bg-[#16161C] border border-[#24242E]">
          <h2 className="text-[14px] font-medium text-white">
            Images &amp; Video
          </h2>
        </div>
        <p className="text-[12px] font-medium text-[#A1A1AA]">
          Select images for your product.
        </p>

        <div className="space-y-3">
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1.5">
              Upload New Images
            </label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Paste image URL or upload below..."
              className={torInputClass}
            />
          </div>

          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1.5">
              Description
            </label>
            <label className="flex flex-col items-center justify-center gap-2 py-10 px-4 rounded-[12px] border border-dashed border-[#2E2E3A] bg-[#141419] hover:border-[#8B5CF6] transition-colors cursor-pointer">
              <UploadCloud className="w-6 h-6 text-[#A78BFA]" />
              <span className="text-[12.5px] text-[#A1A1AA]">
                Drag &amp; drop your files or{" "}
                <span className="text-[#A78BFA] underline">browse</span>
              </span>
              <input
                type="file"
                multiple
                className="hidden"
                onChange={(e) => {
                  const files = Array.from(e.target.files || []).map(
                    (f) => f.name
                  );
                  if (files.length > 0) {
                    setUploadedFiles((prev) => [...prev, ...files]);
                  }
                }}
              />
            </label>
            {uploadedFiles.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2.5">
                {uploadedFiles.map((f, idx) => (
                  <span
                    key={`${f}-${idx}`}
                    className="px-2.5 py-1 rounded-[8px] bg-[#16161C] border border-[#252530] text-[11.5px] text-[#D4D4DC]"
                  >
                    {f}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </TorCard>

      {/* 3. Categorise Your Product */}
      <TorCard className="p-5 sm:p-6 space-y-4">
        <div className="px-4 py-2.5 rounded-[10px] bg-[#16161C] border border-[#24242E]">
          <h2 className="text-[14px] font-medium text-white">
            Categorise Your Product
          </h2>
        </div>
        <p className="text-[12px] font-medium text-[#A1A1AA]">
          Select a category for your product.
        </p>

        <div className="space-y-3">
          {categories.map((cat, idx) => (
            <div key={idx}>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1.5">
                Product Category
              </label>
              <select
                value={cat}
                onChange={(e) =>
                  setCategories((prev) =>
                    prev.map((c, i) => (i === idx ? e.target.value : c))
                  )
                }
                className={torInputClass}
              >
                <option value="">Please Select</option>
                <option value="Training">Training</option>
                <option value="Matchday">Matchday</option>
                <option value="Goalkeeper">Goalkeeper</option>
                <option value="Outerwear">Outerwear</option>
              </select>
            </div>
          ))}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setCategories((prev) => [...prev, ""])}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#17171E] border border-[#282834] text-[12px] font-medium text-white hover:border-[#8B5CF6] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#A78BFA]" />
              Add Another
            </button>
          </div>
        </div>
      </TorCard>

      {/* 4. Product Pricing */}
      <TorCard className="p-5 sm:p-6 space-y-4">
        <div className="px-4 py-2.5 rounded-[10px] bg-[#16161C] border border-[#24242E]">
          <h2 className="text-[14px] font-medium text-white">Product Pricing</h2>
        </div>
        <p className="text-[12px] font-medium text-[#A1A1AA]">
          Enter the pricing information for the product.
        </p>

        <label className="inline-flex items-center gap-2 text-[12.5px] text-[#C8C8D2] cursor-pointer">
          <span>Is this product zero-rated for VAT ?</span>
          <input
            type="checkbox"
            checked={zeroVat}
            onChange={(e) => setZeroVat(e.target.checked)}
            className="rounded border-[#2E2E3A] bg-[#141418] accent-[#8B5CF6]"
          />
          <span className="text-[#8A8A96]">Yes</span>
        </label>

        <div className="space-y-3">
          {prices.map((p, idx) => (
            <div key={idx}>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1.5">
                Price
              </label>
              <div className="flex gap-2">
                <select
                  value={p.currency}
                  onChange={(e) =>
                    setPrices((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, currency: e.target.value } : item
                      )
                    )
                  }
                  className="w-20 px-3 py-2 rounded-[10px] bg-[#141418] border border-[#24242D] text-[12.5px] text-white focus:outline-none focus:border-[#8B5CF6]"
                >
                  <option value="£">£</option>
                  <option value="$">$</option>
                  <option value="€">€</option>
                </select>
                <input
                  type="text"
                  value={p.amount}
                  onChange={(e) =>
                    setPrices((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, amount: e.target.value } : item
                      )
                    )
                  }
                  placeholder="Please select..."
                  className={torInputClass}
                />
              </div>
            </div>
          ))}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setPrices((prev) => [...prev, { currency: "£", amount: "" }])
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#17171E] border border-[#282834] text-[12px] font-medium text-white hover:border-[#8B5CF6] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#A78BFA]" />
              Add Another
            </button>
          </div>
        </div>
      </TorCard>

      {/* 5. Stock & Delivery Management */}
      <TorCard className="p-5 sm:p-6 space-y-4">
        <div className="px-4 py-2.5 rounded-[10px] bg-[#16161C] border border-[#24242E]">
          <h2 className="text-[14px] font-medium text-white">
            Stock &amp; Delivery Management
          </h2>
        </div>
        <p className="text-[12px] font-medium text-[#A1A1AA]">
          Enter your stock keeping unit information here (this is optional) and
          a weight for the product (if you are charging for delivery based on
          weight).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1.5">
              SKU (optional)
            </label>
            <input
              type="text"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              className={torInputClass}
            />
          </div>
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1.5">
              Available Stock Quantity (optional)
            </label>
            <input
              type="number"
              value={stockQty}
              onChange={(e) => setStockQty(e.target.value)}
              className={torInputClass}
            />
          </div>

          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1.5">
              Weight (optional)
            </label>
            <div className="flex gap-2">
              <select
                value={weightUnit}
                onChange={(e) => setWeightUnit(e.target.value)}
                className="w-24 px-3 py-2 rounded-[10px] bg-[#141418] border border-[#24242D] text-[12.5px] text-white focus:outline-none focus:border-[#8B5CF6]"
              >
                <option value="KG">KG</option>
                <option value="LB">LB</option>
              </select>
              <input
                type="text"
                value={weightVal}
                onChange={(e) => setWeightVal(e.target.value)}
                placeholder="Please Select..."
                className={torInputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1.5">
              Specific Delivery Price (optional)
            </label>
            <div className="flex gap-2">
              <select
                value={deliveryCurrency}
                onChange={(e) => setDeliveryCurrency(e.target.value)}
                className="w-20 px-3 py-2 rounded-[10px] bg-[#141418] border border-[#24242D] text-[12.5px] text-white focus:outline-none focus:border-[#8B5CF6]"
              >
                <option value="£">£</option>
                <option value="$">$</option>
                <option value="€">€</option>
              </select>
              <input
                type="text"
                value={deliveryPrice}
                onChange={(e) => setDeliveryPrice(e.target.value)}
                placeholder="Please Select..."
                className={torInputClass}
              />
            </div>
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-[12.5px] text-[#C8C8D2] cursor-pointer">
          <input
            type="checkbox"
            checked={noDeliveryAddress}
            onChange={(e) => setNoDeliveryAddress(e.target.checked)}
            className="rounded border-[#2E2E3A] bg-[#141418] accent-[#8B5CF6]"
          />
          <span>A delivery address is not required for this product</span>
        </label>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1.5">
              Can this product be purchased when out of stock?
            </label>
            <select
              value={allowOutOfStock}
              onChange={(e) => setAllowOutOfStock(e.target.value)}
              className={torInputClass}
            >
              <option value="Please Select">Please Select</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1.5">
              Out Of Stock Quantity Limit
            </label>
            <input
              type="number"
              value={outOfStockLimit}
              onChange={(e) => setOutOfStockLimit(e.target.value)}
              className={torInputClass}
            />
          </div>
        </div>
      </TorCard>

      {/* 6. Product Variation */}
      <TorCard className="p-5 sm:p-6 space-y-4">
        <div className="px-4 py-2.5 rounded-[10px] bg-[#16161C] border border-[#24242E]">
          <h2 className="text-[14px] font-medium text-white">
            Product Variation
          </h2>
        </div>
        <p className="text-[12px] font-medium text-[#A1A1AA]">
          Enter variation option names and available choices for this product.
        </p>

        <div className="space-y-3">
          {variations.map((v, idx) => (
            <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11.5px] text-[#8A8A96] mb-1.5">
                  Option Name
                </label>
                <select
                  value={v.optionName}
                  onChange={(e) =>
                    setVariations((prev) =>
                      prev.map((item, i) =>
                        i === idx
                          ? { ...item, optionName: e.target.value }
                          : item
                      )
                    )
                  }
                  className={torInputClass}
                >
                  <option value="">Please Select</option>
                  <option value="Size">Size</option>
                  <option value="Color">Color</option>
                  <option value="Fit">Fit</option>
                </select>
              </div>
              <div>
                <label className="block text-[11.5px] text-[#8A8A96] mb-1.5">
                  Available Options
                </label>
                <input
                  type="text"
                  value={v.options}
                  onChange={(e) =>
                    setVariations((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, options: e.target.value } : item
                      )
                    )
                  }
                  placeholder="e.g. S, M, L, XL"
                  className={torInputClass}
                />
              </div>
            </div>
          ))}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setVariations((prev) => [
                  ...prev,
                  { optionName: "", options: "" },
                ])
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#17171E] border border-[#282834] text-[12px] font-medium text-white hover:border-[#8B5CF6] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#A78BFA]" />
              Add Another
            </button>
          </div>
        </div>
      </TorCard>
    </form>
  );
}
