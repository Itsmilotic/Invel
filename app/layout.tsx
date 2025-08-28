import type React from "react"
import Link from "next/link"
import "./globals.css"

export const metadata = {
  title: "Invel Technologies",
  description: "Leading Automotive Electronics Solutions Provider",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="text-gray-800 leading-relaxed">
        {/* Header Section */}
        <header className="bg-white shadow-md sticky top-0 z-10">
          <div className="bg-blue-700 text-white py-2 text-sm">
            <div className="container mx-auto max-w-7xl px-4 flex flex-col md:flex-row justify-between items-center">
              <div className="flex gap-5">
                <a href="tel:+919212015726">+91-9212015726</a>
                <a href="mailto:amit@invel.in">amit@invel.in</a>
              </div>
              <div>
                <span>Office Hours: 9:00 am To 5:30 pm</span>
              </div>
            </div>
          </div>
          <div className="bg-white container mx-auto max-w-7xl px-4">
            <div className="flex flex-col md:flex-row justify-between items-center py-4">
              <Link href="/" className="flex items-center">
              <div className="flex items-center space-x-4">
                <img src="/logo-header.png" alt="Logo" className="h-10 w-10" />
                <span className="text-2xl font-bold">
                  <span className="text-blue-700">INVEL </span>
                  <span className="text-yellow-400">TECHNOLOGIES</span>
                </span>

              </div>
            </Link>
              <nav>
                <ul className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
                  <li>
                    <Link href="/" className="text-gray-800 font-medium hover:text-blue-700 transition-colors">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/#about" className="text-gray-800 font-medium hover:text-blue-700 transition-colors">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/products" className="text-gray-800 font-medium hover:text-blue-700 transition-colors">
                      Products
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/facilities"
                      className="text-gray-800 font-medium hover:text-blue-700 transition-colors"
                    >
                      Facilities
                    </Link>
                  </li>
                  <li>
                    <Link href="/#contact" className="text-gray-800 font-medium hover:text-blue-700 transition-colors">
                      Contact
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </header>

        {children}

        {/* Footer */}
        <footer className="bg-gray-900 text-white pt-16 pb-5">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
              <div>
                <h3 className="text-xl font-bold mb-5 pb-3 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-orange-500">
                  Invel Technologies
                </h3>
                <p className="mb-3 text-gray-400">
                  A leading Automotive Electronics Solution provider serving various OEM's and State Road Transports for
                  the last 20 years.
                </p>
                <p className="text-gray-400">GST No: 07AAECI1453N1ZE</p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-5 pb-3 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-orange-500">
                  Quick Links
                </h3>
                <ul>
                  <li className="mb-2">
                    <Link href="/" className="text-gray-400 hover:text-orange-500 transition-colors">
                      Home
                    </Link>
                  </li>
                  <li className="mb-2">
                    <Link href="/#about" className="text-gray-400 hover:text-orange-500 transition-colors">
                      About Us
                    </Link>
                  </li>
                  <li className="mb-2">
                    <Link href="/products" className="text-gray-400 hover:text-orange-500 transition-colors">
                      Products
                    </Link>
                  </li>
                  <li className="mb-2">
                    <Link href="/facilities" className="text-gray-400 hover:text-orange-500 transition-colors">
                      Facilities
                    </Link>
                  </li>
                  <li className="mb-2">
                    <Link href="/#contact" className="text-gray-400 hover:text-orange-500 transition-colors">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-5 pb-3 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-orange-500">
                  Our Products
                </h3>
                <ul>
                  <li className="mb-2">
                    <Link
                      href="/products#fire-detection"
                      className="text-gray-400 hover:text-orange-500 transition-colors"
                    >
                      Fire Detection Systems
                    </Link>
                  </li>
                  <li className="mb-2">
                    <Link
                      href="/products#reverse-parking"
                      className="text-gray-400 hover:text-orange-500 transition-colors"
                    >
                      Reverse Parking Systems
                    </Link>
                  </li>
                  <li className="mb-2">
                    <Link
                      href="/products#emergency-lighting"
                      className="text-gray-400 hover:text-orange-500 transition-colors"
                    >
                      Emergency Lighting
                    </Link>
                  </li>
                  <li className="mb-2">
                    <Link
                      href="/products#led-luminaries"
                      className="text-gray-400 hover:text-orange-500 transition-colors"
                    >
                      LED Luminaries
                    </Link>
                  </li>
                  <li className="mb-2">
                    <Link
                      href="/products#usb-chargers"
                      className="text-gray-400 hover:text-orange-500 transition-colors"
                    >
                      USB Chargers
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-5 pb-3 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-orange-500">
                  Management
                </h3>
                <p className="mb-2 text-gray-400">
                  <strong className="text-white">Managing Director:</strong> Amit Jain
                </p>
                <p className="mb-2 text-gray-400">
                  <strong className="text-white">Marketing & Sales Head:</strong> M. K. Singh
                </p>
                <p className="mb-2 text-gray-400">
                  <strong className="text-white">Work Strength:</strong> 62 Personnel
                </p>
              </div>
            </div>

            <div className="text-center pt-5 border-t border-gray-800">
              <p className="text-gray-400">&copy; {new Date().getFullYear()} Invel Technologies Pvt. Ltd. &nbsp;|&nbsp; Built by Srijan Kumar & Parv Jain</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}



import './globals.css'