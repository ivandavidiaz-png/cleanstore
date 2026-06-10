"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";

export interface CartItem {
  id: number;
  name: string;
  price: string;
  imgUrl: string;
  size: string;
  qty: number;
}

interface CartProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onRemove: (id: number, size: string) => void;
  onQtyChange: (id: number, size: string, delta: number) => void;
}

export default function Cart({ isOpen, items, onClose, onRemove, onQtyChange }: CartProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const total = items.reduce((acc, item) => {
    const price = parseFloat(item.price.replace("€", "").replace(",", ".")) || 0;
    return acc + price * item.qty;
  }, 0);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      gsap.set(panelRef.current, { x: "100%" });
      gsap.set(overlayRef.current, { opacity: 0, display: "block" });
      const tl = gsap.timeline();
      tl.to(overlayRef.current, { opacity: 1, duration: 0.3, ease: "power2.out" })
        .to(panelRef.current, { x: "0%", duration: 0.5, ease: "power4.out" }, "-=0.1")
        .from(contentRef.current?.children || [], {
          y: 20, opacity: 0, duration: 0.4, stagger: 0.06, ease: "power3.out"
        }, "-=0.2");
    } else {
      document.body.style.overflow = "";
      const tl = gsap.timeline();
      tl.to(panelRef.current, { x: "100%", duration: 0.4, ease: "power4.in" })
        .to(overlayRef.current, { opacity: 0, duration: 0.2, ease: "power2.in", onComplete: () => {
          gsap.set(overlayRef.current, { display: "none" });
        }}, "-=0.1");
    }
  }, [isOpen]);

  return (
    <>
      {/* OVERLAY */}
      <div
        ref={overlayRef}
        onClick={onClose}
        style={{ display: "none" }}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
      />

      {/* PANEL */}
      <div
        ref={panelRef}
        className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-black border-l border-neutral-900 z-50 flex flex-col"
        style={{ transform: "translateX(100%)" }}
      >
        {/* HEADER */}
        <div ref={contentRef} className="flex flex-col h-full">
          <div className="flex items-center justify-between px-6 py-6 border-b border-neutral-900">
            <div>
              <p className="text-[9px] tracking-[0.4em] text-neutral-500 uppercase font-mono mb-1">CLEANSTORE</p>
              <h2 className="text-sm font-bold tracking-[0.3em] uppercase">
                CARRITO
                {items.length > 0 && (
                  <span className="ml-3 text-[10px] font-mono text-neutral-400 border border-neutral-800 px-2 py-0.5">
                    {items.reduce((a, i) => a + i.qty, 0)} ITEMS
                  </span>
                )}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-neutral-500 transition-all duration-300 text-xs font-mono"
            >
              ✕
            </button>
          </div>

          {/* ITEMS */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 scrollbar-none">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center gap-4 py-20">
                <div className="w-16 h-16 border border-neutral-800 flex items-center justify-center">
                  <span className="text-neutral-600 text-2xl font-mono">0</span>
                </div>
                <p className="text-[10px] tracking-[0.3em] text-neutral-500 uppercase font-mono text-center">
                  TU CARRITO ESTÁ VACÍO
                </p>
                <button
                  onClick={onClose}
                  className="text-[9px] tracking-[0.3em] text-neutral-400 hover:text-white transition-colors uppercase font-mono border border-neutral-800 px-4 py-2 hover:border-neutral-500"
                >
                  [ EXPLORAR PIEZAS ]
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="group flex gap-4 py-4 border-b border-neutral-900/60">
                  {/* IMAGE */}
                  <div className="relative w-20 h-24 bg-neutral-950 border border-neutral-900 flex-shrink-0 overflow-hidden">
                    {item.imgUrl && (
                      <Image src={item.imgUrl} alt={item.name} fill className="object-cover" sizes="80px" />
                    )}
                  </div>

                  {/* INFO */}
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <h3 className="text-[11px] font-bold tracking-widest text-neutral-100 uppercase truncate">{item.name}</h3>
                      <p className="text-[9px] tracking-widest text-neutral-500 font-mono mt-0.5 uppercase">TALLA: {item.size}</p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      {/* QTY */}
                      <div className="flex items-center border border-neutral-800">
                        <button
                          onClick={() => onQtyChange(item.id, item.size, -1)}
                          className="w-7 h-7 text-neutral-400 hover:text-white hover:bg-neutral-900 transition-all text-xs font-mono flex items-center justify-center"
                        >
                          −
                        </button>
                        <span className="w-7 h-7 flex items-center justify-center text-[11px] font-mono text-white border-x border-neutral-800">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => onQtyChange(item.id, item.size, 1)}
                          className="w-7 h-7 text-neutral-400 hover:text-white hover:bg-neutral-900 transition-all text-xs font-mono flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-[12px] font-bold font-mono text-white">
                          {(parseFloat(item.price.replace("€","").replace(",",".")) * item.qty).toFixed(2)}€
                        </span>
                        <button
                          onClick={() => onRemove(item.id, item.size)}
                          className="text-neutral-600 hover:text-white transition-colors text-[9px] font-mono tracking-widest uppercase"
                        >
                          [ RM ]
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* FOOTER */}
          {items.length > 0 && (
            <div className="px-6 py-6 border-t border-neutral-900 space-y-4">
              {/* SUBTOTAL */}
              <div className="flex justify-between items-baseline">
                <span className="text-[9px] tracking-[0.3em] text-neutral-500 uppercase font-mono">SUBTOTAL</span>
                <span className="text-lg font-bold font-mono text-white">{total.toFixed(2)}€</span>
              </div>
              <p className="text-[8px] tracking-widest text-neutral-600 font-mono uppercase">Envío calculado en el checkout</p>

              {/* CHECKOUT BTN */}
              <button
  onClick={async () => {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });
    const { url } = await res.json();
    if (url) window.location.href = url;
  }}
  className="w-full bg-white text-black text-[10px] font-bold tracking-[0.4em] uppercase py-4 transition-all duration-500 hover:bg-transparent hover:text-white border border-white active:scale-[0.98]"
>
  FINALIZAR COMPRA
</button>

              {/* CONTINUE */}
              <button
                onClick={onClose}
                className="w-full text-[9px] tracking-[0.3em] text-neutral-500 hover:text-white transition-colors uppercase font-mono py-2"
              >
                [ SEGUIR COMPRANDO ]
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
