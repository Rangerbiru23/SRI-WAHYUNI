'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, FileText, Shield, AlertTriangle, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function TermsAndConditions() {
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
                  <FileText className="w-5 h-5 text-white" />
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
              <Shield className="w-4 h-4 mr-2" />
              Legal Agreement
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Terms and Conditions
            </h1>
            <p className="text-xl text-gray-300">
              Syarat dan Ketentuan Layanan SRI WAHYUNI - Metal Fabrication Repair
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
                  <FileText className="w-6 h-6 mr-3 text-blue-400" />
                  Pendahuluan
                </h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    Selamat datang di SRI WAHYUNI. Syarat dan Ketentuan ini ("Syarat") mengatur penggunaan layanan 
                    reparasi produk logam frikanasi dan layanan Meta Ads yang disediakan oleh SRI WAHYUNI.
                  </p>
                  <p>
                    Dengan mengakses atau menggunakan layanan kami, Anda setuju untuk terikat oleh Syarat ini. 
                    Jika Anda tidak setuju dengan Syarat ini, jangan gunakan layanan kami.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Services */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-purple-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                  <CheckCircle className="w-6 h-6 mr-3 text-purple-400" />
                  Layanan Kami
                </h2>
                <div className="space-y-6 text-gray-300">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Metal Fabrication Repair</h3>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Reparasi berbagai jenis produk logam frikanasi</li>
                      <li>Konsultasi teknis dan evaluasi kerusakan</li>
                      <li>Estimasi biaya dan waktu pengerjaan</li>
                      <li>Garansi layanan sesuai kesepakatan</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Meta Ads Services</h3>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Manajemen kampanye Facebook Ads</li>
                      <li>Optimasi Instagram Ads</li>
                      <li>Analisis performa dan reporting</li>
                      <li>Strategi pemasaran digital</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* User Responsibilities */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-cyan-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                  <Shield className="w-6 h-6 mr-3 text-cyan-400" />
                  Tanggung Jawab Pengguna
                </h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    Sebagai pengguna layanan SRI WAHYUNI, Anda setuju untuk:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Memberikan informasi yang akurat dan lengkap</li>
                    <li>Mematuhi semua perjanjian dan jadwal yang disepakati</li>
                    <li>Melakukan pembayaran tepat waktu sesuai kesepakatan</li>
                    <li>Tidak menggunakan layanan untuk kegiatan ilegal</li>
                    <li>Memberikan informasi yang cukup untuk reparasi produk</li>
                    <li>Mematuhi ketentuan platform Meta (Facebook, Instagram)</li>
                    <li>Menjaga kerahasiaan informasi bisnis</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Payment Terms */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-blue-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">Syarat Pembayaran</h2>
                <div className="space-y-4 text-gray-300">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Metal Fabrication Repair</h3>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>DP minimum 50% dari total biaya reparasi</li>
                      <li>Pelunasan sebelum pengambilan barang</li>
                      <li>Pembayaran dapat dilakukan tunai atau transfer</li>
                      <li>Estimasi biaya berlaku selama 7 hari</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Meta Ads Services</h3>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Pembayaran bulanan di muka</li>
                      <li>Biaya iklan tidak termasuk dalam jasa management</li>
                      <li>Minimum kontrak 3 bulan untuk layanan Meta Ads</li>
                      <li>Pembatalan 30 hari sebelum periode berakhir</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Warranty */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-purple-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">Garansi dan Kualitas</h2>
                <div className="space-y-4 text-gray-300">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Garansi Reparasi</h3>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Garansi 30 hari untuk hasil reparasi</li>
                      <li>Garansi tidak berlaku untuk kerusakan akibat kesalahan penggunaan</li>
                      <li>Garansi meliputi pengerjaan ulang tanpa biaya tambahan</li>
                      <li>Klaim garansi harus disertai bukti transaksi</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Kualitas Layanan</h3>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Standar kualitas industri yang tinggi</li>
                      <li>Penggunaan material dan suku cadang berkualitas</li>
                      <li>Teknisi berpengalaman dan bersertifikat</li>
                      <li>Proses quality control yang ketat</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Limitation of Liability */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-cyan-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                  <AlertTriangle className="w-6 h-6 mr-3 text-cyan-400" />
                  Pembatasan Tanggung Jawab
                </h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    SRI WAHYUNI tidak bertanggung jawab atas:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Kerugian tidak langsung, insidental, atau konsekuensial</li>
                    <li>Kehilangan data atau informasi bisnis</li>
                    <li>Kerusakan akibat force majeure (bencana alam, dll)</li>
                    <li>Hasil kampanye Meta Ads yang tidak sesuai target</li>
                    <li>Keterlambatan akibat faktor di luar kendali kami</li>
                    <li>Kerusakan yang terjadi setelah barang diambil pelanggan</li>
                  </ul>
                  <p>
                    Tanggung jawab maksimal kami terbatas pada biaya layanan yang telah dibayar.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Intellectual Property */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-blue-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">Hak Kekayaan Intelektual</h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    Semua konten, merek dagang, dan hak kekayaan intelektual terkait layanan SRI WAHYUNI 
                    adalah milik kami dan dilindungi oleh hukum yang berlaku.
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Nama "SRI WAHYUNI" adalah merek dagang terdaftar</li>
                    <li>Konten website dan materi pemasaran dilindungi hak cipta</li>
                    <li>Metode dan proses reparasi adalah rahasia dagang</li>
                    <li>Strategi Meta Ads yang dikembangkan untuk klien tetap milik klien</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Termination */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-purple-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">Pengakhiran Layanan</h2>
                <div className="space-y-4 text-gray-300">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Pengakhiran oleh Pelanggan</h3>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Pemberitahuan tertulis 30 hari sebelumnya</li>
                      <li>Pelunasan semua biaya yang masih tertunda</li>
                      <li>Pengambilan barang yang sedang dalam proses reparasi</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Pengakhiran oleh SRI WAHYUNI</h3>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Pelanggaran Syarat dan Ketentuan</li>
                      <li>Pembayaran yang terlambat lebih dari 30 hari</li>
                      <li>Penggunaan layanan untuk kegiatan ilegal</li>
                      <li>Perilaku yang merugikan reputasi perusahaan</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Dispute Resolution */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-cyan-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">Penyelesaian Sengketa</h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    Semua sengketa yang timbul dari atau berkaitan dengan Syarat dan Ketentuan ini akan 
                    diselesaikan melalui:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Negosiasi damai terlebih dahulu</li>
                    <li>Mediasi dengan pihak ketiga netral</li>
                    <li>Arbitrase jika mediasi gagal</li>
                    <li>Pengadilan negeri Jember sebagai yurisdiksi terakhir</li>
                  </ul>
                  <p>
                    Hukum yang berlaku adalah hukum Republik Indonesia.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-blue-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">Hubungi Kami</h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    Jika Anda memiliki pertanyaan tentang Syarat dan Ketentuan ini, silakan hubungi kami:
                  </p>
                  <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
                    <p className="font-semibold text-white mb-2">SRI WAHYUNI</p>
                    <p>📍 Dusun Klanceng, Desa/Kelurahan Ajung, Kec. Ajung, Kab. Jember, Provinsi Jawa Timur</p>
                    <p>📞 085285703582</p>
                    <p>📧 info@sriwahuni.com</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Agreement */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-purple-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">Persetujuan</h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    Dengan menggunakan layanan SRI WAHYUNI, Anda menyatakan bahwa:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Anda telah membaca, memahami, dan menyetujui Syarat dan Ketentuan ini</li>
                    <li>Anda memiliki kapasitas hukum untuk mengikatkan diri dalam perjanjian ini</li>
                    <li>Anda akan mematuhi semua ketentuan yang berlaku</li>
                    <li>Informasi yang Anda berikan adalah akurat dan lengkap</li>
                  </ul>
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