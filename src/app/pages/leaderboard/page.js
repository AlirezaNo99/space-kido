'use client';

import { useEffect, useState } from 'react';
import { useRouter } from "next/navigation";

export default function LeaderboardPage() {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await fetch('/api/leaderboard');
        const data = await res.json();
        setScores(data);
      } catch (err) {
        console.error("Failed to load leaderboard:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  return (
    <div
      style={{
        height: '100vh',
        backgroundImage: `url("/img/bg.jpg")`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        padding: '0px 10px',
        color: "black",
        flexDirection: "column",
        overflowY: "auto"
      }}>

      {loading ? (
        // 🔄 Spinner while loading
        <div style={{
          height: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <div style={{
            border: '6px solid #f3f3f3',
            borderTop: '6px solid #3498db',
            borderRadius: '50%',
            width: '50px',
            height: '50px',
            animation: 'spin 1s linear infinite'
          }} />
          <style>
            {`@keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }`}
          </style>
        </div>
      ) : (
        // ✅ Leaderboard Content
        <>
          <div
            style={{
              borderRadius: '30px',
              backgroundColor: 'rgba(250,250,250,0.8)',
              padding: '10px',
              border: 'solid 3px white',
              padding: "0px 10px",
              width: "100%", maxWidth: "800px",
              margin: "20px auto"
            }}
          >
            <div style={{ margin: "10px 0px 20px", cursor: "pointer", textDecoration: "underline" }} onClick={() => router.push("/pages/game")}>
              &#x25c0; بازگشت به بازی
            </div>
            <h1 style={{ marginTop: "20px", fontSize: '24px', fontWeight: 'bold', textAlign: 'center' }}>🏆 جدول برترین‌ها</h1>
            <ul style={{ marginTop: '30px', padding: '0' }}>
              <li style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '10px 15px',
                borderBottom: '1px solid #eee',
                fontSize: '12px',
                backgroundColor: 'transparent',
              }}>
                <span>رتبه</span>
                <span>شماره تماس</span>
                <span>زمان باقی مانده (ثانیه)</span>
                <span>امتیاز</span>
              </li>
              {scores && scores.length > 0 && scores.map((item, index) => (
                <li
                  key={item.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '10px 15px',
                    borderBottom: index + 1 !== scores.length ? '1px solid #eee' : "",
                    fontSize: '12px',
                    backgroundColor: index < 3 ? '#f0f8ff' : 'transparent',
                  }}
                >
                  <span>#{index + 1}</span>
                  <span>{item.phone.replace(/^(\d{4})\d{3}(\d{4})$/, '$1***$2')}</span>
                  <span>{item.time}</span>
                  <span>{item.score}</span>
                </li>
              ))}
            </ul>
          </div>

          <div style={{
            marginTop: '70px',
            fontSize: '16px',
            fontWeight: 'bold',
            gap: '8px',
            textAlign: 'center',
            color: "white"
          }}>
            : برای خرید پاد لباسشویی اکتیو با تخفیف کلیک کنید
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            margin: '30px 0px',
            fontSize: '14px',
            fontWeight: 'bold',
            gap: '8px',
            textAlign: 'right',
          }}>
            <a href='https://www.digikala.com/fresh/product/dkp-18234004/...' target="_blank">
              <button style={{
                backgroundColor: '#ed1944',
                color: 'white',
                fontSize: '18px',
                fontWeight: 'bold',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '160px',
                borderRadius: '20px',
                padding: '10px 0px',
                border: 'solid white 1px',
                boxShadow: 'rgba(99, 99, 99, 0.2) 0px 2px 8px 0px',
                fontFamily: "PelakFA",
              }}>
                خرید از دیجیکالا
              </button>
            </a>

            <a href='http://d.snpx.link/onu2' target="_blank">
              <button style={{
                backgroundColor: '#06d86c',
                color: 'white',
                fontSize: '18px',
                fontWeight: 'bold',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '160px',
                borderRadius: '20px',
                padding: '10px 0px',
                border: 'solid white 1px',
                boxShadow: 'rgba(99, 99, 99, 0.2) 0px 2px 8px 0px',
                fontFamily: "PelakFA",
              }}>
                خرید از اسنپ
              </button>
            </a>
          </div>
        </>
      )}
    </div>
  );
}
