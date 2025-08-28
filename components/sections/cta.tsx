import Link from 'next/link';

export default function CTA() {
  return (
    <section className="py-16 bg-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Ready to Transform Your Space?
        </h2>
        <p className="mt-4 text-xl text-blue-100 max-w-3xl mx-auto">
          Get started with our interior design services and create the home of your dreams
        </p>
        <div className="mt-8">
          <Link
            href="/get-started"
            className="inline-block bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-md text-lg font-semibold"
          >
            Start Your Project
          </Link>
        </div>
        <p className="mt-4 text-blue-100">
          Take our style quiz and get matched with a designer today
        </p>
      </div>
    </section>
  );
}