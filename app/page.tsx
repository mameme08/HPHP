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
  const [profileImageIndex, setProfileImageIndex] = useState(
    Math.floor(Math.random() * images.length)
  );
  const [profileFade, setProfileFade] = useState(false);

  // プロフィールセクションの画像ローテーション
  useEffect(() => {
    const interval = setInterval(() => {
      setProfileFade(true);
      setTimeout(() => {
        let nextIndex;
        do {
          nextIndex = Math.floor(Math.random() * images.length);
        } while (nextIndex === profileImageIndex && images.length > 1);
        setProfileImageIndex(nextIndex);
        setProfileFade(false);
      }, 300);
    }, 5000);

    return () => clearInterval(interval);
  }, [profileImageIndex]);

  return (
    <div className="min-h-screen relative">
      {/* ヘッダー */}
      <header className="sticky top-0 z-50 bg-slate-950/60 backdrop-blur-xl border-b border-slate-800/50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-bold text-cyan-400">
              Mameme / BathTimeRadio
            </h1>
            <nav className="flex gap-4 sm:gap-6">
              <a
                href="#about"
                className="text-slate-300 hover:text-cyan-400 transition-colors duration-300 text-sm sm:text-base"
              >
                プロフィール
              </a>
              <a
                href="#links"
                className="text-slate-300 hover:text-cyan-400 transition-colors duration-300 text-sm sm:text-base"
              >
                リンク
              </a>
              <a
                href="#apps"
                className="text-slate-300 hover:text-cyan-400 transition-colors duration-300 text-sm sm:text-base"
              >
                ミニアプリ
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* ファーストビュー（Hero）セクション */}
      <section className="container mx-auto px-4 py-16 sm:py-20 md:py-24">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
            まめめ / Bath Time Radio
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 mb-6">
            お風呂でも聴ける、ゆるボイスラジオ
          </p>
          <p className="text-base sm:text-lg text-slate-400 mb-10 leading-relaxed">
            REALITYでBathTimeRadioとして配信活動をしています。
            <br />
            ゆったりとした夜のお風呂時間をお届けしています。
          </p>
          {/* メインボタン（大） */}
          <a
            href="https://t.co/kU2i8cHY1i"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full px-8 py-4 text-base font-semibold bg-cyan-500 hover:bg-cyan-600 text-white transition-all duration-300 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 w-full sm:w-auto"
          >
            REALITYで配信を聴く
          </a>
        </div>
      </section>

      {/* リンクセクション */}
      <section
        id="links"
        className="container mx-auto px-4 py-12 sm:py-16 scroll-mt-20"
      >
        <div className="max-w-4xl mx-auto space-y-12">
          {/* 今すぐ聴く */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-white">
              今すぐ聴く
            </h3>
            <div className="max-w-md mx-auto">
              <a
                href="https://t.co/kU2i8cHY1i"
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 shadow-lg shadow-black/20 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-4xl mb-4">🎭</div>
                <h4 className="text-xl font-semibold mb-2 text-white">REALITY</h4>
                <p className="text-slate-400 mb-4 leading-relaxed">
                  REALITYでの配信をチェック
                </p>
                <div className="inline-flex items-center gap-2 text-cyan-400 font-medium group-hover:text-cyan-300 transition-colors">
                  配信を見る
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
              </a>
            </div>
          </div>

          {/* 応援・作品 */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-white">
              応援・作品
            </h3>
            <div className="max-w-md mx-auto">
              <a
                href="https://mameme07.booth.pm/"
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 shadow-lg shadow-black/20 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-4xl mb-4">🛍️</div>
                <h4 className="text-xl font-semibold mb-2 text-white">BOOTH</h4>
                <p className="text-slate-400 mb-4 leading-relaxed">
                  BOOTHで音声作品をチェック
                </p>
                <div className="inline-flex items-center justify-center rounded-lg px-6 py-2 text-sm font-medium border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 transition-all duration-300">
                  作品を見る
                </div>
              </a>
            </div>
          </div>

          {/* フォローする */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-white">
              フォローする
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              <a
                href="https://x.com/mameme_VLiver"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5 shadow-lg shadow-black/20 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-2xl">🐦</div>
                <div className="flex-1">
                  <h4 className="font-semibold text-white mb-1">X</h4>
                  <p className="text-sm text-slate-400">Twitter / X</p>
                </div>
                <svg
                  className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition-colors"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M9 5l7 7-7 7"></path>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/mameme807/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5 shadow-lg shadow-black/20 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-2xl">📷</div>
                <div className="flex-1">
                  <h4 className="font-semibold text-white mb-1">Instagram</h4>
                  <p className="text-sm text-slate-400">Instagram</p>
                </div>
                <svg
                  className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition-colors"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M9 5l7 7-7 7"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* プロフィールセクション */}
      <section
        id="about"
        className="container mx-auto px-4 py-12 sm:py-16 scroll-mt-20"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center text-white">
            プロフィール
          </h2>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 md:p-10 shadow-lg shadow-black/20 relative overflow-hidden">
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center">
              {/* 立ち絵（プロフィール用） */}
              <div className="flex-shrink-0 w-40 h-56 sm:w-48 sm:h-64 md:w-56 md:h-72 relative">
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
              <div className="flex-1 text-center md:text-left">
                <p className="text-slate-200 leading-relaxed mb-4 text-base sm:text-lg">
                  はじめまして、<span className="text-cyan-400 font-semibold">まめめ</span>と申します。
                </p>
                <p className="text-slate-300 leading-relaxed mb-4 text-base sm:text-lg">
                  REALITYでBathTimeRadioとして配信活動をしています。
                </p>
                <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
                  お風呂が好きで、スポーツは野球が好きです。
                  <br className="hidden md:block" />
                  <span className="text-cyan-400">REALITYでの配信</span>では、日常のことをお話ししています。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ミニアプリセクション */}
      <section
        id="apps"
        className="container mx-auto px-4 py-12 sm:py-16 scroll-mt-20"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center text-white">
            ミニアプリ
          </h2>
          <Link
            href="/apps/todo"
            className="group block rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 md:p-10 shadow-lg shadow-black/20 hover:bg-white/10 transition-all duration-300"
          >
            <div className="flex items-start gap-4 sm:gap-6">
              <div className="text-4xl sm:text-5xl flex-shrink-0">✅</div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 text-white">
                  今日やることは3つだけ
                </h3>
                <p className="text-slate-300 leading-relaxed mb-4 text-base sm:text-lg">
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
          </Link>
        </div>
      </section>

      {/* フッター */}
      <footer className="border-t border-slate-800/50 mt-16 sm:mt-20 mb-8 sm:mb-12">
        <div className="container mx-auto px-4 py-8 sm:py-10 text-center">
          <p className="text-sm sm:text-base text-slate-400 mb-4">
            🛁 今日もお疲れさま。湯船のお供にどうぞ。
          </p>
          <p className="text-xs sm:text-sm text-slate-500">
            &copy; 2024 <span className="text-cyan-400">Mameme</span> / <span className="text-cyan-400">BathTimeRadio</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
