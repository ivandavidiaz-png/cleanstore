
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
 
const lookbookReviews = [
  { id: 1, user: "ALEEEJANDRO", rating: "5.0", comment: "El brillo en persona es otro nivel, nada que ver con las fotos, y aunque no pesa nada abriga muchísimo. Se nota la calidad en los detalles, pero ojo con la talla porque viene bastante ajustada; si pensáis meterle una sudadera gorda debajo, mejor pillad una talla más para no ir embutidos, por lo demás queda increíble puesta.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772820423__moclerpffer__original.jpeg" },
  { id: 2, user: "PICU", rating: "5.0", comment: "Es una auténtica bomba, con dos sprays tienes literal para todo el día y se sigue oliendo al día siguiente en la ropa. No es el típico olor fresco del Sauvage normal, este es mucho más oscuro, especiado y maduro. Cuidado con echarse de más porque inunda la habitación, pero si buscáis algo que proyecte bestial y dure una eternidad, vale cada euro.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772820881__sauvage__original.jpeg" },
  { id: 3, user: "CARMENFGZ", rating: "5.0", comment: "La cámara es una bestia, sobre todo el zoom y las fotos de noche, se nota muchísimo el salto de calidad. La batería me está durando casi dos días dándole caña, que para mí es lo mejor que tiene. Eso sí, aviso que pesa lo suyo y es gigante en la mano; si venís de un modelo normal o antiguo se os va a hacer enorme al principio, pero la pantalla es una gozada.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772820494__17promax__original.jpeg" },
  { id: 4, user: "SALVADOROLIVARES", rating: "5.0", comment: "Queda muy fina puesta y el detalle del cocodrilo es súper discreto pero se nota la calidad. El material aguanta muy bien el trote diario sin ponerse feo, que era lo que me daba miedo. Lo único, tened paciencia con el cierre porque al principio cuesta un poco abrochársela uno mismo hasta que le pillas el truco, pero por lo demás queda perfecta.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772820949__lacostpulsera__original.jpeg" },
  { id: 5, user: "JORDI CAMUS", rating: "5.0", comment: "La calidad es una locura, la tela se siente gorda y los cordones pesan de verdad, se nota que no es un chándal barato. Eso sí, aviso importante: tallan pequeño y la sudadera es bastante cortita. Si no os gusta ir muy justos o sois altos, pillad una talla más sí o sí; por lo demás, en persona gana muchísimo.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772820321__synagris__original.jpeg" },
  { id: 6, user: "ORTU33", rating: "5.0", comment: "La pantalla es inmensa, para ver series es una gozada, pero tened en cuenta que se hace difícil de usar con una mano si no las tenéis grandes. El botón de la cámara es súper útil para enfocar rápido cuando le pillas el truco, aunque al principio cuesta acostumbrarse. La batería aguanta el día entero sobrado y las fotos salen increíbles sin editar nada, sigue siendo un maquinón.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772821012__16promax__original.jpeg" },
  { id: 7, user: "ADRIANCUTANDAMU", rating: "5.0", comment: "La tela es una nube, súper gorda y suave, de las más cómodas que he probado. Eso sí, tened muchísimo cuidado con el tallaje porque vienen enormes; bajad una talla seguro (size down) a menos que queráis un fit extremadamente gigante. El único 'pero' es que al ser negra pilla pelusas con mirarla, pero por cómo queda puesta y la calidad que tiene, merece la pena totalmente.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772821128__suddranegraessentials__original.jpeg" },
  { id: 8, user: "ROBERT", rating: "5.0", comment: "El sonido y la cancelación de ruido son otro mundo, te aíslan de todo, pero lo que más flipa es el modo transparencia que parece que no llevas nada puesto. Se nota que son materiales premium porque pesan lo suyo; si no estáis acostumbrados a cascos grandes os pueden cansar un poco el cuello tras varias horas. La funda es lo único flojo porque apenas protege, pero por estética y calidad de audio son un 10.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772821064__cascosapple__original.jpeg" },
  { id: 9, user: "SARAYCASTE", rating: "5.0", comment: "El tacto del canvas es increíble, se nota súper resistente y aguanta el roce diario mucho mejor que las de piel normal. Es bastante compacta y entra perfecta en el bolsillo sin abultar nada, que se agradece. Lo único, al principio se siente un poco rígida hasta que cede con el uso, pero estéticamente es otro nivel y el estampado en persona gana mucho.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772821257__goyard__original.jpeg" },
  { id: 10, user: "BRYANJARAMILLO", rating: "5.0", comment: "Es brutal si os gustan los aromas dulces y tropicales, huele literal a coco y vacaciones en cuanto te lo echas. Proyecta muchísimo y es un imán de cumplidos para salir de fiesta, pero aviso que puede llegar a empalagar si os echáis demasiados sprays o hace mucho calor. No es un perfume para ir formal a la oficina, es más para ligar y hacerse notar, y la fijación en piel aguanta súper bien.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772821185__jpgebau__original.jpeg" },
  { id: 11, user: "NAIRAHERNANDEZ", rating: "5.0", comment: "La cancelación de ruido es brujería, te los pones y desaparece el mundo, perfectos para el metro o la oficina. El modo transparencia es súper natural, parece que no llevas nada, y los bajos pegan mucho mejor que en los anteriores. Eso sí, probad bien las almohadillas que vienen en la caja porque si no elegís la correcta se os pueden resbalar un poco haciendo deporte; por lo demás, son los mejores in-ear que he tenido.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772822510__airpods__original.jpeg" },
  { id: 12, user: "JOHAN", rating: "5.0", comment: "En persona las piedras brillan muchísimo más que en las fotos, es una locura lo que destaca el contraste del rosa sobre el negro. El cotton es gordo y pesa, se nota la calidad, pero ojo: lavadla con muchísimo cuidado o a mano, porque los brillantes son delicados y se pueden caer si la metéis a la lavadora a lo loco. Talla un pelín corta de cintura, así que si os mola el rollo oversize exagerado, mejor subid una talla para asegurar.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772822631__spider__original.jpeg" },
  { id: 13, user: "CARLOSBELTRAN", rating: "5.0", comment: "Queda como un guante, el corte es mucho más limpio y premium que un Tech Fleece normal, nada que ver. Talla fiel (True to Size), así que pedid vuestra talla de siempre porque no viene gigante. Los detalles de las cremalleras y el material se notan de calidad máxima, y lo mejor es que no hace bolsas raras en las rodillas con el uso, vale la pena la inversión.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772822433__technoctagris__original.jpeg" },
  { id: 14, user: "JACQUESWESTERN", rating: "5.0", comment: "Es una bomba de frutas literal, huele súper dulce y dura una barbaridad, me he duchado y todavía lo sentía en la piel. Proyecta a metros, así que tened mucho cuidado con echarse más de 2 o 3 sprays porque podéis marear a la gente de lo fuerte que es. Es totalmente unisex y se hace notar muchísimo, pero si no os mola el almizcle potente al secarse, mejor probadla antes porque es bestial.", imgUrl: "https://s3.amazonaws.com/me.judge.review-images/ecomsupps/1772822574__erbapura__original.jpeg" },
];
 
const collections = [
  { id: 1, name: "NEW ARRIVALS", gridSpan: "md:col-span-2", desktopHeight: "md:h-[55vh]" },
  { id: 2, name: "ESSENTIALS", gridSpan: "md:col-span-1", desktopHeight: "md:h-[55vh]" },
  { id: 3, name: "ACCESSORIES", gridSpan: "md:col-span-3", desktopHeight: "md:h-[45vh]" },
];
 
export default function Home() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [expandedReview, setExpandedReview] = useState<number | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [activeTab, setActiveTab] = useState<string>("DETAILS");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
 
  useEffect(() => {
    fetch("/api/products")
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
 
  const visibleProducts = showAll ? products : products.slice(0, 6);
 
  return (
    <div className="bg-black text-white w-full min-h-screen font-sans antialiased selection:bg-white selection:text-black">
      <style dangerouslySetInnerHTML={{__html: `.scrollbar-none::-webkit-scrollbar{display:none}.scrollbar-none{-ms-overflow-style:none;scrollbar-width:none}`}} />
 
      <nav ref={navRef} className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 md:px-12 py-5 bg-black/50 backdrop-blur-md border-b border-neutral-900/40">
        <div onClick={() => { setSelectedProduct(null); setShowAll(false); }} className="text-xs md:text-sm font-bold tracking-[0.3em] cursor-pointer">CS</div>
        <div className="flex items-center gap-4 md:gap-12 text-[10px] md:text-xs tracking-[0.15em] md:tracking-[0.25em] text-neutral-400 font-medium">
          <button onClick={() => { setSelectedProduct(null); setShowAll(false); }} className="hover:text-white transition-colors duration-300 uppercase">SHOP</button>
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
                {selectedProduct.imgUrl && <Image src={selectedProduct.imgUrl} alt={selectedProduct.name} fill priority className="object-cover" />}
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
                <div className="flex justify-between text-[10px] tracking-widest font-mono text-neutral-500 uppercase">
                  <span>Seleccionar Talla</span>
                  <span className="underline cursor-pointer hover:text-white">[ GUÍA DE FIT ]</span>
                </div>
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
                  {activeTab === "DETAILS" && (
                    <div className="flex flex-col gap-2 font-mono text-neutral-500">
                      <p className="text-neutral-300 font-sans font-light">Pieza premium diseñada con costuras industriales reforzadas. Resistencia máxima al desgaste y lavado diario.</p>
                      <span className="mt-2 text-[10px]">● Material: 100% Cotton Premium (Heavyweight)</span>
                      <span className="text-[10px]">● Gramaje: 420 GSM</span>
                      <span className="text-[10px]">● Origen: Fabricado artesanalmente bajo demanda</span>
                    </div>
                  )}
                  {activeTab === "FIT NOTES" && <p>Corte marcadamente Oversize / Boxy fit con hombros caídos y longitud ligeramente recortada a la cintura. Si prefieres un ajuste más entallado, recomendamos bajar una talla. El modelo mide 1.84m y viste talla L.</p>}
                  {activeTab === "SHIPPING" && <p>Preparación técnica y empaquetado en 24-48h. Envíos nacionales certificados con entrega express en 3-5 días laborables. Recibirás el código de seguimiento directo en tu email.</p>}
                </div>
              </div>
            </div>
          </div>
        </div>
 
      ) : showAll ? (
        /* VISTA ARCHIVO COMPLETO */
        <div className="pt-24 min-h-screen w-full max-w-7xl mx-auto px-4 md:px-12 pb-24">
          <button onClick={() => setShowAll(false)} className="text-[10px] tracking-[0.3em] text-neutral-500 hover:text-white transition-colors mb-8 flex items-center gap-2 uppercase">[ ← Volver ]</button>
          <div className="flex justify-between items-baseline mb-6">
            <h2 className="text-xs tracking-[0.4em] text-neutral-400 uppercase font-medium">// Archivo Completo</h2>
            <span className="text-[9px] tracking-widest text-neutral-600 font-mono">{products.length} PIEZAS</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-8 md:gap-x-4 md:gap-y-10 w-full">
            {products.map((prod) => (
              <div key={prod.id} onClick={() => handleSelectProduct(prod)} className="group cursor-pointer flex flex-col w-full">
                <div className="w-full aspect-[3/4] bg-neutral-950 border border-neutral-900 relative overflow-hidden transition-all duration-500 group-hover:border-neutral-600">
                  {prod.imgUrl && <Image src={prod.imgUrl} alt={prod.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />}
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
        </div>
 
      ) : (
        /* VISTA HOME */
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
                  <div className="absolute top-0 left-0 w-0 h-[1px] bg-white transition-all duration-700 group-hover:w-full" />
                  <div className="z-20 transform transition-transform duration-500 group-hover:translate-x-2">
                    <p className="text-[10px] text-neutral-500 tracking-widest mb-0.5">0{col.id}</p>
                    <h3 className="text-sm md:text-2xl font-bold tracking-widest group-hover:text-neutral-200">{col.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </section>
 
          {/* LOOKBOOK — 14 RESEÑAS */}
          {/* LOOKBOOK — 14 RESEÑAS */}
<section className="py-6 px-4 md:px-12 max-w-7xl mx-auto bg-black border-t border-b border-neutral-900/60">
  <div className="flex justify-between items-baseline mb-4">
    <h2 className="text-xs tracking-[0.4em] text-neutral-400 uppercase font-medium">// Community Lookbook</h2>
    <span className="text-[9px] tracking-widest text-neutral-600 font-mono uppercase">[ {lookbookReviews.length} REVIEWS ]</span>
  </div>
  <div className="relative group/carousel">
    {/* FLECHA IZQUIERDA */}
    <button
      onClick={() => { const el = document.getElementById('lookbook-scroll'); if(el) el.scrollBy({ left: -280, behavior: 'smooth' }); }}
      className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 w-10 h-10 bg-black border border-neutral-700 items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 opacity-0 group-hover/carousel:opacity-100"
    >
      ←
    </button>
    {/* FLECHA DERECHA */}
    <button
      onClick={() => { const el = document.getElementById('lookbook-scroll'); if(el) el.scrollBy({ left: 280, behavior: 'smooth' }); }}
      className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 w-10 h-10 bg-black border border-neutral-700 items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 opacity-0 group-hover/carousel:opacity-100"
    >
      →
    </button>
    <div id="lookbook-scroll" className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-4 md:gap-6 w-full scrollbar-none pb-2 items-start">
      {lookbookReviews.map((rev) => (
        <div key={rev.id} className="min-w-[220px] max-w-[220px] md:min-w-[240px] md:max-w-[240px] snap-center flex-shrink-0 flex flex-col group border border-neutral-900/40 md:border-none p-2 md:p-0">
          <div className="relative w-full h-[280px] md:h-[300px] bg-neutral-950 border border-neutral-900 overflow-hidden transition-all duration-500 group-hover:border-neutral-600 flex-shrink-0">
            <Image src={rev.imgUrl} alt={`Lookbook by ${rev.user}`} fill sizes="240px" className="object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            <div className="hidden md:flex absolute inset-0 bg-black/85 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex-col justify-between p-5 z-20">
              <div className="flex justify-between items-center border-b border-neutral-800 pb-2">
                <span className="text-[10px] tracking-widest font-mono text-neutral-400">[{rev.rating} / 5.0]</span>
                <span className="text-[10px] tracking-widest text-white font-bold">@{rev.user}</span>
              </div>
              <p className="text-[11px] tracking-wide text-neutral-300 leading-relaxed font-light italic max-h-[60%] overflow-y-auto pr-1 scrollbar-none">"{rev.comment}"</p>
              <div className="text-[9px] tracking-[0.2em] text-neutral-600 uppercase">Verified Client //</div>
            </div>
          </div>
          <div className="block md:hidden mt-2 w-full">
            <div className="flex justify-between items-center text-[9px] tracking-widest font-mono text-neutral-500 border-b border-neutral-900/60 pb-1 mb-1">
              <span className="text-neutral-200 font-bold">@{rev.user}</span>
              <span className="text-neutral-400">[{rev.rating}/5.0]</span>
            </div>
            <p className={`text-[10px] text-neutral-400 font-light leading-relaxed italic ${expandedReview === rev.id ? "" : "line-clamp-2"}`}>"{rev.comment}"</p>
            <button onClick={() => setExpandedReview(expandedReview === rev.id ? null : rev.id)} className="text-[9px] tracking-wider text-white font-mono mt-1 uppercase block underline decoration-neutral-800 underline-offset-2 select-none">
              {expandedReview === rev.id ? "[ CERRAR - ]" : "[ LEER + ]"}
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
 
          {/* PIEZAS — 6 PRODUCTOS + BOTÓN VER TODO */}
          <section className="py-6 md:py-16 px-4 md:px-12 max-w-7xl mx-auto bg-black">
            <div className="flex justify-between items-baseline mb-4">
              <h2 className="text-xs tracking-[0.4em] text-neutral-400 uppercase font-medium">// Piezas Disponibles</h2>
              <span className="text-[9px] tracking-widest text-neutral-600 font-mono">{loading ? "..." : `${products.length} PIEZAS`}</span>
            </div>
 
            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-x-3 gap-y-8 md:gap-x-4 md:gap-y-10 w-full">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="flex flex-col w-full">
                    <div className="w-full aspect-[3/4] bg-neutral-950 border border-neutral-900 animate-pulse" />
                    <div className="mt-2 h-3 bg-neutral-900 rounded animate-pulse w-3/4" />
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-x-3 gap-y-8 md:gap-x-4 md:gap-y-10 w-full">
                  {visibleProducts.map((prod) => (
                    <div key={prod.id} onClick={() => handleSelectProduct(prod)} className="group cursor-pointer flex flex-col w-full">
                      <div className="w-full aspect-[3/4] bg-neutral-950 border border-neutral-900 relative overflow-hidden transition-all duration-500 group-hover:border-neutral-600">
                        {prod.imgUrl && <Image src={prod.imgUrl} alt={prod.name} fill sizes="(max-width: 640px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />}
                        <div className="absolute top-1.5 left-1.5 bg-black/90 backdrop-blur-sm border border-neutral-900 px-1 py-0.5 z-10">
                          <span className="text-[6px] md:text-[7px] tracking-[0.25em] text-neutral-400 uppercase font-mono">{prod.status}</span>
                        </div>
                        <div className="absolute bottom-2 right-2 w-1 h-1 bg-neutral-800 group-hover:bg-white transition-colors" />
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
 
                {/* BOTÓN VER TODO EL ARCHIVO */}
                <div className="mt-12 flex flex-col items-center gap-4">
                  <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
                  <div className="text-center">
                    <p className="text-[9px] tracking-[0.3em] text-neutral-600 uppercase font-mono mb-4">{products.length} piezas en el archivo // Solo mostrando 6</p>
                    <button
                      onClick={() => { setShowAll(true); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                      className="group relative border border-neutral-700 text-neutral-300 text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase px-10 py-4 transition-all duration-500 hover:bg-white hover:text-black hover:border-white active:scale-[0.98] w-full sm:w-auto"
                    >
                      <span className="relative z-10">[ EXPLORAR TODO EL ARCHIVO ]</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </section>
        </>
      )}
    </div>
  );
}