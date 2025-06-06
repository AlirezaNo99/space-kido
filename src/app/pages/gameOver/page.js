"use client";

import { useState, useEffect } from "react";
import { useScoreStore } from "../../store/scoreStore";
import { useRouter } from "next/navigation";

export default function Login() {
  const score = useScoreStore(state => state.score);
  const time = useScoreStore(state => state.time);
  const reason = useScoreStore(state => state.reason);
  const router = useRouter();


  const isValidPhone = (value) => /^09\d{9}$/.test(value);

  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 11) {
      setPhone(value);
      if (value === "") setError("");
    }
  };

  const handleSubmit = async () => {
    if (!isValidPhone(phone)) {
      setError('لطفا شماره موبایل خود را به درستی وارد کنید');
      return;
    }

    const scoreValue = score ? Number(score) : 0;  // convert string cookie to number or fallback

    try {
      console.log("Sending to API:", { phone, score: scoreValue });

      const res = await fetch('/api/save-score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone,
          score: scoreValue,
          reason,
          time,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'خطا در ذخیره‌سازی');
      }

      alert('ثبت موفقیت‌آمیز بود');
    } catch (err) {
      console.error(err);
      setError('خطایی رخ داد. لطفا دوباره تلاش کنید');
    }
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        backgroundImage: `url("/img/bg.png")`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "0px 10px",
      }}
    >
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "rgba(0,0,0,0.3)",
          zIndex: 9999,
        }}
      >
        <div
          style={{
            borderRadius: "30px",
            backgroundColor: "rgba(250,250,250,0.8)",
            padding: "20px",
            border: "solid 3px white",
            width: "90%",
            maxWidth: "400px",
            boxSizing: "border-box",
          }}
        >
          <div style={{margin:"10px 0px 20px", cursor:"pointer", textDecoration:"underline",  
                userSelect: "none",
                WebkitUserDrag: "none",   userSelect: "none",
                WebkitUserSelect: "none",
                WebkitTouchCallout: "none",}} onClick={()=> router.push("/pages/game")}>
          &#x25c0;      بازگشت به بازی 
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <img src="/img/active.png" width={150} />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginTop: "30px",
              fontSize: "16px",
              textAlign:"center"
            }}
          >
           {`${reason === "timeout"?"متاسفانه زمان شما به اتمام رسید":
            reason === "trap"?"متاسفانه به لباس های کثیف برخورد کردید":
            reason === "fell"?"متاسفانه شما سقوط کردید":
            reason === "win"?`تبریک! شما ماموریت را به اتمام رساندید. زمان باقیمانده شما : ${time} ثانیه`:
            ""}`}
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginTop: "30px",
              fontSize: "20px",
              fontWeight: "bold",
            }}
          >
            امتیاز شما : {score}
          </div>
          <a  href="/pages/leaderboard" target="_blank"><div style={{margin:"10px 0px 20px", cursor:"pointer", textDecoration:"underline", textAlign:"center", userSelect: "none",
                WebkitUserDrag: "none",   userSelect: "none",
                WebkitUserSelect: "none",
                WebkitTouchCallout: "none",}} >
             برای نمایش جدول برترین ها کلیک کنید 
          </div>
          </a>
          <div
            style={{
              marginTop: "30px",
              fontSize: "14px",
              fontWeight: "bold",
              textAlign: "right",
            }}
          >
            برای ثبت امتیاز خود و شرکت در قرعه‌کشی ، شماره موبایل خود را وارد کرده و سپس پیج اینستاگرام اکتیو را دنبال کنید.
          </div>
          <input
            value={phone}
            onChange={handlePhoneChange}
            style={{
              borderRadius: "30px",
              padding: "8px 12px",
              width: "100%",
              marginTop: "20px",
              border: "1px solid #ccc",
              direction: "ltr",
              fontFamily: "PelakFA",
              textAlign: "center"
            }}
            placeholder="شماره موبایل"
          />
          {error && (
            <div
              style={{
                color: "red",
                marginTop: "10px",
                fontWeight: "bold",
                fontSize: "13px",
              }}
            >
              {error}
            </div>
          )}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginTop: "30px",
            }}
          >
            <button
              disabled={!isValidPhone(phone)}
              style={{
                backgroundColor: isValidPhone(phone) ? "#00b36c" : "#ccc",
                color: "white",
                fontSize: "18px",
                fontWeight: "bold",
                fontFamily: "PelakFA",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                borderRadius: "20px",
                padding: "12px 0",
                border: "solid white 1px",
                boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
                cursor: isValidPhone(phone) ? "pointer" : "not-allowed",
              }}
              onClick={handleSubmit}
            >
              ثبت شماره موبایل
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
