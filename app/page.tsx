import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      
      <Navbar />

      {/* CARRUSEL / HERO BANNER */}
      <section className="w-full h-[60vh] bg-gray-200 flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold mb-4 text-gray-700">Nueva Colección</h1>
        <p className="text-gray-600">Descubre las prendas de esta temporada</p>
      </section>

      {/* SECCIÓN: NOVEDADES */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">Novedades</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <ProductCard 
            title="Cardigan Oversize Matcha"
            price="$32.990"
            oldPrice="$38.000"
            discount="15% OFF"
          />
          <ProductCard 
            title="Pantalón Cargo Sage Green"
            price="$29.500"
            oldPrice="$35.000"
            discount="Nuevo"
          />
          <ProductCard 
            title="Top Básico Color Crema"
            price="$14.990"
          />
          <ProductCard 
            title="Abrigo Fluffy Texturizado"
            price="$45.000"
            oldPrice="$55.000"
            discount="20% OFF"
          />
        </div>
      </section>

      {/* SECCIÓN: DESTACADOS */}
      <section className="max-w-7xl mx-auto px-4 py-8 border-t border-gray-100">
        <h2 className="text-3xl font-bold text-center mb-10">Destacados</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <ProductCard 
            title="Polera Estampado Tortie"
            price="$18.500"
          />
          <ProductCard 
            title="Jeans Corte Recto Clásico"
            price="$28.000"
          />
          <ProductCard 
            title="Chaqueta de Transición"
            price="$34.000"
            discount="Últimos"
          />
          <ProductCard 
            title="Gorro Beanie Bosque"
            price="$12.000"
          />
        </div>
      </section>

      <Footer />

    </main>
  );
}