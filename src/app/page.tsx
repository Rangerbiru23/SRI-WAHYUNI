'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Wrench, 
  Shield, 
  Zap,
  ChevronRight,
  Menu,
  X,
  Facebook,
  Instagram,
  Linkedin,
  Users,
  TrendingUp,
  Award
} from 'lucide-react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm z-50 border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <img 
                src="/assets/logo.png" 
                alt="SRI WAHYUNI Logo" 
                className="w-8 h-8 rounded"
              />
              <span className="text-white font-bold text-xl">SRI WAHYUNI</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-300 hover:text-white transition-colors scroll-smooth">Beranda</a>
              <a href="#about" className="text-gray-300 hover:text-white transition-colors scroll-smooth">Tentang</a>
              <a href="#services" className="text-gray-300 hover:text-white transition-colors scroll-smooth">Layanan</a>
              <a href="#portfolio" className="text-gray-300 hover:text-white transition-colors scroll-smooth">Portfolio</a>
              <a href="#contact" className="text-gray-300 hover:text-white transition-colors scroll-smooth">Kontak</a>
            </div>

            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-800/95 backdrop-blur-sm border-t border-blue-500/20">
            <div className="px-4 py-2 space-y-1">
              <a href="#home" className="block text-gray-300 hover:text-white transition-colors py-2 scroll-smooth">Beranda</a>
              <a href="#about" className="block text-gray-300 hover:text-white transition-colors py-2 scroll-smooth">Tentang</a>
              <a href="#services" className="block text-gray-300 hover:text-white transition-colors py-2 scroll-smooth">Layanan</a>
              <a href="#portfolio" className="block text-gray-300 hover:text-white transition-colors py-2 scroll-smooth">Portfolio</a>
              <a href="#contact" className="block text-gray-300 hover:text-white transition-colors py-2 scroll-smooth">Kontak</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white border-none">
                  🎯 Meta Ads Optimized
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                  SRI WAHYUNI
                  <span className="block text-2xl md:text-3xl mt-2 text-blue-400">
                    Expert Metal Fabrication Repair
                  </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed">
                  Solusi terpercaya untuk reparasi produk logam fabrikanasi lainnya. 
                  Teknologi modern dengan sentuhan Meta Ads untuk hasil maksimal.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 text-lg transform hover:scale-105 transition-all duration-200">
                  <Phone className="w-5 h-5 mr-2" />
                  Hubungi Kami
                </Button>
                <Button variant="outline" className="border-blue-500 text-blue-400 hover:bg-blue-500/10 transform hover:scale-105 transition-all duration-200">
                  Lihat Portfolio
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </div>

              <div className="flex items-center space-x-6 text-gray-300">
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-blue-400" />
                  <span>Bergaransi</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-purple-400" />
                  <span>Cepat & Tepat</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Wrench className="w-5 h-5 text-cyan-400" />
                  <span>Profesional</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <Card className="bg-slate-800/50 backdrop-blur-sm border-blue-500/20">
                  <CardContent className="p-8">
                    <div className="space-y-6">
                      <div className="text-center space-y-2">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto">
                          <TrendingUp className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-white">Meta Ads Integration</h3>
                        <p className="text-gray-400">Promosikan bisnis Anda dengan Meta Ads</p>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="bg-slate-700/50 rounded-lg p-4 border border-blue-500/20">
                          <h4 className="text-white font-semibold mb-2">🚀 Campaign Optimization</h4>
                          <p className="text-gray-400 text-sm">Strategi Meta Ads yang terbukti efektif</p>
                        </div>
                        <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
                          <h4 className="text-white font-semibold mb-2">📊 Performance Tracking</h4>
                          <p className="text-gray-400 text-sm">Monitor hasil iklan secara real-time</p>
                        </div>
                        <div className="bg-slate-700/50 rounded-lg p-4 border border-cyan-500/20">
                          <h4 className="text-white font-semibold mb-2">🎯 Target Audience</h4>
                          <p className="text-gray-400 text-sm">Jangkau pasar yang tepat</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              {/* Background decoration */}
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-gradient-to-r from-purple-500/20 to-cyan-600/20 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white border-none">
              Tentang Kami
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              SRI WAHYUNI - Metal Fabrication Expert
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Spesialis reparasi produk logam fabrikanasi dengan teknologi modern dan pendekatan Meta Ads
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-slate-700/50 rounded-lg p-6 border border-blue-500/20">
                <h3 className="text-xl font-bold text-white mb-4">📍 Lokasi Kami</h3>
                <div className="space-y-2 text-gray-300">
                  <p className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-blue-400" />
                    Dusun Klanceng, Desa/Kelurahan Ajung
                  </p>
                  <p className="ml-7">Kec. Ajung, Kab. Jember</p>
                  <p className="ml-7">Provinsi Jawa Timur</p>
                </div>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
                <h3 className="text-xl font-bold text-white mb-4">📞 Kontak</h3>
                <div className="space-y-2 text-gray-300">
                  <p className="flex items-center">
                    <Phone className="w-5 h-5 mr-2 text-purple-400" />
                    085285703582
                  </p>
                  <p className="flex items-center">
                    <Mail className="w-5 h-5 mr-2 text-cyan-400" />
                    info@sriwahuni.com
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="bg-slate-700/50 backdrop-blur-sm border-purple-500/20">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-white mb-4">🎯 Mengapa Memilih Kami?</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start">
                      <ChevronRight className="w-5 h-5 mr-2 text-blue-400 mt-0.5" />
                      <span>Expertise dalam reparasi produk logam frikanasi</span>
                    </li>
                    <li className="flex items-start">
                      <ChevronRight className="w-5 h-5 mr-2 text-purple-400 mt-0.5" />
                      <span>Integrasi Meta Ads untuk promosi bisnis Anda</span>
                    </li>
                    <li className="flex items-start">
                      <ChevronRight className="w-5 h-5 mr-2 text-cyan-400 mt-0.5" />
                      <span>Pelayanan profesional dan terpercaya</span>
                    </li>
                    <li className="flex items-start">
                      <ChevronRight className="w-5 h-5 mr-2 text-blue-400 mt-0.5" />
                      <span>Harga kompetitif dengan kualitas terbaik</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white border-none">
              Layanan Kami
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Reparasi Produk Logam Fabrikanasi
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Solusi lengkap untuk semua kebutuhan reparasi logam Anda
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-800/50 backdrop-blur-sm border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto">
                  <Wrench className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Metal Repair</h3>
                <p className="text-gray-300">
                  Reparasi berbagai jenis produk logam dengan teknik modern
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Fast Service</h3>
                <p className="text-gray-300">
                  Pelayanan cepat dan efisien untuk kebutuhan mendesak
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 backdrop-blur-sm border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Quality Guarantee</h3>
                <p className="text-gray-300">
                  Jaminan kualitas terbaik untuk setiap reparasi
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white border-none">
              Portfolio
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Hasil Kerja Kami
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Karya terbaik dari SRI WAHYUNI
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-slate-700/50 backdrop-blur-sm border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <CardContent className="p-6">
                <div className="aspect-video rounded-lg mb-4 overflow-hidden">
                  <img 
                    src="/assets/technician.jpg" 
                    alt="Metal Repair Technician" 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Expert Repair Service</h3>
                <p className="text-gray-400 text-sm">
                  Teknisi profesional reparasi produk logam dengan hasil maksimal
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-700/50 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <CardContent className="p-6">
                <div className="aspect-video rounded-lg mb-4 overflow-hidden">
                  <img 
                    src="/assets/metal-parts.jpg" 
                    alt="Metal Fabrication Parts" 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Quality Fabrication</h3>
                <p className="text-gray-400 text-sm">
                  Hasil reparasi produk logam dengan kualitas terbaik
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-700/50 backdrop-blur-sm border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <CardContent className="p-6">
                <div className="aspect-video rounded-lg mb-4 overflow-hidden">
                  <img 
                    src="/assets/meta-ads.jpg" 
                    alt="Meta Ads Dashboard" 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Meta Ads Success</h3>
                <p className="text-gray-400 text-sm">
                  Kampanye Meta Ads yang teroptimasi untuk bisnis Anda
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-700/50 backdrop-blur-sm border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <CardContent className="p-6">
                <div className="aspect-video bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg mb-4 flex items-center justify-center">
                  <Wrench className="w-12 h-12 text-blue-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Industrial Equipment</h3>
                <p className="text-gray-400 text-sm">
                  Reparasi peralatan industri berat dengan presisi tinggi
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-700/50 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <CardContent className="p-6">
                <div className="aspect-video bg-gradient-to-br from-purple-600/20 to-cyan-600/20 rounded-lg mb-4 flex items-center justify-center">
                  <Zap className="w-12 h-12 text-purple-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Fast Turnaround</h3>
                <p className="text-gray-400 text-sm">
                  Pelayanan cepat untuk kebutuhan reparasi mendesak
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-700/50 backdrop-blur-sm border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <CardContent className="p-6">
                <div className="aspect-video bg-gradient-to-br from-cyan-600/20 to-blue-600/20 rounded-lg mb-4 flex items-center justify-center">
                  <Shield className="w-12 h-12 text-cyan-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Guaranteed Quality</h3>
                <p className="text-gray-400 text-sm">
                  Setiap reparasi bergaransi dan terjamin kualitasnya
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white border-none">
              Kontak Kami
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Hubungi SRI WAHYUNI
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Siap membantu kebutuhan reparasi logam Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <Card className="bg-slate-800/50 backdrop-blur-sm border-blue-500/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Informasi Kontak</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-semibold">Alamat</p>
                      <p className="text-gray-300">
                        Dusun Klanceng, Desa/Kelurahan Ajung, Kec. Ajung, Kab. Jember, Provinsi Jawa Timur
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-cyan-600 rounded-full flex items-center justify-center">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-semibold">Telepon</p>
                      <p className="text-gray-300">085285703582</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-semibold">Email</p>
                      <p className="text-gray-300">info@sriwahuni.com</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 backdrop-blur-sm border-purple-500/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Meta Ads Services</h3>
                <div className="space-y-4">
                  <div className="bg-slate-700/50 rounded-lg p-4 border border-blue-500/20">
                    <h4 className="text-white font-semibold mb-2">🚀 Facebook Ads</h4>
                    <p className="text-gray-400 text-sm">Promosikan bisnis Anda di Facebook</p>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
                    <h4 className="text-white font-semibold mb-2">📱 Instagram Ads</h4>
                    <p className="text-gray-400 text-sm">Jangkau audiens melalui Instagram</p>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-4 border border-cyan-500/20">
                    <h4 className="text-white font-semibold mb-2">📊 Performance Marketing</h4>
                    <p className="text-gray-400 text-sm">Optimasi kampanye untuk hasil maksimal</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-blue-500/20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <img 
                  src="/assets/logo.png" 
                  alt="SRI WAHYUNI Logo" 
                  className="w-8 h-8 rounded"
                />
                <span className="text-white font-bold text-xl">SRI WAHYUNI</span>
              </div>
              <p className="text-gray-400">
                Expert Metal Fabrication Repair dengan integrasi Meta Ads
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-semibold">Layanan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Metal Repair</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Fast Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Quality Guarantee</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-semibold">Meta Ads</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Facebook Ads</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Instagram Ads</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Performance Marketing</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-semibold">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-blue-500/20 mt-8 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-center md:text-left">
                © 2024 SRI WAHYUNI. All rights reserved.
              </p>
              <div className="flex space-x-4 mt-4 md:mt-0">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}