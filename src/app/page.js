'use client'; // <-- this is required at the top for client components

import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();

  return (
    <div
      style={{
        width: '100%',
        backgroundImage: `url("/img/bg.png")`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '30px 10px',
      }}
    >
      <div
        style={{
          borderRadius: '30px',
          backgroundColor: 'rgba(250,250,250,0.8)',
          padding: '10px',
          border: 'solid 3px white',
 
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <img src="/img/active.png" width={150} />
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '30px',
            fontSize: '20px',
            fontWeight: 'bold',
          }}
        >
          به سرزمین پاد خوش اومدی
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '30px',
            fontSize: '14px',
            fontWeight: 'bold',
            gap: '8px',
            textAlign: 'right',
          }}
        >
          <div>
            <img src="/img/pod.png" width={50} />
          </div>
          <div>برای دریافت امتیاز در بازی، پاد های اکتیو رو جمع کن</div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '30px',
            fontSize: '14px',
            fontWeight: 'bold',
            gap: '8px',
            textAlign: 'right',
          }}
        >
          <div>
            <img src="/img/trap.png" width={50} />
          </div>
          <div>برای جلوگیری از باختن در بازی، از برخورد به لباس های کثیف خودداری کن</div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '60px',
          }}
        >
          <button
            style={{
              backgroundColor: '#00b36c',
              color: 'white',
              fontSize: '20px',
              fontWeight: 'bold',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '200px',
              borderRadius: '20px',
              padding: '10px 0px',
              border: 'solid white 1px',
              boxShadow: 'rgba(99, 99, 99, 0.2) 0px 2px 8px 0px',
              fontFamily: "PelakFA",
            }}
            onClick={() => {
              router.push('/pages/game');
            }}
          >
            بزن بریم
          </button>

        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'end',
            alignItems: 'center',
            marginTop: '60px',
            fontSize: '20px',
            borderTop: "2px white solid",
            paddingTop: "20px"
          }}
        >
          : جوایز قرعه کشی
        </div>
        <div
          style={{
            marginTop: '30px',
            fontSize: '14px',
            fontWeight: 'bold',
            textAlign: 'right',
          }}
        >
          Galaxy S24 گوشی سامسونگ 
        </div>
        <div
          style={{
            marginTop: '20px',
            fontSize: '14px',
            fontWeight: 'bold',
            textAlign: 'right',
          }}
        >
          Galaxy Watch 6 ساعت هوشمند سامسونگ
        </div>
        <div
          style={{
            margin: '20px 0px',
            fontSize: '14px',
            fontWeight: 'bold',
            textAlign: 'right',
          }}
        >
          Redmi buds 4 pro هندزفری شیائومی
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'end',
            alignItems: 'center',
            marginTop: '60px',
            fontSize: '14px',
            borderTop: "2px white solid",
            paddingTop: "20px"
          }}
        >
          : برای کسب امتیاز بیشتر در قرعه کشی حتما اینستاگرام اکتیو رو دنبال کن  
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '60px',
          }}
        >
          <a href="https://www.instagram.com/active.ir/" target="_blank">
          
          <button
            style={{
              backgroundColor: '#dd2a7b',
              color: 'white',
              fontSize: '14px',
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
            }}
           
          >
            اینستاگرام اکتیو
          </button>
          </a>

        </div>
      </div>
    </div>
  );
}
