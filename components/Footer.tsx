import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 py-16 mt-10">
      <div className="max-w-xl mx-auto flex flex-col items-center text-center space-y-8">
        
        <div className="flex space-x-6 text-2xl">
          <Link href="https://instagram.com" target="_blank" className="hover:text-gray-500">📷</Link>
          <Link href="https://tiktok.com" target="_blank" className="hover:text-gray-500">🎵</Link>
        </div>

        <div className="w-full">
          <form className="flex border border-gray-300 w-full p-2">
            <input 
              type="email" 
              placeholder="Suscríbete a nuestro newsletter..." 
              className="w-full outline-none px-2 text-sm"
            />
            <button type="submit" className="font-semibold text-sm px-4 hover:underline">
              Enviar
            </button>
          </form>
        </div>

        <div className="flex flex-col space-y-4 text-sm font-medium">
          {/* Número ficticio */}
          <a href="https://wa.me/56911223344" target="_blank" rel="noopener noreferrer" className="hover:underline">
            +56 9 1122 3344
          </a>
          
          {/* Correo ficticio */}
          <a href="mailto:hola@tiendalumina.cl" className="hover:underline text-blue-900">
            hola@tiendalumina.cl
          </a>
          
          {/* Dirección ficticia */}
          <p className="text-gray-600">Avenida Siempreviva 123, Local 4, Valparaíso</p>
        </div>
      </div>
    </footer>
  );
}