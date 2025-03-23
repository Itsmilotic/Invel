import Image from "next/image"
import Link from "next/link"

export default function ProductsPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-blue-700 bg-opacity-80 text-white py-16 text-center">
        <div className="container mx-auto max-w-7xl px-4">
          <h1 className="text-4xl font-bold mb-5">Our Products</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Innovative automotive electronics solutions designed for safety, efficiency, and reliability.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Product 1 */}
            <div
              id="fire-detection"
              className="border border-gray-200 rounded-lg overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <Image
                  src=""
                  alt="Fire Detection and Suppression System"
                  width={300}
                  height={200}
                  className="max-w-full max-h-full"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold mb-2 text-blue-700">Fire Detection and Suppression System</h3>
                <ul className="list-disc pl-5">
                  <li>As per AIS-135 Certified</li>
                  <li>EMI-EMC Approved</li>
                  <li>Stainless Steel Heavy Duty Cylinder</li>
                  <li>Acoustic and Visual Alarm</li>
                  <li>Manual and Automatic mode with Actuation Log</li>
                </ul>
              </div>
            </div>

            {/* Product 2 */}
            <div className="border border-gray-200 rounded-lg overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-xl">
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="Fire Alarm and Protection System"
                  width={300}
                  height={200}
                  className="max-w-full max-h-full"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold mb-2 text-blue-700">Fire Alarm and Protection System</h3>
                <ul className="list-disc pl-5">
                  <li>Designed as per AIS135 requirement</li>
                  <li>Common Controller for FDSS/FPS</li>
                  <li>SS304 Tank to avoid rust ensuring long life</li>
                  <li>Smoke Sensor LPCB certification approved</li>
                  <li>Low Pressure System- 7-9 Bar</li>
                </ul>
              </div>
            </div>

            {/* Product 3 */}
            <div
              id="reverse-parking"
              className="border border-gray-200 rounded-lg overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-xl"
            >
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
                <ul className="list-disc pl-5">
                  <li>As per AIS-145 Certified</li>
                  <li>EMI-EMC Approved</li>
                  <li>Wide Angle Coverage</li>
                  <li>Fault Mode Display</li>
                  <li>Visual and Acoustic Mode</li>
                </ul>
              </div>
            </div>

            {/* Product 4 */}
            <div
              id="emergency-lighting"
              className="border border-gray-200 rounded-lg overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="Emergency Lighting System"
                  width={300}
                  height={200}
                  className="max-w-full max-h-full"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold mb-2 text-blue-700">Emergency Lighting System (ELS)</h3>
                <p>As per AIS145 certified emergency lighting system for vehicles.</p>
                <ul className="list-disc pl-5 mt-2">
                  <li>Automatic activation during emergencies</li>
                  <li>Long battery life</li>
                  <li>High visibility LED lights</li>
                  <li>Durable construction for harsh environments</li>
                  <li>Easy installation and maintenance</li>
                </ul>
              </div>
            </div>

            {/* Product 5 */}
            <div
              id="led-luminaries"
              className="border border-gray-200 rounded-lg overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-xl"
            >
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
                <ul className="list-disc pl-5">
                  <li>Can be customized to any required Length</li>
                  <li>Reinforcement Clamp in centre to avoid sagging</li>
                  <li>Polycarbonate unbreakable material</li>
                  <li>Aesthetically mat finish</li>
                  <li>Low maintenance due to co-extrusion</li>
                </ul>
              </div>
            </div>

            {/* Product 6 */}
            <div className="border border-gray-200 rounded-lg overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-xl">
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="LED Luminary Strip"
                  width={300}
                  height={200}
                  className="max-w-full max-h-full"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold mb-2 text-blue-700">LED Luminary Strip</h3>
                <ul className="list-disc pl-5">
                  <li>
                    Designed for interconnection and can interconnect up to 8 lamps with single harness connection
                  </li>
                  <li>Consistent LUX value and no droppage in interconnection</li>
                  <li>Night Lamp integrated</li>
                  <li>Can be made to operate alternatively</li>
                </ul>
              </div>
            </div>

            {/* Product 7 */}
            <div
              id="usb-chargers"
              className="border border-gray-200 rounded-lg overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="USB Charger"
                  width={300}
                  height={200}
                  className="max-w-full max-h-full"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold mb-2 text-blue-700">USB Charger</h3>
                <ul className="list-disc pl-5">
                  <li>Smart Sensing current</li>
                  <li>Vin- 09-40V</li>
                  <li>CC/CV Mode Control</li>
                  <li>Over Temperature Protection</li>
                  <li>Short Circuit Protection</li>
                </ul>
              </div>
            </div>

            {/* Product 8 */}
            <div className="border border-gray-200 rounded-lg overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-xl">
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="Front and Rear Height Marker Lamp"
                  width={300}
                  height={200}
                  className="max-w-full max-h-full"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold mb-2 text-blue-700">Front and Rear Height Marker Lamp</h3>
                <p>Approved as per AIS-012 and AIS-037 standards for vehicle safety.</p>
                <ul className="list-disc pl-5 mt-2">
                  <li>High visibility in all weather conditions</li>
                  <li>Energy efficient LED technology</li>
                  <li>Durable construction for long service life</li>
                  <li>Easy installation and maintenance</li>
                </ul>
              </div>
            </div>

            {/* Product 9 */}
            <div className="border border-gray-200 rounded-lg overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-xl">
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="Side Marker"
                  width={300}
                  height={200}
                  className="max-w-full max-h-full"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold mb-2 text-blue-700">Side Marker</h3>
                <p>In compliance with AIS012 and AIS037 standards for automotive lighting.</p>
                <ul className="list-disc pl-5 mt-2">
                  <li>Enhanced side visibility for improved safety</li>
                  <li>Weather-resistant construction</li>
                  <li>Low power consumption</li>
                  <li>Available in various mounting options</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Need a Custom Solution?</h2>
          <p className="text-lg max-w-2xl mx-auto mb-8">
            Our team of engineers can develop customized automotive electronic solutions tailored to your specific
            requirements.
          </p>
          <Link
            href="/#contact"
            className="inline-block px-8 py-3 bg-orange-500 text-white font-medium rounded hover:bg-orange-600 transition-colors"
          >
            Contact Our Team
          </Link>
        </div>
      </section>
    </main>
  )
}

