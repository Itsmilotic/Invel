import Image from "next/image"
import Link from "next/link"

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section id="home" className="bg-blue-700 bg-opacity-80 text-white py-24 text-center">
        <div className="container mx-auto max-w-7xl px-4">
          <h1 className="text-4xl font-bold mb-5">Leading Automotive Electronics Solutions</h1>
          <p className="text-lg max-w-2xl mx-auto mb-8">
            With over 20 years of experience, we provide innovative and optimized automotive electronics solutions to
            various OEMs and State Road Transports.
          </p>
          <Link
            href="#contact"
            className="inline-block px-8 py-3 bg-orange-500 text-white font-medium rounded hover:bg-orange-600 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="section-title">About Invel Technologies</h2>
          <div className="flex flex-col md:flex-row gap-10">
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-5 text-blue-700">A Legacy of Innovation</h3>
              <p className="mb-4">
                Invel Technologies Pvt. Ltd. is one of the leading Automotive Electronics Solution providers, serving
                various OEM's and State Road Transports for the last 20 years. We are an ISO 9001:2015, IATF-16949:2016,
                ISO-14001:2015 Certified Company.
              </p>
              <p className="mb-4">
                Since the beginning, we at INVEL are committed to the Development and Design using Innovative and
                Optimized techniques. We continuously strive towards the up gradation and enhancement of existing
                product lines. We are present on a global scale, and shape our innovation to deliver outstanding
                products and solutions.
              </p>
              <p>
                INVEL is proud of its team and has exceptionally qualified Engineers who form one of the most
                fast-moving R&D teams in the Indian Automotive Engineering domain. We design the best in terms of
                QUALITY, TECHNOLOGY, VALUE, PERFORMANCE, and USER EXPERIENCE.
              </p>
            </div>
            <div className="flex-1">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Invel Manufacturing Facility"
                width={600}
                height={400}
                className="w-full rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="section-title">Our Certifications</h2>
          <div className="flex justify-center flex-wrap gap-10">
            <div className="bg-white p-5 rounded-lg shadow-md text-center w-60">
              <Image
                src="/placeholder.svg?height=100&width=100"
                alt="ISO 9001:2015"
                width={100}
                height={100}
                className="mx-auto mb-4"
              />
              <h4 className="text-lg font-bold mb-2">ISO 9001:2015</h4>
              <p>Quality Management System</p>
            </div>
            <div className="bg-white p-5 rounded-lg shadow-md text-center w-60">
              <Image
                src="/placeholder.svg?height=100&width=100"
                alt="IATF 16949:2016"
                width={100}
                height={100}
                className="mx-auto mb-4"
              />
              <h4 className="text-lg font-bold mb-2">IATF 16949:2016</h4>
              <p>Automotive Quality Management</p>
            </div>
            <div className="bg-white p-5 rounded-lg shadow-md text-center w-60">
              <Image
                src="/placeholder.svg?height=100&width=100"
                alt="ISO 14001:2015"
                width={100}
                height={100}
                className="mx-auto mb-4"
              />
              <h4 className="text-lg font-bold mb-2">ISO 14001:2015</h4>
              <p>Environmental Management System</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="section-title">Mission, Vision & Policy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <h3 className="text-2xl font-bold mb-4 text-blue-700">Our Mission</h3>
              <p>"Listen & Think Improve"</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <h3 className="text-2xl font-bold mb-4 text-blue-700">Corporate Philosophy</h3>
              <p>
                We strive to Match and Exceed the Customer's Expectations through Continual Improvements & Team Work
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <h3 className="text-2xl font-bold mb-4 text-blue-700">Quality Policy</h3>
              <p>
                We At "Invel" are committed to comply with the Customer's requirements and enhance their satisfaction by
                providing consistent "Quality" of Product and Engineering application on timely delivery through
                continual improvements in the (QMS) "Quality Management System"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Highlight Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="section-title">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border border-gray-200 bg-white rounded-lg overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-xl">
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="Fire Detection and Suppression System"
                  width={300}
                  height={200}
                  className="max-w-full max-h-full"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold mb-2 text-blue-700">Fire Detection and Suppression System</h3>
                <p className="mb-4">AIS-135 Certified system with acoustic and visual alarm for vehicle safety.</p>
                <Link href="/products#fire-detection" className="text-blue-700 font-medium hover:underline">
                  Learn More →
                </Link>
              </div>
            </div>

            <div className="border border-gray-200 bg-white rounded-lg overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-xl">
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="Reverse Parking System (RPAS)"
                  width={300}
                  height={200}
                  className="max-w-full max-h-full"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold mb-2 text-blue-700">Reverse Parking System (RPAS)</h3>
                <p className="mb-4">AIS-145 Certified system with wide angle coverage and fault mode display.</p>
                <Link href="/products#reverse-parking" className="text-blue-700 font-medium hover:underline">
                  Learn More →
                </Link>
              </div>
            </div>

            <div className="border border-gray-200 bg-white rounded-lg overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-xl">
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="LED Luminary Co-Extrusion Type"
                  width={300}
                  height={200}
                  className="max-w-full max-h-full"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold mb-2 text-blue-700">LED Luminary Co-Extrusion Type</h3>
                <p className="mb-4">Customizable length with reinforcement clamp and polycarbonate material.</p>
                <Link href="/products#led-luminaries" className="text-blue-700 font-medium hover:underline">
                  Learn More →
                </Link>
              </div>
            </div>
          </div>
          <div className="text-center mt-10">
            <Link
              href="/products"
              className="inline-block px-8 py-3 bg-blue-700 text-white font-medium rounded hover:bg-blue-800 transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="section-title">Contact Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-blue-700 text-white p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-5">Get In Touch</h3>
              <div className="flex items-start gap-3 mb-4">
                <span>📍</span>
                <p>Plot no. 630, KH No. 143, Kanjhawla industrial area, Near TATA Power New Delhi (India) 110081</p>
              </div>
              <div className="flex items-start gap-3 mb-4">
                <span>📞</span>
                <p>+91-9212015726, +91-7042657559</p>
              </div>
              <div className="flex items-start gap-3 mb-4">
                <span>📱</span>
                <p>+011-41446519</p>
              </div>
              <div className="flex items-start gap-3 mb-4">
                <span>✉️</span>
                <p>amit@invel.in</p>
              </div>
              <div className="flex items-start gap-3 mb-4">
                <span>🌐</span>
                <p>www.invel.in</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-5">Send Us A Message</h3>
              <form>
                <div className="mb-5">
                  <label htmlFor="name" className="block mb-2 font-medium">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full p-3 border border-gray-300 rounded-md"
                  />
                </div>
                <div className="mb-5">
                  <label htmlFor="email" className="block mb-2 font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full p-3 border border-gray-300 rounded-md"
                  />
                </div>
                <div className="mb-5">
                  <label htmlFor="phone" className="block mb-2 font-medium">
                    Phone
                  </label>
                  <input type="tel" id="phone" name="phone" className="w-full p-3 border border-gray-300 rounded-md" />
                </div>
                <div className="mb-5">
                  <label htmlFor="message" className="block mb-2 font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    className="w-full p-3 border border-gray-300 rounded-md h-32 resize-y"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="inline-block px-8 py-3 bg-orange-500 text-white font-medium rounded hover:bg-orange-600 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

