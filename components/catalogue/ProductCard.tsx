import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/products';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
      <Link href={`/products/${product.id}`} className="block">
        <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-t-lg bg-gray-200">
          <div className="h-64 w-full object-cover object-center group-hover:opacity-75">
            <Image
              src={product.image}
              alt={product.name}
              width={300}
              height={300}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </div>
        <div className="p-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-medium text-gray-900">
                {product.name}
              </h3>
              <p className="mt-1 text-sm text-gray-500">{product.category} • {product.subcategory}</p>
            </div>
            <p className="text-lg font-medium text-gray-900">
              ${product.price.toLocaleString()}
            </p>
          </div>
          <div className="mt-2 flex items-center">
            <div className="flex items-center">
              {[0, 1, 2, 3, 4].map((rating) => (
                <svg
                  key={rating}
                  className={`h-4 w-4 ${
                    rating < Math.floor(product.rating)
                      ? 'text-yellow-400'
                      : 'text-gray-300'
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="ml-2 text-sm text-gray-500">
              {product.rating.toFixed(1)}
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex -space-x-1">
              {product.colors.slice(0, 3).map((color) => (
                <div
                  key={color}
                  className="w-5 h-5 rounded-full border border-gray-200"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
              {product.colors.length > 3 && (
                <div className="w-5 h-5 rounded-full bg-gray-100 text-xs flex items-center justify-center">
                  +{product.colors.length - 3}
                </div>
              )}
            </div>
            <button 
              className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
              onClick={(e) => {
                e.preventDefault();
                window.location.href = `/products/${product.id}`;
              }}
            >
              View details
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
}
