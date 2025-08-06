import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Home as HomeIcon, Phone, Shield, CheckCircle } from "lucide-react";
import Link from "next/link";

interface PortfolioImage {
  src: string;
  alt: string;
  category: string;
}

export default function Portfolio() {
  const portfolioImages: PortfolioImage[] = [
    // Tile Roofing Projects
    {
      src: "/images/portfolio/slates.jpeg",
      alt: "Professional slate roof installation - Traditional craftsmanship",
      category: "Tile Roofing"
    },
    {
      src: "/images/portfolio/IMG_1268.jpeg",
      alt: "Clay tile roofing project - Expert installation",
      category: "Tile Roofing"
    },
    {
      src: "/images/portfolio/IMG_0289.jpeg",
      alt: "Tile roof repair and restoration work",
      category: "Tile Roofing"
    },
    {
      src: "/images/portfolio/IMG_0290.jpeg",
      alt: "Traditional tile roofing - Quality workmanship",
      category: "Tile Roofing"
    },
    {
      src: "/images/portfolio/IMG_1256.jpeg",
      alt: "Residential tile roof installation",
      category: "Tile Roofing"
    },
    {
      src: "/images/portfolio/IMG_1258.jpeg",
      alt: "Completed tile roofing project",
      category: "Tile Roofing"
    },

    // Flat Roofing Projects
    {
      src: "/images/portfolio/IMG_0048.jpeg",
      alt: "Modern flat roof installation - GRP fibreglass system",
      category: "Flat Roofing"
    },
    {
      src: "/images/portfolio/IMG_0281.jpeg",
      alt: "Commercial flat roofing project - Professional finish",
      category: "Flat Roofing"
    },
    {
      src: "/images/portfolio/IMG_0284.jpeg",
      alt: "Flat roof repair and waterproofing",
      category: "Flat Roofing"
    },
    {
      src: "/images/portfolio/IMG_1248.jpeg",
      alt: "Residential flat roof - GRP fibreglass installation",
      category: "Flat Roofing"
    },
    {
      src: "/images/portfolio/IMG_1249.jpeg",
      alt: "Flat roofing system - Complete installation",
      category: "Flat Roofing"
    },
    {
      src: "/images/portfolio/IMG_1318.jpeg",
      alt: "Professional flat roof finish",
      category: "Flat Roofing"
    },
    {
      src: "/images/portfolio/IMG_1521.jpeg",
      alt: "Flat roof detail work - Expert craftsmanship",
      category: "Flat Roofing"
    },
    {
      src: "/images/portfolio/IMG_1639.jpeg",
      alt: "Completed flat roofing project - Quality finish",
      category: "Flat Roofing"
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
              <HomeIcon className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">OliveTree Roofing</span>
          </Link>
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </nav>

      {/* Portfolio Header */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-green-50 to-gray-50">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-green-100 text-green-800 hover:bg-green-100">
            Our Work
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Roofing Portfolio
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Browse through our recent roofing projects from across the country.
            Quality craftsmanship in every tile and flat roof installation.
          </p>
        </div>
      </section>

      {/* Portfolio Gallery */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="max-w-3xl mx-auto p-12">
            <div className="text-center space-y-6">
              <Shield className="w-16 h-16 text-green-600 mx-auto" />
              <h2 className="text-2xl font-semibold text-gray-900">
                Portfolio Available Upon Request
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  To protect our clients' privacy and prevent unauthorized use of our work documentation,
                  we maintain a secure and comprehensive portfolio that is available exclusively upon request.
                </p>
                <p>
                  Our extensive portfolio includes:
                </p>
                <ul className="text-left max-w-md mx-auto space-y-2">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Traditional clay and slate tile roofing projects</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Modern flat roofing installations</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Commercial and residential properties</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Complete restoration and repair works</span>
                  </li>
                </ul>
                <p className="font-medium pt-4">
                  Please contact us to arrange a viewing of our portfolio.
                </p>
              </div>
              <div className="pt-6">
                <Link href="/">
                  <Button className="bg-green-600 hover:bg-green-700">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Return to Home
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Start Your Roofing Project?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Get in touch with us today for a professional assessment and quote.
          </p>
          <div className="flex gap-4 justify-center">
            <a href="tel:07587022179">
              <Button className="bg-green-600 hover:bg-green-700" size="lg">
                <Phone className="w-5 h-5 mr-2" />
                07587 022179
              </Button>
            </a>
            <a href="tel:07523959897">
              <Button className="bg-green-600 hover:bg-green-700" size="lg">
                <Phone className="w-5 h-5 mr-2" />
                07523 959897
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <HomeIcon className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-xl">OliveTree Roofing</span>
            </div>
            <p className="text-gray-400 mb-4">
              Professional roofing solutions nationwide. Quality craftsmanship, reliable service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <a href="tel:07587022179" className="text-gray-400 hover:text-white flex items-center justify-center">
                <Phone className="w-4 h-4 mr-2" />
                07587 022179
              </a>
              <a href="tel:07523959897" className="text-gray-400 hover:text-white flex items-center justify-center">
                <Phone className="w-4 h-4 mr-2" />
                07523 959897
              </a>
            </div>
            <div className="border-t border-gray-800 pt-6">
              <p className="text-gray-500 text-sm">
                © 2025 OliveTree Roofing. All rights reserved. | Fully insured and certified roofing contractors.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
