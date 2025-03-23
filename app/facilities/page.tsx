import Image from "next/image"
import Link from "next/link"

export default function FacilitiesPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-blue-700 bg-opacity-80 text-white py-16 text-center">
        <div className="container mx-auto max-w-7xl px-4">
          <h1 className="text-4xl font-bold mb-5">Our Manufacturing Facilities</h1>
          <p className="text-lg max-w-2xl mx-auto">
            State-of-the-art equipment and processes to ensure the highest quality standards.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex flex-col md:flex-row gap-10 items-center">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-6 text-blue-700">Manufacturing Excellence</h2>
              <p className="mb-4">
                At Invel Technologies, we take pride in our state-of-the-art manufacturing facilities that enable us to
                deliver high-quality automotive electronic solutions. Our facilities are equipped with the latest
                technology and machinery to ensure precision, efficiency, and consistency in our production processes.
              </p>
              <p>
                Our manufacturing setup is designed to meet international standards and is certified for quality
                management (ISO 9001:2015), automotive quality management (IATF 16949:2016), and environmental
                management (ISO 14001:2015).
              </p>
            </div>
            <div className="flex-1">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Invel Manufacturing Facility Overview"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="section-title">Our Manufacturing Capabilities</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-blue-700">PCB Production</h3>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Casio Fully Automatic Pick and Place PCB Mounting Machine</li>
                    <li>Capacity: 25000 CPH</li>
                    <li>Fine Pitch Placer, Handling Pitch from 0.35 mm onwards</li>
                    <li>Casio Automatic Solder Paste Machine</li>
                    <li>EPS Semi-Automatic PCB De-Paneling Machine</li>
                  </ul>
                </div>
                <div className="flex-1">
                  <Image
                    src="/placeholder.svg?height=200&width=300"
                    alt="PCB Production Line"
                    width={300}
                    height={200}
                    className="rounded-lg"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-blue-700">Assembly Line</h3>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <ul className="list-disc pl-5 space-y-2">
                    <li>6 Production Lines</li>
                    <li>Chain Conveyer & Manual Line</li>
                    <li>Advance Auto Start feature</li>
                    <li>King Sonic Automatic Ultrasonic Plastic Welding Machine</li>
                    <li>Automated quality control checkpoints</li>
                  </ul>
                </div>
                <div className="flex-1">
                  <Image
                    src="/placeholder.svg?height=200&width=300"
                    alt="Assembly Line"
                    width={300}
                    height={200}
                    className="rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 text-blue-700">Testing Equipment</h3>
              <ul className="list-disc pl-5">
                <li>Integrated Environmental Chamber</li>
                <li>Vibration Shaker with Amplifier & Thermal Profiler</li>
                <li>Anemometer, Tachometer, Power Supply, Lux Meter</li>
                <li>LCR Meter, Multi Meter, DB Meter, IR Thermo Meter</li>
                <li>Comprehensive testing protocols for all products</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 text-blue-700">Quality Control</h3>
              <ul className="list-disc pl-5">
                <li>Digital Caliper</li>
                <li>Micrometer</li>
                <li>Height Gauge</li>
                <li>Surface Plate</li>
                <li>Puppy Dial</li>
                <li>Dial Indicator</li>
                <li>Hot Air Oven</li>
                <li>Multi-stage quality inspection process</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 text-blue-700">Utilities</h3>
              <ul className="list-disc pl-5">
                <li>Ashok Leyland Diesel Generator (50 KVA)</li>
                <li>IR Air Compressor (10KV)</li>
                <li>External Power Supply: 40 KVA</li>
                <li>Internal Power Supply: 50 KVA</li>
                <li>Backup power systems for uninterrupted production</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* R&D Section */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="section-title">Research & Development</h2>
          <div className="flex flex-col md:flex-row gap-10 items-center">
            <div className="flex-1">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="R&D Laboratory"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-4 text-blue-700">Innovation Hub</h3>
              <p className="mb-4">
                Our R&D department is the heart of our innovation. With a team of exceptionally qualified engineers, we
                continuously strive towards the upgradation and enhancement of existing product lines.
              </p>
              <p className="mb-4">
                The R&D team is equipped with advanced design software, simulation tools, and testing equipment to
                develop cutting-edge automotive electronic solutions that meet the highest standards of quality,
                technology, value, performance, and user experience.
              </p>
              <p>
                Our engineers work closely with customers to understand their specific requirements and develop
                customized solutions that address their unique challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Want to Visit Our Facility?</h2>
          <p className="text-lg max-w-2xl mx-auto mb-8">
            We welcome potential clients and partners to visit our manufacturing facilities and see our capabilities
            firsthand.
          </p>
          <Link
            href="/#contact"
            className="inline-block px-8 py-3 bg-orange-500 text-white font-medium rounded hover:bg-orange-600 transition-colors"
          >
            Schedule a Visit
          </Link>
        </div>
      </section>
    </main>
  )
}

