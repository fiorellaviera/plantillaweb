// Definimos qué datos necesita recibir nuestra tarjeta
interface ProductCardProps {
  title: string;
  price: string;
  oldPrice?: string; // El signo de interrogación significa que es opcional
  discount?: string;
}

export default function ProductCard({ title, price, oldPrice, discount }: ProductCardProps) {
  return (
    <div className="flex flex-col group cursor-pointer">
      <div className="relative aspect-[3/4] bg-gray-100 mb-4 overflow-hidden">
        {/* Si hay descuento, mostramos la etiqueta */}
        {discount && (
          <div className="absolute top-2 left-2 bg-[#b8453d] text-white text-xs px-2 py-1 z-10">
            {discount}
          </div>
        )}
        <div className="w-full h-full flex items-center justify-center text-gray-400">
          Imagen Producto
        </div>
      </div>
      
      <h3 className="text-sm text-center text-gray-800 font-medium">{title}</h3>
      
      <div className="flex justify-center space-x-2 mt-2 text-sm">
        <span className="font-bold">{price}</span>
        {/* Si hay precio antiguo, lo mostramos tachado */}
        {oldPrice && <span className="line-through text-gray-400">{oldPrice}</span>}
      </div>
      
      <button className="mt-4 text-sm font-semibold underline text-center flex items-center justify-center gap-2">
        Comprar 🛍️
      </button>
    </div>
  );
}