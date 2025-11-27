// app/page.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const images = [
  "/images/IMG_20251030_220006.jpg",
  "/images/IMG_20251103_213610.jpg",
  "/images/IMG_20251111_215311.jpg",
];

export default function Home() {
  // 各セクションで独立したランダムな画像インデックス
  const [heroImageIndex, setHeroImageIndex] = useState(
    Math.floor(Math.random() * images.length)
  );
  const [profileImageIndex, setProfileImageIndex] = useState(
    Math.floor(Math.random() * images.length)
  );
  const [heroFade, setHeroFade] = useState(false);
  const [profileFade, setProfileFade] = useState(false);

  // ヒーローセクションの画像ローテーション
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroFade(true);
      setTimeout(() => {
        // ランダムに次の画像を選ぶ（現在の画像以外）
        let nextIndex;
        do {
          nextIndex = Math.floor(Math.random() * images.length);
        } while (nextIndex === heroImageIndex && images.length > 1);
        setHeroImageIndex(nextIndex);
        setHeroFade(false);
      }, 300);
    }, 4000);

    return () => clearInterval(interval);
  }, [heroImageIndex]);

  // プロフィールセクションの画像ローテーション
  useEffect(() => {
    const interval = setInterval(() => {
      setProfileFade(true);
      setTimeout(() => {
        // ランダムに次の画像を選ぶ（現在の画像以外）
        let nextIndex;
        do {
          nextIndex = Math.floor(Math.random() * images.length);
        } while (nextIndex === profileImageIndex && images.length > 1);
        setProfileImageIndex(nextIndex);
        setProfileFade(false);
      }, 300);
    }, 5000); // ヒーローとは異なるタイミングで切り替え

    return () => clearInterval(interval);
  }, [profileImageIndex]);

  return (
    <div className="min-h-screen relative">
      {/* ヘッダー */}
      <header className="sticky top-0 z-50 bg-slate-950/60 backdrop-blur-xl border-b border-purple-900/30 shadow-lg shadow-purple-900/10">
        <div className="container mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Mameme / BathTimeRadio
            </h1>
            <nav className="flex gap-6">
              <a
                href="#about"
                className="text-slate-300 hover:text-amber-300 transition-colors duration-300 relative group"
              >
                プロフィール
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-300 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a
                href="#links"
                className="text-slate-300 hover:text-amber-300 transition-colors duration-300 relative group"
              >
                リンク
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-300 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a
                href="#apps"
                className="text-slate-300 hover:text-amber-300 transition-colors duration-300 relative group"
              >
                ミニアプリ
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-300 group-hover:w-full transition-all duration-300"></span>
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* ヒーローセクション */}
      <section className="container mx-auto px-4 py-32 relative">
        {/* 装飾的な光の効果 */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-full max-w-2xl h-64 bg-gradient-to-b from-emerald-500/10 via-cyan-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-12 max-w-6xl mx-auto">
          {/* 立ち絵 */}
          <div className="flex-shrink-0 w-full md:w-auto">
            <div className="relative w-64 h-80 md:w-80 md:h-96 mx-auto">
              <Image
                src={images[heroImageIndex]}
                alt="まめめの立ち絵"
                fill
                className={`object-contain drop-shadow-2xl transition-opacity duration-300 ${
                  heroFade ? "opacity-0" : "opacity-100"
                }`}
                priority
              />
            </div>
          </div>
          
          {/* テキストコンテンツ */}
          <div className="text-center md:text-left flex-1">
            <div className="mb-6 inline-block">
              <span className="text-6xl">🛁</span>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-emerald-300 via-cyan-300 to-purple-300 bg-clip-text text-transparent drop-shadow-lg">
              BathTimeRadio
            </h2>
            <p className="text-xl md:text-2xl text-slate-200 mb-4 font-light">
              まめめのホームページへようこそ
            </p>
            <p className="text-base md:text-lg text-slate-400 leading-relaxed">
              REALITYでBathTimeRadioとして配信活動をしています。
              <br />
              <span className="text-amber-300/80">ゆったりとした夜のお風呂時間</span>をお届けしています。
            </p>
          </div>
        </div>
      </section>

      {/* プロフィールセクション */}
      <section
        id="about"
        className="container mx-auto px-4 py-24 scroll-mt-20 relative"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              プロフィール
            </span>
          </h2>
          <div className="bg-gradient-to-br from-slate-800/40 via-indigo-900/20 to-purple-900/20 rounded-2xl p-6 md:p-10 border border-purple-900/30 backdrop-blur-sm shadow-2xl relative overflow-hidden">
            {/* 内側のグロー効果 */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
              {/* 立ち絵（プロフィール用） */}
              <div className="flex-shrink-0 w-48 h-64 md:w-56 md:h-72 relative">
                <Image
                  src={images[profileImageIndex]}
                  alt="まめめ"
                  fill
                  className={`object-contain drop-shadow-xl rounded-lg transition-opacity duration-300 ${
                    profileFade ? "opacity-0" : "opacity-100"
                  }`}
                />
              </div>
              
              {/* テキストコンテンツ */}
              <div className="flex-1">
                <p className="text-slate-200 leading-relaxed mb-6 text-lg">
                  はじめまして、<span className="text-amber-300 font-semibold">まめめ</span>と申します。
                </p>
                <p className="text-slate-300 leading-relaxed mb-6 text-lg">
                  REALITYでBathTimeRadioとして配信活動をしています。
                </p>
                <p className="text-slate-300 leading-relaxed text-lg">
                  お風呂に入りながら、ゆったりとした時間を過ごすのが好きです。
                  <br className="hidden md:block" />
                  <span className="text-cyan-300">REALITYでの配信</span>では、日常のことをお話ししています。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ミニアプリセクション */}
      <section
        id="apps"
        className="container mx-auto px-4 py-24 scroll-mt-20 relative"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              ミニアプリ
            </span>
          </h2>
          <Link
            href="/apps/todo"
            className="group block bg-gradient-to-br from-slate-800/40 via-indigo-900/20 to-purple-900/20 hover:from-slate-700/50 hover:to-indigo-800/30 rounded-2xl p-8 md:p-10 border border-purple-900/30 hover:border-purple-700/50 transition-all duration-300 backdrop-blur-sm shadow-2xl hover:shadow-purple-900/20 hover:scale-[1.02] relative overflow-hidden"
          >
            {/* 内側のグロー効果 */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="flex items-start gap-6 mb-4">
                <div className="text-5xl flex-shrink-0">✅</div>
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold mb-3 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    今日やることは3つだけ
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4 text-lg">
                    シンプルなTODOアプリです。1日にやることを3つだけ書き出して、チェックボックスで管理できます。
                  </p>
                  <p className="text-slate-400 text-sm mb-6">
                    💡 データはこの端末のブラウザ内に保存されます
                  </p>
                  <div className="inline-flex items-center gap-2 text-cyan-400 font-medium group-hover:text-cyan-300 transition-colors">
                    使ってみる
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M9 5l7 7-7 7"></path>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* リンクセクション */}
      <section
        id="links"
        className="container mx-auto px-4 py-24 scroll-mt-20 relative"
      >
        <h2 className="text-4xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            リンク
          </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <a
            href="https://t.co/kU2i8cHY1i"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-gradient-to-br from-slate-800/40 to-indigo-900/20 hover:from-slate-700/50 hover:to-indigo-800/30 rounded-xl p-8 border border-purple-900/30 hover:border-purple-700/50 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-xl hover:shadow-purple-900/20 hover:scale-105 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/10 group-hover:to-purple-500/10 transition-all duration-300"></div>
            <div className="relative z-10">
              <div className="text-3xl mb-3">🎭</div>
              <h3 className="text-xl font-semibold mb-2 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                REALITY
              </h3>
              <p className="text-slate-400">REALITY配信</p>
            </div>
          </a>
          <a
            href="https://mameme07.booth.pm/"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-gradient-to-br from-slate-800/40 to-purple-900/20 hover:from-slate-700/50 hover:to-purple-800/30 rounded-xl p-8 border border-purple-900/30 hover:border-purple-700/50 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-xl hover:shadow-purple-900/20 hover:scale-105 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 to-pink-500/0 group-hover:from-amber-500/10 group-hover:to-pink-500/10 transition-all duration-300"></div>
            <div className="relative z-10">
              <div className="text-3xl mb-3">🛍️</div>
              <h3 className="text-xl font-semibold mb-2 bg-gradient-to-r from-amber-400 to-pink-400 bg-clip-text text-transparent">
                BOOTH
              </h3>
              <p className="text-slate-400">BOOTHショップ</p>
            </div>
          </a>
          <a
            href="https://x.com/mameme_VLiver"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-gradient-to-br from-slate-800/40 to-indigo-900/20 hover:from-slate-700/50 hover:to-indigo-800/30 rounded-xl p-8 border border-purple-900/30 hover:border-purple-700/50 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-xl hover:shadow-purple-900/20 hover:scale-105 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/10 group-hover:to-blue-500/10 transition-all duration-300"></div>
            <div className="relative z-10">
              <div className="text-3xl mb-3">🐦</div>
              <h3 className="text-xl font-semibold mb-2 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                X
              </h3>
              <p className="text-slate-400">Twitter / X</p>
            </div>
          </a>
          <a
            href="https://www.instagram.com/mameme807/"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-gradient-to-br from-slate-800/40 to-purple-900/20 hover:from-slate-700/50 hover:to-purple-800/30 rounded-xl p-8 border border-purple-900/30 hover:border-purple-700/50 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-xl hover:shadow-purple-900/20 hover:scale-105 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500/0 to-purple-500/0 group-hover:from-pink-500/10 group-hover:to-purple-500/10 transition-all duration-300"></div>
            <div className="relative z-10">
              <div className="text-3xl mb-3">📷</div>
              <h3 className="text-xl font-semibold mb-2 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                Instagram
              </h3>
              <p className="text-slate-400">Instagram</p>
            </div>
          </a>
        </div>
      </section>

      {/* フッター */}
      <footer className="border-t border-purple-900/30 mt-32 relative">
        <div className="container mx-auto px-4 py-10 text-center">
          <p className="text-slate-400">
            &copy; 2024 <span className="text-amber-300">Mameme</span> / <span className="text-cyan-300">BathTimeRadio</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
