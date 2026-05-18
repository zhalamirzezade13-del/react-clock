import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("clock");

  return (
    <div className="app">
      <div className="container">
        <h1>React Saat Tətbiqi</h1>

        <div className="tabs">
          <button
            className={activeTab === "clock" ? "active" : ""}
            onClick={() => setActiveTab("clock")}
          >
            Saat
          </button>

          <button
            className={activeTab === "stopwatch" ? "active" : ""}
            onClick={() => setActiveTab("stopwatch")}
          >
            Saniyəölçən
          </button>

          <button
            className={activeTab === "timer" ? "active" : ""}
            onClick={() => setActiveTab("timer")}
          >
            Taymer
          </button>
        </div>

        <div className="content">
          {activeTab === "clock" && <Clock />}
          {activeTab === "stopwatch" && <Stopwatch />}
          {activeTab === "timer" && <Timer />}
        </div>
      </div>
    </div>
  );
}

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="box">
      <h2>Digital Saat</h2>
      <p className="time">
        {time.toLocaleTimeString()}
      </p>
    </div>
  );
}

function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div className="box">
      <h2>Saniyəölçən</h2>

      <p className="time">{seconds} saniyə</p>

      <div className="buttons">
        <button onClick={() => setIsRunning(true)}>Start</button>
        <button onClick={() => setIsRunning(false)}>Stop</button>
        <button
          onClick={() => {
            setIsRunning(false);
            setSeconds(0);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

function Timer() {
  const [inputValue, setInputValue] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    if (timeLeft === 0) {
      setIsRunning(false);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  function startTimer() {
    const value = Number(inputValue);

    if (value > 0) {
      setTimeLeft(value);
      setIsRunning(true);
    }
  }

  return (
    <div className="box">
      <h2>Taymer</h2>

      <input
        type="number"
        placeholder="Saniyə daxil edin"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <div className="buttons">
        <button onClick={startTimer}>Start</button>

        <button
          onClick={() => {
            setIsRunning(false);
            setTimeLeft(0);
            setInputValue("");
          }}
        >
          Reset
        </button>
      </div>

      <p className="time">{timeLeft}</p>
    </div>
  );
}

export default App;