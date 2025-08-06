import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, MapPin, Shield, Clock, Star, CheckCircle, Home as HomeIcon, Building2 } from "lucide-react";
import Link from "next/link";
import Head from 'next/head';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Head>
  <title>OliveTree Roofing</title>
</Head>
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
              <HomeIcon className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">OliveTree Roofing</span>
          </div>
          <div className="hidden md:flex space-x-6">
            <a href="#services" className="text-gray-600 hover:text-green-600 transition-colors">Services</a>
            <a href="#about" className="text-gray-600 hover:text-green-600 transition-colors">About</a>
          </div>

        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-green-50 to-gray-50">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-green-100 text-green-800 hover:bg-green-100">
            Serving All Areas Nationwide
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Professional Roofing<br />
            <span className="text-green-600">Solutions</span> Nationwide
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Specializing in tile roofing and flat roofing services. Quality
            craftsmanship, reliable service, and complete peace of mind for
            your home or business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="flex gap-2 justify-center">
              <a href="tel:07587022179">
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  <Phone className="w-5 h-5 mr-2" />
                  07587 022179
                </Button>
              </a>
              <a href="tel:07523959897">
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  <Phone className="w-5 h-5 mr-2" />
                  07523 959897
                </Button>
              </a>
            </div>

          </div>

          {/* Trust Indicators */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2">
              <Shield className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium">Fully Insured</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Star className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium">5-Star Reviews</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Clock className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium">24/7 Emergency</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Roofing Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Expert roofing solutions tailored to diverse architectural needs across the country.
              From traditional tile work to modern flat roofing systems.
            </p>
          </div>

          {/* Portfolio Notice */}
          <div className="max-w-3xl mx-auto mb-12 text-center">
            <Card className="bg-gray-50 border-gray-200">
              <CardContent className="pt-6">
                <Shield className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Portfolio Access</h3>
                <p className="text-gray-600">
                  To protect our clients' properties and safeguard against unauthorized use of our work,
                  we maintain a comprehensive portfolio that is available upon request. Our extensive collection
                  showcases completed projects across various roofing styles and property types.
                </p>
                <p className="text-sm text-gray-500 mt-3">
                  Please contact us directly to view our portfolio of completed works.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Tile Roofing */}
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <HomeIcon className="w-5 h-5 text-green-600" />
                  <span>Traditional Tile Roofing</span>
                </CardTitle>
                <CardDescription>
                  Expert installation and repair of clay tiles, concrete tiles, and slate roofing systems.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm">Clay & concrete tile installation</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm">Slate roofing specialists</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm">Tile replacement & repairs</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Flat Roofing */}
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Building2 className="w-5 h-5 text-green-600" />
                  <span>Modern Flat Roofing</span>
                </CardTitle>
                <CardDescription>
                  Contemporary flat roofing solutions for residential and commercial properties.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm">GRP fibreglass systems</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm">Felt roofing & repairs</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why Choose OliveTree Roofing?
              </h2>
              <p className="text-gray-600">
                With years of experience serving customers nationwide, we've built our reputation on quality workmanship,
                honest pricing, and exceptional customer service.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <Card className="text-center p-6">
                <Shield className="w-8 h-8 text-green-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Fully Insured</h3>
                <p className="text-sm text-gray-600">Comprehensive insurance coverage for complete peace of mind</p>
              </Card>

              <Card className="text-center p-6">
                <Star className="w-8 h-8 text-green-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Quality Guarantee</h3>
                <p className="text-sm text-gray-600">All work backed by our comprehensive warranty</p>
              </Card>

              <Card className="text-center p-6">
                <Clock className="w-8 h-8 text-green-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Fast Response</h3>
                <p className="text-sm text-gray-600">Emergency repairs and prompt service scheduling</p>
              </Card>

              <Card className="text-center p-6">
                <MapPin className="w-8 h-8 text-green-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Local Experts</h3>
                <p className="text-sm text-gray-600">Deep knowledge of regional building requirements</p>
              </Card>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-sm">
              <h3 className="text-xl font-semibold mb-4">Our Commitment to Excellence</h3>
              <p className="text-gray-600 mb-4">
                OliveTree Roofing has been providing professional roofing services to
                residential and commercial clients nationwide. We understand the unique challenges
                that different regions' weather and architectural heritage present, and we're equipped to handle
                projects of all sizes.
              </p>
              <p className="text-gray-600">
                From Victorian terraces to modern developments, our skilled craftsmen deliver
                exceptional results using the finest materials and time-proven techniques.
                Every project is treated with the same attention to detail and commitment to quality.
              </p>
            </div>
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
