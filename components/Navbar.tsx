import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black text-white px-6 py-4 flex justify-between items-center text-sm">
      {/* Logo cambiado */}
      <div className="bg-white text-black font-bold text-sm text-center rounded-full h-16 w-16 flex items-center justify-center">
        LUMINA
      </div>

      <div className="hidden md:flex space-x-6 uppercase tracking-wider text-xs font-semibold">
        <Link href="/" className="hover:text-gray-300">Inicio</Link>
        <Link href="/productos" className="hover:text-gray-300">Productos</Link>
        <Link href="/ofertas" className="hover:text-gray-300">Ofertas</Link>
        <Link href="/como-comprar" className="hover:text-gray-300">Cómo Comprar</Link>
        <Link href="/tallas" className="hover:text-gray-300">Guía de tallas</Link>
        <Link href="/politicas" className="hover:text-gray-300">Políticas</Link>
        <Link href="/contacto" className="hover:text-gray-300">Contacto</Link>
      </div>

      <div className="flex space-x-4">
        <button aria-label="Buscar">🔍</button>
        <button aria-label="Usuario">👤</button>
        <button aria-label="Carrito">🛍️</button>
      </div>
    </nav>
  );
}