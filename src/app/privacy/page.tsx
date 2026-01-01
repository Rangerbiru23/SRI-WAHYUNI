'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Shield, Eye, Database, Lock } from 'lucide-react'
import Link from 'next/link'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm z-50 border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" className="text-white hover:text-blue-400">
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Kembali
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="text-white font-bold text-xl">SRI WAHYUNI</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center space-y-4 mb-12">
            <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white border-none">
              <Lock className="w-4 h-4 mr-2" />
              Legal Document
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Privacy Policy
            </h1>
            <p className="text-xl text-gray-300">
              Kebijakan Privasi SRI WAHYUNI - Metal Fabrication Repair
            </p>
            <p className="text-gray-400">
              Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Content */}
          <div className="space-y-8">
            {/* Introduction */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-blue-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                  <Eye className="w-6 h-6 mr-3 text-blue-400" />
                  Pendahuluan
                </h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    Selamat datang di SRI WAHYUNI. Kami sangat memperhatikan privasi Anda dan berkomitmen untuk melindungi data pribadi Anda. 
                    Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi Anda ketika Anda 
                    menggunakan layanan reparasi produk logam frikanasi dan layanan Meta Ads kami.
                  </p>
                  <p>
                    Dengan menggunakan layanan kami, Anda menyetujui praktik-praktik yang dijelaskan dalam kebijakan ini.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Information Collection */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-purple-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                  <Database className="w-6 h-6 mr-3 text-purple-400" />
                  Informasi yang Kami Kumpulkan
                </h2>
                <div className="space-y-6 text-gray-300">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Informasi Pribadi</h3>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Nama lengkap</li>
                      <li>Nomor telepon (085285703582 untuk kontak)</li>
                      <li>Alamat email</li>
                      <li>Alamat lengkap (Dusun Klanceng, Desa/Kelurahan Ajung, Kec. Ajung, Kab. Jember, Provinsi Jawa Timur)</li>
                      <li>Informasi bisnis dan perusahaan</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Informasi Layanan</h3>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Detail produk logam yang akan diperbaiki</li>
                      <li>Riwayat reparasi dan layanan</li>
                      <li>Informasi pembayaran dan transaksi</li>
                      <li>Data Meta Ads dan kampanye pemasaran</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Informasi Teknis</h3>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Alamat IP dan informasi perangkat</li>
                      <li>Data penggunaan website</li>
                      <li>Cookie dan teknologi pelacakan</li>
                      <li>Informasi analitik dan performa</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Information Usage */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-cyan-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                  <Shield className="w-6 h-6 mr-3 text-cyan-400" />
                  Penggunaan Informasi
                </h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    Kami menggunakan informasi yang kami kumpulkan untuk:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Menyediakan layanan reparasi produk logam frikanasi</li>
                    <li>Mengelola kampanye Meta Ads untuk promosi bisnis Anda</li>
                    <li>Mengkomunikasikan informasi layanan dan pembaruan</li>
                    <li>Memproses pembayaran dan transaksi</li>
                    <li>Memperbaiki dan mengembangkan layanan kami</li>
                    <li>Mematuhi kewajiban hukum dan peraturan</li>
                    <li>Melindungi keamanan dan integritas layanan kami</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Data Sharing */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-blue-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">Berbagi Informasi</h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    Kami tidak menjual, memperdagangkan, atau menyewakan informasi pribadi Anda kepada pihak ketiga. 
                    Kami hanya berbagi informasi Anda dalam keadaan berikut:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Dengan persetujuan Anda yang eksplisit</li>
                    <li>Untuk memproses layanan yang Anda minta</li>
                    <li>Dengan penyedia layanan Meta (Facebook, Instagram) untuk kampanye iklan</li>
                    <li>Untuk mematuhi hukum atau perintah pengadilan</li>
                    <li>Untuk melindungi hak, properti, atau keselamatan kami atau orang lain</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Data Security */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-purple-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">Keamanan Data</h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    SRI WAHYUNI berkomitmen untuk melindungi keamanan informasi pribadi Anda. Kami menerapkan:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Enkripsi data yang kuat</li>
                    <li>Akses terbatas ke informasi pribadi</li>
                    <li>Prosedur keamanan fisik dan teknis</li>
                    <li>Monitoring keamanan berkelanjutan</li>
                    <li>Pelatihan staf tentang privasi data</li>
                  </ul>
                  <p>
                    Namun, harap diingat bahwa tidak ada metode transmisi internet atau penyimpanan elektronik yang 100% aman.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Your Rights */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-cyan-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">Hak Anda</h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    Anda memiliki hak untuk:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Mengakses informasi pribadi yang kami simpan tentang Anda</li>
                    <li>Memperbarui atau mengoreksi informasi yang tidak akurat</li>
                    <li>Menghapus informasi pribadi Anda (dengan batasan tertentu)</li>
                    <li>Menolak pemrosesan informasi pribadi Anda</li>
                    <li>Meminta salinan informasi pribadi Anda</li>
                    <li>Menarik persetujuan kapan saja</li>
                  </ul>
                  <p>
                    Untuk menggunakan hak ini, silakan hubungi kami melalui informasi kontak yang tersedia.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Cookies */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-blue-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">Kebijakan Cookie</h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    Kami menggunakan cookie dan teknologi serupa untuk:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Meningkatkan pengalaman pengguna</li>
                    <li>Menganalisis penggunaan website</li>
                    <li>Mempersonalisasi konten dan iklan</li>
                    <li>Melacak efektivitas kampanye Meta Ads</li>
                  </ul>
                  <p>
                    Anda dapat mengontrol penggunaan cookie melalui pengaturan browser Anda.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-purple-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">Hubungi Kami</h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini atau praktik privasi kami, 
                    silakan hubungi kami:
                  </p>
                  <div className="bg-slate-700/50 rounded-lg p-4 border border-blue-500/20">
                    <p className="font-semibold text-white mb-2">SRI WAHYUNI</p>
                    <p>📍 Dusun Klanceng, Desa/Kelurahan Ajung, Kec. Ajung, Kab. Jember, Provinsi Jawa Timur</p>
                    <p>📞 085285703582</p>
                    <p>📧 info@sriwahuni.com</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Changes */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-cyan-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">Perubahan Kebijakan</h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Perubahan akan 
                    diposting di halaman ini dengan tanggal "Terakhir diperbarui" yang baru.
                  </p>
                  <p>
                    Perubahan signifikan akan diberitahukan kepada Anda melalui email atau notifikasi lainnya.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-blue-500/20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">
              © 2024 SRI WAHYUNI. All rights reserved.
            </p>
            <div className="flex justify-center space-x-6 mt-4">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}