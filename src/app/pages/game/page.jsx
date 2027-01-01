"use client";
import { useEffect, useRef, useState } from "react";
import "../../globals.css";
import { useScoreStore } from "../../store/scoreStore";
import { useRouter } from "next/navigation";
export default function Home() {
  const jumpIcon =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeCAYAAAA7MK6iAAAACXBIWXMAAAsTAAALEwEAmpwYAAABM0lEQVR4nO3WPS8FQRSA4UejUFEQhY9OofArXKH1C/wK1AqlSk2ic1sVbkWEoPEVDQUSUSl8FBpXNjlXNptLY3cS4U1OJjOb7Jszc2bP8s8vZBgNvGAbQ6nEDTRzsZVK/FwQP6USb5eV8V7hRVmcYxQjWMcj7jAVZ7wVmW/+5Ix3C9IVdGEGr4VntyqkC6ttdiGLm6qkfTj5QvqO6aqkZyF5aCNeqELai9MQXGKpIL2PIyidoxCcRebFSr/CLMbKFu/jOKTi+jS/iAvUVMT1N+JWbMSdLpVam6zX0I25aBDNGOfRWaa8B4s5STNqIZMMoJ5bP1AB/VjGW0iyDFuMx+f1EB1VyDMmcts7KDH1kGdjUgZy/XgytXwu1zqT0hlVnBXUP9+yF38dqeafZIs7Cef+Fh8tIJK6OpKR4wAAAABJRU5ErkJggg==";

  const rightIcon =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAAAsTAAALEwEAmpwYAAAA2ElEQVR4nO3ZOwrCUBRF0T0BcQJi69AEG7UyoBOyiDPzX2lzRYhgkSIGeXnJOQtunbuTFPmAmZmZmZnZAIyqkbAAntWsEXAG4msKBi5qZodYcAw5OtSiQy061KJDLTrUoiNl9BQogXuLA3c5RdvYUwbLJ4suM1g6afQtg4WTRseAZqUW/GjyPt31kg6m/UlYNrmlrxlcmX/MhoYOSrFvM+CoEvsxAfbARSE2F7/Gbum5UIpFLRa1WNRiUYtFLRa1WGo+M/X6oaKJudrv0rdxNWZmZmZmZiT1Avbp6yAFGHJKAAAAAElFTkSuQmCC";
  const leftIcon =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeCAYAAAA7MK6iAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAhklEQVR4nO2WOwqAMBAFBz8XEJKb6aktRFt7LfUEsQkiaCrJruAOvCLVQMK+DRjGXymAWlrqgQGYgVJK6oARCDGNhjRIiN2DNLvYJaRZxR6YEtK3WYFOWhpi9qfJ6DNLQ+q51MRe4Kq3VAnllC9A+7lxUi0Q1cpUXRKqa/H6EajOk2EY3DkANGS6e2z3DR0AAAAASUVORK5CYII=";

  const canvasRef = useRef(null);
  const gameFinishedRef = useRef(false);
  const endingRef = useRef(null);

  const router = useRouter();

  const [countdown, setCountdown] = useState(70);
  const countdownRef = useRef(countdown);

  countdownRef.current = countdown;

  let score = 0;
  const setScore = useScoreStore((state) => state.setScore);
  const setTimeRemaining = useScoreStore((state) => state.setTime);
  const setGameOverReason = useScoreStore((state) => state.setReason);
  const submitScore = (score, reason = "unknown", time = 0) => {
    if (gameFinishedRef.current) return;
    gameFinishedRef.current = true;
    endingRef.current = { reason, startedAt: performance.now() };
    setScore(score);
    setGameOverReason(reason);
    setTimeRemaining(time);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const c = canvas.getContext("2d");
    if (!c) return;
    gameFinishedRef.current = false;
    endingRef.current = null;

    canvas.width = 1024;
    canvas.height = 576;

    function resizeCanvas() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const aspect = 1024 / 576;
      let width = vw;
      let height = vw / aspect;
      if (height > vh) {
        height = vh;
        width = vh * aspect;
      }
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const platImg = "/img/platform.png";
    const platTallImg = "/img/platformSmallTall.png";
    const hills = "/img/hills.png";
    const spriteRunLeft = "/img/spriteRunLeft.png";
    const spriteRunRight = "/img/spriteRunRight.png";
    const spriteStandLeft = "/img/spriteStandLeft.png";
    const spriteStandRight = "/img/spriteStandRight.png";
    const background = "/img/background.jpg";
    const pod = "/img/pod.png";
    const dwtrapImage = "/img/trap.png";
    const dwtrap2Image = "/img/trap-2.png";

    const gravity = 0.5;
    function createImage(imageSrc) {
      const image = new window.Image();
      image.src = imageSrc;
      return image;
    }

    class Player {
      constructor() {
        this.speed = 8;
        this.position = { x: 100, y: 100 };
        this.velocity = { x: 0, y: 0 };
        this.width = 66;
        this.height = 150;
        this.image = createImage(spriteStandRight);
        this.frames = 0;
        this.sprites = {
          stand: {
            right: createImage(spriteStandRight),
            left: createImage(spriteStandLeft),
            cropWidth: 177,
            width: 66,
          },
          run: {
            right: createImage(spriteRunRight),
            left: createImage(spriteRunLeft),
            cropWidth: 341,
            width: 127.875,
          },
        };
        this.currentSprite = this.sprites.stand.right;
        this.currentCropWidth = 177;
        this.jumpCount = 0;
      }
      draw() {
        c.drawImage(
          this.currentSprite,
          this.currentCropWidth * this.frames,
          0,
          this.currentCropWidth,
          400,
          this.position.x,
          this.position.y,
          this.width,
          this.height,
        );
      }
      update() {
        this.frames++;
        if (
          (this.frames > 59 &&
            this.currentSprite === this.sprites.stand.right) ||
          this.currentSprite === this.sprites.stand.left
        ) {
          this.frames = 0;
        } else if (
          this.frames > 29 &&
          (this.currentSprite === this.sprites.run.right ||
            this.currentSprite === this.sprites.run.left)
        ) {
          this.frames = 0;
        }
        this.draw();
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;

        if (this.position.y + this.height + this.velocity.y <= canvas.height) {
          this.velocity.y += gravity;
        }
      }
    }

    class Platform {
      constructor({ x, y, image }) {
        this.position = { x, y };
        this.image = image;
        this.width = image.width;
        this.height = image.height;
      }
      draw() {
        c.drawImage(this.image, this.position.x, this.position.y);
      }
    }

    class GenericObject {
      constructor({ x, y, image }) {
        this.position = { x, y };
        this.image = image;
        this.width = image.width;
        this.height = image.height;
      }
      draw() {
        c.drawImage(this.image, this.position.x, this.position.y);
      }
    }
    class Coin {
      constructor({ x, y, radius = 30 }) {
        this.position = { x, y };
        this.radius = radius;
        this.collected = false;
        this.rotation = 0;
      }

      draw() {
        if (this.collected) return;

        if (podImgLoaded) {
          c.save();
          c.translate(this.position.x, this.position.y);
          c.rotate(this.rotation);
          c.drawImage(
            podImg,
            -this.radius,
            -this.radius,
            this.radius * 2,
            this.radius * 2,
          );
          c.restore();
        } else {
          c.beginPath();
          c.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2);
          c.fillStyle = "yellow";
          c.fill();
          c.closePath();
        }
      }

      update() {
        this.draw();
        this.rotation -= 0.1;
      }

      isCollected(player) {
        return (
          !this.collected &&
          player.position.x < this.position.x + this.radius &&
          player.position.x + player.width > this.position.x - this.radius &&
          player.position.y < this.position.y + this.radius &&
          player.position.y + player.height > this.position.y - this.radius
        );
      }
    }
    class Trap {
      constructor({ x, y, image }) {
        this.position = { x, y };
        this.image = image;
        this.width = 100;
        this.height = 75;
        this.collected = false;
      }
      draw() {
        c.drawImage(
          this.image,
          this.position.x,
          this.position.y,
          this.width,
          this.height,
        );
      }
      update() {
        this.draw();
      }
      isCollected(player) {
        const buffer = 20;
        return (
          !this.collected &&
          player.position.x < this.position.x + this.width - buffer &&
          player.position.x + player.width > this.position.x + buffer &&
          player.position.y < this.position.y + this.height - buffer &&
          player.position.y + player.height > this.position.y + buffer
        );
      }
    }
    const platformImage = createImage(platImg);
    const trapImg = createImage(dwtrapImage);
    const trapImg2 = createImage(dwtrap2Image);

    const platformTallImage = createImage(platTallImg);
    const podImg = createImage(pod);

    let podImgLoaded = false;
    podImg.onload = () => {
      podImgLoaded = true;
    };
    let player;
    let platforms = [];
    let traps = [];
    let genericObjects = [];
    let coins = [];
    let lastKey;
    let keys = {
      right: { pressed: false },
      left: { pressed: false },
    };
    let scrollOffset = 0;

    function init() {
      score = 0;
      player = new Player();
      platforms = [
        new Platform({
          x: platformImage.width * 4 + 320,
          y: 355,
          image: platformTallImage,
        }),
        new Platform({ x: -1, y: 470, image: platformImage }),
        new Platform({
          x: platformImage.width - 3,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 2 - 6,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 3 + 300,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 4 + 300 - 2,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 5 + 800,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 8,
          y: 300,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 9 - 4,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 10 - 6,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 11 - 8,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 12 + 400,
          y: 350,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 12 + 550,
          y: 230,
          image: platformTallImage,
        }),
        new Platform({
          x: platformImage.width * 13 + 140,
          y: 230,
          image: platformTallImage,
        }),

        new Platform({
          x: platformImage.width * 12 - 10,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 13 - 12,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 14 - 14,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 15 - 16,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 16,
          y: 350,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 16 + 200,
          y: 225,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 17 + 420,
          y: 225,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 18 + 100,
          y: 350,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 16 - 18,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 17 - 20,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 18 - 22,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 19 - 24,
          y: 470,
          image: platformImage,
        }),

        new Platform({
          x: platformImage.width * 21 - 28,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 22 - 30,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 23 + 100,
          y: 300,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 24 + 98,
          y: 300,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 25 + 96,
          y: 300,
          image: platformImage,
        }),

        new Platform({
          x: platformImage.width * 27 - 34,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 28 - 36,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 29 - 38,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 30 - 40,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 30,
          y: 350,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 30 + 200,
          y: 225,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 31 + 420,
          y: 225,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 32 + 100,
          y: 350,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 31 - 42,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 32 - 44,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 33 - 46,
          y: 470,
          image: platformImage,
        }),

        new Platform({
          x: platformImage.width * 34 - 48,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 34,
          y: 345,
          image: platformTallImage,
        }),
        new Platform({
          x: platformImage.width * 35 - 50,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 36 - 52,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 37 - 54,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 38 - 30,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 39 - 32,
          y: 470,
          image: platformImage,
        }),

        new Platform({
          x: platformImage.width * 40 - 60,
          y: 300,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 41 - 62,
          y: 470,
          image: platformImage,
        }),

        new Platform({
          x: platformImage.width * 43 - 66,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 44 - 68,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 45 - 70,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 46 - 72,
          y: 470,
          image: platformImage,
        }),

        new Platform({
          x: platformImage.width * 47 - 74,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 48 - 76,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 49 - 78,
          y: 470,
          image: platformImage,
        }),
        new Platform({
          x: platformImage.width * 50 - 80,
          y: 470,
          image: platformImage,
        }),
      ];
      genericObjects = [
        new GenericObject({
          x: -1,
          y: -1,
          image: createImage(background),
        }),
        new GenericObject({
          x: -1,
          y: -1,
          image: createImage(hills),
        }),
      ];
      traps = [
        new Trap({ x: 690, y: 400, image: trapImg }),
        new Trap({
          x: platformImage.width * 4 + platformImage.width,
          y: 400,
          image: trapImg,
        }),
        new Trap({ x: platformImage.width * 6 + 400, y: 400, image: trapImg2 }),

        new Trap({ x: platformImage.width * 8 + 150, y: 230, image: trapImg }),
        new Trap({ x: platformImage.width * 9 - 90, y: 395, image: trapImg }),
        new Trap({ x: platformImage.width * 10, y: 400, image: trapImg2 }),
        new Trap({ x: platformImage.width * 12 + 550, y: 90, image: trapImg2 }),
        new Trap({ x: platformImage.width * 15, y: 400, image: trapImg }),
        new Trap({ x: platformImage.width * 15, y: 340, image: trapImg2 }),

        new Trap({
          x: platformImage.width * 17 - 200,
          y: 400,
          image: trapImg,
        }),
        new Trap({
          x: platformImage.width * 18 + 320,
          y: 400,
          image: trapImg,
        }),
        new Trap({
          x: platformImage.width * 18 + 220,
          y: 400,
          image: trapImg2,
        }),
        new Trap({
          x: platformImage.width * 28,
          y: 400,
          image: trapImg,
        }),
        new Trap({
          x: platformImage.width * 29,
          y: 400,
          image: trapImg,
        }),
        new Trap({
          x: platformImage.width * 29,
          y: 340,
          image: trapImg2,
        }),
        new Trap({
          x: platformImage.width * 35,
          y: 400,
          image: trapImg,
        }),
        new Trap({
          x: platformImage.width * 35,
          y: 340,
          image: trapImg2,
        }),
        new Trap({
          x: platformImage.width * 35 + 100,
          y: 400,
          image: trapImg,
        }),
        new Trap({
          x: platformImage.width * 36 + 100,
          y: 400,
          image: trapImg,
        }),
        new Trap({
          x: platformImage.width * 37 + 300,
          y: 400,
          image: trapImg,
        }),
        new Trap({
          x: platformImage.width * 43 + 300,
          y: 400,
          image: trapImg,
        }),
        new Trap({
          x: platformImage.width * 43 + 300,
          y: 340,
          image: trapImg2,
        }),
      ];
      coins = [
        new Coin({ x: 400, y: 400 }),
        new Coin({ x: 800, y: 200 }),
        new Coin({ x: 1200, y: 420 }),
        new Coin({
          x: platformImage.width * 5 + 450 - platformTallImage.width,
          y: 200,
        }),
        new Coin({
          x: platformImage.width * 5 + 520 - platformTallImage.width,
          y: 200,
        }),
        new Coin({
          x: platformImage.width * 5 - platformTallImage.width,
          y: 420,
        }),
        new Coin({
          x: platformImage.width * 6 + 800,
          y: 420,
        }),
        new Coin({
          x: platformImage.width * 7 + 800,
          y: 100,
        }),
        new Coin({
          x: platformImage.width * 8 + 610,
          y: 420,
        }),
        new Coin({
          x: platformImage.width * 10 + 300,
          y: 420,
        }),
        new Coin({
          x: platformImage.width * 10 + 210,
          y: 420,
        }),
        new Coin({
          x: platformImage.width * 10 + 510,
          y: 420,
        }),
        new Coin({
          x: platformImage.width * 10 + 810,
          y: 420,
        }),
        new Coin({
          x: platformImage.width * 12,
          y: 200,
        }),
        new Coin({
          x: platformImage.width * 12 + 700,
          y: 120,
        }),
        new Coin({
          x: platformImage.width * 12 + 760,
          y: 120,
        }),
        new Coin({
          x: platformImage.width * 12 + 820,
          y: 120,
        }),
        new Coin({
          x: platformImage.width * 15 + 300,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 15 + 400,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 17 - 100,
          y: 190,
        }),
        new Coin({
          x: platformImage.width * 17,
          y: 190,
        }),
        new Coin({
          x: platformImage.width * 17 + 100,
          y: 190,
        }),
        new Coin({
          x: platformImage.width * 17 + 100,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 17 + 200,
          y: 190,
        }),
        new Coin({
          x: platformImage.width * 17 + 200,
          y: 400,
        }),

        new Coin({
          x: platformImage.width * 17 + 300,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 17 + 400,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 17 + 500,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 18 + 20,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 18 + 20,
          y: 180,
        }),
        new Coin({
          x: platformImage.width * 18 + 120,
          y: 180,
        }),
        new Coin({
          x: platformImage.width * 18 + 220,
          y: 180,
        }),
        new Coin({
          x: platformImage.width * 18 + 320,
          y: 180,
        }),
        new Coin({
          x: platformImage.width * 19,
          y: 290,
        }),

        new Coin({
          x: platformImage.width * 19 + 200,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 19 + 300,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 19 + 400,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 20 - 80,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 20 + 20,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 23 + 200,
          y: 150,
        }),
        new Coin({
          x: platformImage.width * 23 + 300,
          y: 150,
        }),
        new Coin({
          x: platformImage.width * 23 + 400,
          y: 150,
        }),
        new Coin({
          x: platformImage.width * 23 + 500,
          y: 150,
        }),
        new Coin({
          x: platformImage.width * 24 + 20,
          y: 150,
        }),
        new Coin({
          x: platformImage.width * 25,
          y: 150,
        }),

        new Coin({
          x: platformImage.width * 25 + 200,
          y: 150,
        }),
        new Coin({
          x: platformImage.width * 25 + 350,
          y: 150,
        }),
        new Coin({
          x: platformImage.width * 28 + 200,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 29 + 350,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 29 + 450,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 29 + 550,
          y: 400,
        }),

        new Coin({
          x: platformImage.width * 31 - 100,
          y: 190,
        }),
        new Coin({
          x: platformImage.width * 31,
          y: 190,
        }),
        new Coin({
          x: platformImage.width * 31 + 100,
          y: 190,
        }),
        new Coin({
          x: platformImage.width * 31 + 100,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 31 + 200,
          y: 190,
        }),
        new Coin({
          x: platformImage.width * 31 + 200,
          y: 400,
        }),

        new Coin({
          x: platformImage.width * 31 + 300,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 31 + 400,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 31 + 500,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 32 + 20,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 32 + 20,
          y: 180,
        }),
        new Coin({
          x: platformImage.width * 32 + 120,
          y: 180,
        }),
        new Coin({
          x: platformImage.width * 32 + 220,
          y: 180,
        }),
        new Coin({
          x: platformImage.width * 32 + 320,
          y: 180,
        }),
        new Coin({
          x: platformImage.width * 33,
          y: 290,
        }),

        new Coin({
          x: platformImage.width * 33 + 200,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 34 + 20,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 34 + 100,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 34 + 300,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 34 + 450,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 34 + 550,
          y: 400,
        }),

        new Coin({
          x: platformImage.width * 35 + 350,
          y: 400,
        }),

        new Coin({
          x: platformImage.width * 36 + 300,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 37 + 100,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 41,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 41 + 100,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 41 + 200,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 41 + 300,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 100,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 200,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 300,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 400,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 500,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 600,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 700,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 800,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 900,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 1000,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 1100,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 1200,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 1300,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 1400,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 1500,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 1600,
          y: 400,
        }),

        new Coin({
          x: platformImage.width * 47 + 1700,
          y: 400,
        }),
        new Coin({
          x: platformImage.width * 47 + 1800,
          y: 400,
        }),
      ];
      scrollOffset = 0;
    }
    let animationId;
    platformImage.onload = () => {
      function drawEndingAnimation(ending, now) {
        const duration = 1450;
        const progress = Math.min((now - ending.startedAt) / duration, 1);
        const isWin = ending.reason === "win";
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const flash = Math.max(0, 1 - progress * 2.8);
        const pulse = 1 + Math.sin(progress * Math.PI * 8) * 0.035;

        c.save();
        c.fillStyle = isWin
          ? `rgba(22, 38, 93, ${0.22 + progress * 0.62})`
          : `rgba(18, 12, 49, ${0.28 + progress * 0.62})`;
        c.fillRect(0, 0, canvas.width, canvas.height);

        c.globalAlpha = 0.9 - progress * 0.35;
        c.strokeStyle = isWin ? "#35D9E8" : "#D94BCB";
        c.lineWidth = 8 - progress * 3;
        c.beginPath();
        c.arc(centerX, centerY, 35 + easeOut * 260, 0, Math.PI * 2);
        c.stroke();

        c.globalAlpha = 0.8;
        for (let i = 0; i < 24; i += 1) {
          const angle = (Math.PI * 2 * i) / 24 + progress * 1.8;
          const distance = 55 + easeOut * (150 + (i % 4) * 24);
          const x = centerX + Math.cos(angle) * distance;
          const y = centerY + Math.sin(angle) * distance;
          const size = 3 + (i % 3) * 2;
          c.fillStyle = isWin
            ? ["#FFD65A", "#35D9E8", "#FFFFFF"][i % 3]
            : ["#D94BCB", "#35D9E8", "#FFFFFF"][i % 3];
          c.beginPath();
          c.arc(x, y, size * (1 - progress * 0.25), 0, Math.PI * 2);
          c.fill();
        }

        if (flash > 0) {
          c.globalAlpha = flash * 0.55;
          c.fillStyle = isWin ? "#BDFBFF" : "#F4D8FF";
          c.fillRect(0, 0, canvas.width, canvas.height);
        }

        c.globalAlpha = Math.min(progress * 2.5, 1);
        c.translate(centerX, centerY);
        c.scale(pulse, pulse);
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.lineJoin = "round";
        c.font = "800 58px 'Baloo 2', sans-serif";
        c.lineWidth = 8;
        c.strokeStyle = "#19265D";
        c.fillStyle = isWin ? "#FFD65A" : "#FFFFFF";
        const title = isWin ? "MISSION COMPLETE!" : "GAME OVER";
        c.strokeText(title, 0, -8);
        c.fillText(title, 0, -8);

        c.font = "700 23px 'Nunito', sans-serif";
        c.lineWidth = 4;
        c.fillStyle = "#FFFFFF";
        c.strokeText(
          isWin ? "Great work, space explorer!" : "Your next adventure awaits",
          0,
          43,
        );
        c.fillText(
          isWin ? "Great work, space explorer!" : "Your next adventure awaits",
          0,
          43,
        );
        c.restore();

        if (progress >= 1) {
          router.push("/pages/gameOver");
          return true;
        }
        return false;
      }

      function animate() {
        animationId = requestAnimationFrame(animate);

        if (endingRef.current) {
          const finished = drawEndingAnimation(
            endingRef.current,
            performance.now(),
          );
          if (finished) cancelAnimationFrame(animationId);
          return;
        }

        if (countdownRef.current <= 0) {
          submitScore(score, "timeout", 0);
          return;
        }
        if (scrollOffset > platformImage.width * 49 + 300) {
          submitScore(score, "win", countdownRef.current);
          return;
        }

        c.fillStyle = "white";
        c.fillRect(0, 0, canvas.width, canvas.height);

        genericObjects.forEach((genericObject) => {
          genericObject.draw();
        });

        platforms.forEach((platform) => {
          platform.draw();
        });

        traps.forEach((trap) => {
          trap.update();
          if (trap.isCollected(player)) {
            trap.collected = true;
            submitScore(score, "trap", countdownRef.current);
            return;
          }
        });

        if (endingRef.current) return;

        coins.forEach((coin) => {
          coin.update();
          if (coin.isCollected(player)) {
            coin.collected = true;
            score += 10;
          }
        });

        const elapsed = performance.now() / 1000;

        function drawHUD(context, gameCanvas, currentScore, timeLeft) {
          context.save();
          context.textBaseline = "middle";
          context.font = "800 27px 'Baloo 2', sans-serif";
          context.lineWidth = 4;
          context.strokeStyle = "#19265D";
          context.fillStyle = "#FFFFFF";
          context.lineJoin = "round";

          const scoreX = gameCanvas.width - 105;
          const scoreY = 40;
          const scoreRotation = Math.sin(elapsed * 2.2) * 0.22;
          const scoreScale = 1 + Math.sin(elapsed * 3) * 0.06;

          if (podImgLoaded) {
            context.save();
            context.translate(scoreX, scoreY);
            context.rotate(scoreRotation);
            context.scale(scoreScale, scoreScale);
            context.drawImage(podImg, -19, -19, 38, 38);
            context.restore();
          }

          context.textAlign = "right";
          context.strokeText(
            String(currentScore),
            gameCanvas.width - 25,
            scoreY,
          );
          context.fillText(String(currentScore), gameCanvas.width - 25, scoreY);

          const timerX = 39;
          const timerY = 40;
          const timerPulse = 1 + Math.sin(elapsed * 5) * 0.05;

          context.save();
          context.translate(timerX, timerY);
          context.scale(timerPulse, timerPulse);
          context.fillStyle = "#FFD65A";
          context.strokeStyle = "#19265D";
          context.lineWidth = 3;
          context.beginPath();
          context.roundRect(-7, -23, 14, 7, 3);
          context.fill();
          context.stroke();

          context.fillStyle = "#35D9E8";
          context.beginPath();
          context.arc(0, 0, 17, 0, Math.PI * 2);
          context.fill();
          context.stroke();

          context.rotate(elapsed * 2.5);
          context.beginPath();
          context.moveTo(0, 2);
          context.lineTo(0, -11);
          context.strokeStyle = "#19265D";
          context.lineWidth = 3;
          context.lineCap = "round";
          context.stroke();

          context.beginPath();
          context.arc(0, 0, 2.5, 0, Math.PI * 2);
          context.fillStyle = "#19265D";
          context.fill();
          context.restore();

          context.textAlign = "left";
          context.font = "800 27px 'Baloo 2', sans-serif";
          context.strokeText(String(timeLeft), 66, timerY);
          context.fillText(String(timeLeft), 66, timerY);
          context.restore();
        }

        drawHUD(c, canvas, score, countdownRef.current);
        player.update();

        if (keys.right.pressed && player.position.x < 400) {
          player.velocity.x = player.speed;
        } else if (
          (keys.left.pressed && player.position.x > 100) ||
          (keys.left.pressed && scrollOffset === 0 && player.position.x > 0)
        ) {
          player.velocity.x = -player.speed;
        } else {
          player.velocity.x = 0;
          if (keys.right.pressed) {
            scrollOffset += player.speed;
            platforms.forEach(
              (platform) => (platform.position.x -= player.speed),
            );
            traps.forEach((trap) => (trap.position.x -= player.speed));
            genericObjects.forEach((genericObject) => {
              genericObject.position.x -= player.speed * 0.66;
            });
            coins.forEach((coin) => {
              coin.position.x -= player.speed;
            });
          } else if (keys.left.pressed && scrollOffset > 0) {
            scrollOffset -= player.speed;
            platforms.forEach(
              (platform) => (platform.position.x += player.speed),
            );
            traps.forEach((trap) => (trap.position.x += player.speed));
            genericObjects.forEach((genericObject) => {
              genericObject.position.x += player.speed * 0.66;
            });
            coins.forEach((coin) => {
              coin.position.x += player.speed;
            });
          }
        }

        platforms.forEach((platform) => {
          if (
            player.position.y + player.height <= platform.position.y &&
            player.position.y + player.height + player.velocity.y >=
              platform.position.y &&
            player.position.x + player.width >= platform.position.x &&
            player.position.x <= platform.position.x + platform.width
          ) {
            player.velocity.y = 0;
            player.jumpCount = 0;
          }
        });

        if (
          keys.right.pressed &&
          lastKey === "right" &&
          player.currentSprite !== player.sprites.run.right
        ) {
          player.frames = 1;
          player.currentSprite = player.sprites.run.right;
          player.currentCropWidth = player.sprites.run.cropWidth;
          player.width = player.sprites.run.width;
        } else if (
          keys.left.pressed &&
          lastKey === "left" &&
          player.currentSprite !== player.sprites.run.left
        ) {
          player.currentSprite = player.sprites.run.left;
          player.currentCropWidth = player.sprites.run.cropWidth;
          player.width = player.sprites.run.width;
        } else if (
          !keys.left.pressed &&
          lastKey === "left" &&
          player.currentSprite !== player.sprites.stand.left
        ) {
          player.currentSprite = player.sprites.stand.left;
          player.currentCropWidth = player.sprites.stand.cropWidth;
          player.width = player.sprites.stand.width;
        } else if (
          !keys.right.pressed &&
          lastKey === "right" &&
          player.currentSprite !== player.sprites.stand.right
        ) {
          player.currentSprite = player.sprites.stand.right;
          player.currentCropWidth = player.sprites.stand.cropWidth;
          player.width = player.sprites.stand.width;
        }

        if (player.position.y > canvas.height) {
          submitScore(score, "fell", countdownRef.current);
          return;
        }
      }

      init();
      animate();
    };

    function handleKeyDown({ keyCode }) {
      switch (keyCode) {
        case 37:
          keys.left.pressed = true;
          lastKey = "left";
          break;
        case 39:
          keys.right.pressed = true;
          lastKey = "right";
          break;
        case 38:
          if (player.jumpCount < 2) {
            player.velocity.y -= 10;
            player.jumpCount += 1;
          }
          break;
      }
    }
    function handleKeyUp({ keyCode }) {
      switch (keyCode) {
        case 37:
          keys.left.pressed = false;
          break;
        case 39:
          keys.right.pressed = false;
          break;
        case 38:
          break;
      }
    }

    const leftBtn = document.getElementById("left-btn");
    const rightBtn = document.getElementById("right-btn");
    const jumpBtn = document.getElementById("jump-btn");

    const handleLeftStart = (event) => {
      event.preventDefault();
      keys.left.pressed = true;
      lastKey = "left";
    };
    const handleLeftEnd = () => {
      keys.left.pressed = false;
    };
    const handleRightStart = (event) => {
      event.preventDefault();
      keys.right.pressed = true;
      lastKey = "right";
    };
    const handleRightEnd = () => {
      keys.right.pressed = false;
    };
    const handleJumpStart = (event) => {
      event.preventDefault();
      if (player && player.jumpCount < 2) {
        player.velocity.y -= 10;
        player.jumpCount += 1;
      }
    };

    leftBtn?.addEventListener("touchstart", handleLeftStart, {
      passive: false,
    });
    leftBtn?.addEventListener("touchend", handleLeftEnd);
    leftBtn?.addEventListener("touchcancel", handleLeftEnd);
    rightBtn?.addEventListener("touchstart", handleRightStart, {
      passive: false,
    });
    rightBtn?.addEventListener("touchend", handleRightEnd);
    rightBtn?.addEventListener("touchcancel", handleRightEnd);
    jumpBtn?.addEventListener("touchstart", handleJumpStart, {
      passive: false,
    });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    const countdownInterval = setInterval(() => {
      if (gameFinishedRef.current) return;
      setCountdown((prev) => {
        const next = Math.max(prev - 1, 0);
        setTimeRemaining(next);
        return next;
      });
    }, 1000);
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      leftBtn?.removeEventListener("touchstart", handleLeftStart);
      leftBtn?.removeEventListener("touchend", handleLeftEnd);
      leftBtn?.removeEventListener("touchcancel", handleLeftEnd);
      rightBtn?.removeEventListener("touchstart", handleRightStart);
      rightBtn?.removeEventListener("touchend", handleRightEnd);
      rightBtn?.removeEventListener("touchcancel", handleRightEnd);
      jumpBtn?.removeEventListener("touchstart", handleJumpStart);
      clearInterval(countdownInterval);
    };
  }, []);

  return (
    <>
      <div
        style={{
          background: "black",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          position: "relative",
        }}
      >
        <canvas
          ref={canvasRef}
          style={{ display: "block", margin: 0, position: "relative" }}
        ></canvas>

        <div
          className="mobile-only"
          style={{
            position: "absolute",
            bottom: 100,
            left: 20,
            right: 20,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", gap: 10 }}>
            <button
              id="left-btn"
              style={{
                background: "rgba(255,255,255,0.3)",
                border: "none",
                fontSize: "2rem",
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                userSelect: "none",
                WebkitUserSelect: "none",
                WebkitTouchCallout: "none",
              }}
            >
              <img
                src={leftIcon}
                width={27}
                style={{
                  pointerEvents: "none",
                  userSelect: "none",
                  WebkitUserDrag: "none",
                }}
              />
            </button>
            <button
              id="right-btn"
              style={{
                background: "rgba(255,255,255,0.3)",
                border: "none",
                fontSize: "2rem",
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                userSelect: "none",
                WebkitUserSelect: "none",
                WebkitTouchCallout: "none",
              }}
            >
              <img
                src={rightIcon}
                width={27}
                style={{
                  pointerEvents: "none",
                  userSelect: "none",
                  WebkitUserDrag: "none",
                }}
              />
            </button>
          </div>
          <button
            id="jump-btn"
            style={{
              background: "rgba(255,255,255,0.3)",
              border: "none",
              fontSize: "2rem",
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              userSelect: "none",
              WebkitUserSelect: "none",
              WebkitTouchCallout: "none",
            }}
          >
            <img
              src={jumpIcon}
              style={{
                pointerEvents: "none",
                userSelect: "none",
                WebkitUserDrag: "none",
              }}
            />
          </button>
        </div>

        <style jsx>{`
          .mobile-only {
            display: none !important;
          }
          @media (max-width: 768px), (pointer: coarse) {
            .mobile-only {
              display: flex !important;
            }
          }
        `}</style>
      </div>
    </>
  );
}
