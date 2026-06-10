"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";

interface Product {
  id: number;
  name: string;
  price: string;
  status: string;
  imgUrl: string;
}

export default function Home() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [expandedReview, setExpandedReview] = useState<number | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [activeTab, setActiveTab] = useState<string>("DETAILS");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_WC_URL;
    const key = process.env.NEXT_PUBLIC_WC_KEY;
    const secret = process.env.NEXT_PUBLIC_WC_SECRET;

    fetch(`${url}/wp-json/wc/v3/products?per_page=100&consumer_key=${key}&consumer_secret=${secret}`)
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((p: any) => ({
          id: p.id,
          name: p.name,
          price: p.price ? p.price + "€" : "—",
          status: p.stock_status === "instock" ? "READY" : "AGOTADO",
          imgUrl: p.images?.[0]?.src || "",
        }));
        setProducts(formatted);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!selectedProduct) {
      const tl = gsap.timeline();
      tl.from(navRef.current, { y: -20, opacity: 0, duration: 1, ease: "power3.out" })
        .from(titleRef.current, { y: 60, opacity: 0, duration: 1.4, ease: "power4.out" }, "-=0.6");
    }
  }, [selectedProduct]);

  const handleSelectProduct = (prod: Product) => {
    setSelectedProduct(prod);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const collections = [
    { id: 1, name: "NEW ARRIVALS", gridSpan: "md:col-span-2", desktopHeight: "md:h-[55vh]" },
    { id: 2, name: "ESSENTIALS", gridSpan: "md:col-span-1", desktopHeight: "md:h-[55vh]" },
    { id: 3, name: "ACCESSORIES", gridSpan: "md:col-span-3", desktopHeight: "md:h-[45vh]" },
  ];

  const lookbookReviews = [
    { id: 1, user: "ALEEEJANDRO", rating: "5.0", comment: "El brillo en persona es otro nivel, nada que ver con las fotos, y aunque no pesa nada abriga muchísimo. Se nota la calidad en los detalles, pero ojo con la talla porque viene bastante ajustada.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772820423__moclerpffer__original.jpeg" },
    { id: 2, user: "PICU", rating: "5.0", comment: "Es una auténtica bomba, con dos sprays tienes literal para todo el día y se sigue oliendo al día siguiente en la ropa.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772820881__sauvage__original.jpeg" },
    { id: 3, user: "CARMENFGZ", rating: "5.0", comment: "La cámara es una bestia, sobre todo el zoom y las fotos de noche, se nota muchísimo el salto de calidad.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772820494__17promax__original.jpeg" },
    { id: 4, user: "SALVADOROLIVARES", rating: "5.0", comment: "Queda muy fina puesta y el detalle del cocodrilo es súper discreto pero se nota la calidad.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772820949__lacostpulsera__original.jpeg" },
    { id: 5, user: "JORDI CAMUS", rating: "5.0", comment: "La calidad es una locura, la tela se siente gorda y los cordones pesan de verdad, se nota que no es un chándal barato.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772820321__synagris__original.jpeg" },
  ];

  return (
    <div className="bg-black text-white w-full min-h-screen font-sans antialiased selection:bg-white selection:text-black">
      <style dangerouslySetInnerHTML={{__html: `.scrollbar-none::-webkit-scrollbar{display:none}.scrollbar-none{-ms-overflow-style:none;scrollbar-width:none}`}} />

      <nav ref={navRef} className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 md:px-12 py-5 bg-black/50 backdrop-blur-md border-b border-neutral-900/40">
        <div onClick={() => setSelectedProduct(null)} className="text-xs md:text-sm font-bold tracking-[0.3em] cursor-pointer">CS</div>
        <div className="flex items-center gap-4 md:gap-12 text-[10px] md:text-xs tracking-[0.15em] md:tracking-[0.25em] text-neutral-400 font-medium">
          <button onClick={() => setSelectedProduct(null)} className="hover:text-white transition-colors duration-300 uppercase">SHOP</button>
          <a href="#" className="hover:text-white transition-colors duration-300">COLLECTIONS</a>
          <a href="#" className="hover:text-white transition-colors duration-300">ARCHIVE</a>
        </div>
        <div className="text-[10px] md:text-xs tracking-[0.2em] text-neutral-300 cursor-pointer hover:text-white transition-colors">CART (0)</div>
      </nav>

      {selectedProduct ? (
        <div className="pt-24 min-h-screen w-full max-w-7xl mx-auto px-4 md:px-12 pb-24">
          <button onClick={() => setSelectedProduct(null)} className="text-[10px] tracking-[0.3em] text-neutral-500 hover:text-white transition-colors mb-8 flex items-center gap-2 uppercase">[ ← Volver al archivo ]</button>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="md:col-span-7 flex flex-col gap-4 w-full">
              <div className="w-full aspect-[3/4] bg-neutral-950 border border-neutral-900 relative overflow-hidden group">
                <Image src={selectedProduct.imgUrl} alt={selectedProduct.name} fill priority className="object-cover" />
                <div className="absolute top-3 left-3 bg-black/80 border border-neutral-800 px-2 py-0.5 text-[8px] font-mono tracking-widest text-neutral-400">REF_00{selectedProduct.id} // MAIN_VIEW</div>
              </div>
            </div>
            <div className="md:col-span-5 md:sticky md:top-28 flex flex-col gap-6 w-full">
              <div className="border-b border-neutral-900 pb-5">
                <div className="flex justify-between items-start gap-4 mb-2">
                  <h1 className="text-xl md:text-2xl font-bold tracking-wider text-neutral-100 uppercase break-words max-w-[75%]">{selectedProduct.name}</h1>
                  <span className="text-lg md:text-xl font-bold font-mono tracking-tight text-white">{selectedProduct.price}</span>
                </div>
                <div className="flex items-center gap-3 mt-3 text-[9px] font-mono tracking-[0.15em]">
                  <span className="text-emerald-500 bg-emerald-950/30 border border-emerald-900/50 px-2 py-0.5 uppercase">● {selectedProduct.status}</span>
                  <span className="text-neutral-500 uppercase">TAX INCLUDED // WORLDWIDE SHIPPING</span>
                </div>
              </div>
              <div className="flex flex-col gap-2.5">
                <div className="grid grid-cols-4 gap-2 w-full">
                  {["S", "M", "L", "XL"].map((size) => (
                    <button key={size} onClick={() => setSelectedSize(size)} className={`border text-center py-3 text-xs tracking-widest font-mono transition-all duration-300 active:scale-95 ${selectedSize === size ? "bg-white text-black border-white font-bold" : "border-neutral-800 text-neutral-400 hover:border-neutral-500"}`}>{size}</button>
                  ))}
                </div>
              </div>
              <button className="w-full bg-white text-black text-xs font-bold tracking-[0.3em] uppercase py-4 transition-all duration-500 hover:bg-transparent hover:text-white border border-white active:scale-[0.98]">AÑADIR AL CARRITO // ADD TO BAG</button>
              <div className="border border-neutral-900 mt-4 bg-neutral-950/20">
                <div className="flex border-b border-neutral-900 text-[10px] tracking-widest font-mono">
                  {["DETAILS", "FIT NOTES", "SHIPPING"].map((tab) => (
                    <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-3 text-center transition-colors ${activeTab === tab ? "text-white bg-neutral-950 font-medium border-b border-white" : "text-neutral-500 hover:text-neutral-300"}`}>{tab}</button>
                  ))}
                </div>
                <div className="p-4 text-[11px] leading-relaxed text-neutral-400 font-light tracking-wide min-h-[100px]">
                  {activeTab === "DETAILS" && <p className="text-neutral-300 font-sans font-light">Pieza premium diseñada con costuras industriales reforzadas.</p>}
                  {activeTab === "FIT NOTES" && <p>Corte Oversize / Boxy fit. Si prefieres ajuste estándar, baja una talla.</p>}
                  {activeTab === "SHIPPING" && <p>Preparación en 24-48h. Envío express 3-5 días laborables con código de seguimiento.</p>}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <section className="flex h-screen w-full items-center justify-center bg-black overflow-hidden relative border-b border-neutral-900 px-4">
            <h1 ref={titleRef} className="text-white text-4xl sm:text-6xl md:text-8xl font-bold tracking-[0.12em] md:tracking-[0.25em] text-center select-none max-w-full break-words uppercase">CLEANSTORE</h1>
            <div className="absolute bottom-10 text-neutral-500 text-xs tracking-[0.3em] animate-pulse uppercase">Scroll para explorar</div>
          </section>

          <section className="py-6 md:py-20 px-4 md:px-12 max-w-7xl mx-auto bg-black">
            <h2 className="text-xs tracking-[0.4em] text-neutral-400 mb-4 uppercase font-medium">// Colecciones Seleccionadas</h2>
            <div className="flex overflow-x-auto snap-x snap-mandatory md:grid md:grid-cols-3 gap-4 w-full scrollbar-none pb-2">
              {collections.map((col) => (
                <div key={col.id} className={`relative bg-neutral-950 border border-neutral-900 overflow-hidden group cursor-pointer min-w-[75vw] md:min-w-0 snap-start flex-shrink-0 h-[12vh] ${col.gridSpan} ${col.desktopHeight} flex items-end p-4 md:p-5 transition-all duration-500 hover:border-neutral-700`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90 z-10" />
                  <div className="z-20"><p className="text-[10px] text-neutral-500 tracking-widest mb-0.5">0{col.id}</p><h3 className="text-sm md:text-2xl font-bold tracking-widest">{col.name}</h3></div>
                </div>
              ))}
            </div>
          </section>

          <section className="py-6 px-4 md:px-12 max-w-7xl mx-auto bg-black border-t border-b border-neutral-900/60 overflow-hidden">
            <h2 className="text-xs tracking-[0.4em] text-neutral-400 uppercase font-medium mb-4">// Community Lookbook</h2>
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 w-full scrollbar-none pb-2">
              {lookbookReviews.map((rev) => (
                <div key={rev.id} className="min-w-[240px] max-w-[240px] snap-center flex-shrink-0 flex flex-col group">
                  <div className="relative w-[240px] h-[300px] bg-neutral-950 border border-neutral-900 overflow-hidden">
                    <Image src={rev.imgUrl} alt={`Lookbook by ${rev.user}`} fill sizes="240px" className="object-cover" loading="lazy" />
                  </div>
                  <div className="mt-2">
                    <div className="flex justify-between text-[9px] font-mono text-neutral-500 border-b border-neutral-900/60 pb-1 mb-1">
                      <span className="text-neutral-200 font-bold">@{rev.user}</span>
                      <span>[{rev.rating}/5.0]</span>
                    </div>
                    <p className="text-[10px] text-neutral-400 font-light leading-relaxed italic line-clamp-2">"{rev.comment}"</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="py-6 md:py-16 px-4 md:px-12 max-w-7xl mx-auto bg-black">
            <h2 className="text-xs tracking-[0.4em] text-neutral-400 mb-4 uppercase font-medium">// Piezas Disponibles</h2>
            {loading ? (
              <p className="text-neutral-500 text-xs tracking-widest">Cargando productos...</p>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-6 md:gap-x-4 md:gap-y-10 w-full">
                {products.map((prod) => (
                  <div key={prod.id} onClick={() => handleSelectProduct(prod)} className="group cursor-pointer flex flex-col w-full">
                    <div className="w-full aspect-[3/4] bg-neutral-950 border border-neutral-900 relative overflow-hidden flex items-center justify-center transition-all duration-500 group-hover:border-neutral-600">
                      {prod.imgUrl && <Image src={prod.imgUrl} alt={prod.name} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />}
                      <div className="absolute top-1.5 left-1.5 bg-black/90 backdrop-blur-sm border border-neutral-900 px-1 py-0.5 z-10">
                        <span className="text-[6px] md:text-[7px] tracking-[0.25em] text-neutral-400 uppercase font-mono">{prod.status}</span>
                      </div>
                    </div>
                    <div className="mt-2 flex flex-col gap-0.5">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5">
                        <h3 className="text-[10px] md:text-xs tracking-widest font-medium text-neutral-300 group-hover:text-white transition-colors truncate max-w-full">{prod.name}</h3>
                        <span className="text-[10px] md:text-xs tracking-widest font-bold text-white">{prod.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}