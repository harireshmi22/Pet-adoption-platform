import Hero from '@/app/component/hero';
import FeaturedPets from './component/FeaturedPets';
import Footer from './component/Footer';
import Link from 'next/link';

const page = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Why Choose PetAdopt?</h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              We make pet adoption simple, safe, and rewarding for both pets and families.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center p-4 sm:p-6 bg-gray-50 rounded-lg hover:shadow-md transition-shadow duration-200">
              <div className="bg-blue-100 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <span className="text-2xl sm:text-3xl">🔍</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4">Easy Search</h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Use our advanced filters to find pets that match your lifestyle, home size, and preferences.
              </p>
            </div>

            <div className="text-center p-4 sm:p-6 bg-gray-50 rounded-lg hover:shadow-md transition-shadow duration-200">
              <div className="bg-green-100 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <span className="text-2xl sm:text-3xl">🛡️</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4">Verified Shelters</h3>
              <p className="text-gray-600 text-sm sm:text-base">
                All our partner shelters are verified and committed to the highest standards of pet care.
              </p>
            </div>

            <div className="text-center p-4 sm:p-6 bg-gray-50 rounded-lg hover:shadow-md transition-shadow duration-200 sm:col-span-2 lg:col-span-1">
              <div className="bg-purple-100 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <span className="text-2xl sm:text-3xl">❤️</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4">Lifetime Support</h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Get ongoing support and resources to ensure a successful adoption and happy pet life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pets Section */}
      <FeaturedPets />

      {/* Success Stories Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real families, real pets, real happiness. See how we&apos;ve helped create perfect matches.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-2xl">🐕</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">The Johnson Family</h4>
                  <p className="text-sm text-gray-600">Adopted Max, German Shepherd</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                &ldquo;Max has been the perfect addition to our family. The adoption process was smooth and the support we received was incredible.&rdquo;
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-2xl">🐱</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Sarah & Tom</h4>
                  <p className="text-sm text-gray-600">Adopted Luna, Siamese Cat</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                &ldquo;Luna is such a sweetheart! The detailed information about her personality helped us make the perfect choice.&rdquo;
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-2xl">🐕</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">The Martinez Family</h4>
                  <p className="text-sm text-gray-600">Adopted Bella, Labrador Mix</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                &ldquo;Our kids absolutely love Bella! She&apos;s been the perfect family dog and we couldn&apos;t be happier with our choice.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Adopting a pet has never been easier. Follow these simple steps to find your perfect companion.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Browse & Search</h3>
              <p className="text-gray-600">
                Explore our database of available pets using filters for breed, age, size, and more.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Connect</h3>
              <p className="text-gray-600">
                Get in touch with the pet&apos;s current caregiver to learn more about their personality and needs.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Meet & Greet</h3>
              <p className="text-gray-600">
                Arrange a meeting to ensure the pet is a good fit for your family and lifestyle.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                4
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Adopt & Love</h3>
              <p className="text-gray-600">
                Complete the adoption process and welcome your new family member home!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Find Your Perfect Pet?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of families who have found their perfect companions through PetAdopt.
            Start your adoption journey today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/pets"
              className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Browse Available Pets
            </Link>
            <Link
              href="/about"
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default page;
