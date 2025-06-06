import { useEffect } from "react";

interface CountDownProps {
  className?: string;
  seconds: number;
  setCountdown: React.Dispatch<React.SetStateAction<number>>;
}

const CountDown: React.FC<CountDownProps> = ({ className = '', seconds, setCountdown }) => {
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return <div>{`${minutes}:${secs}`}</div>; // Reversed order for MM:SS
  };

  useEffect(() => {
    console.log("Setting up interval");
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      console.log("Cleaning up interval");
      clearInterval(timer);
    };
  }, [setCountdown]);

  return (
    <span
      className={className}
      style={{
        background: "rgba(0, 0, 0, 0.5)", // Semi-transparent background for contrast
        padding: "5px 10px", // Padding for better appearance
        borderRadius: "5px", // Rounded corners
      }}
    >
      {formatTime(seconds)}
    </span>
  );
};

export default CountDown;