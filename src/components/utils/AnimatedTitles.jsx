import { useEffect, useState } from "react";

const roles = [
  { title: "Frontend Developer", duration: 2000 },
  { title: "React Developer", duration: 2000 },
  { title: "UI/UX Enthusiast", duration: 2000 },
  { title: "Full Stack Developer", duration: 2000 },
  { title: "Software Developer", duration: 2000 },
];

const AnimatedTitles = () => {
  const [currentRoleIndex, setCurrIndex] = useState(0);
  const [currentText, setCurrText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const current = roles[currentRoleIndex].title;

    const handleTyping = () => {
      if (!isDeleting) {
        if (currentText === current) {
          setTimeout(() => setIsDeleting(true), roles[currentRoleIndex].duration);
          setTypingSpeed(500);
        } else {
          setCurrText(current.substring(0, currentText.length + 1));
          setTypingSpeed(120);
        }
      } else {
        if (currentText === "") {
          setIsDeleting(false);
          setCurrIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(400);
        } else {
          setCurrText(current.substring(0, currentText.length - 1)); // FIXED!
          setTypingSpeed(80);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, typingSpeed]);

  return (
    <div className="text-center md:text-start">
      <h1 className="text-3xl md:text-5xl font-bold mb-6">
        <span className="text-outline pb-1">{currentText}</span>
        {/* FIXED className + width */}
        <span className="inline-block h-7 md:h-14 w-[2px] bg-cyan-300 ml-1 animate-pulse"></span>
      </h1>
    </div>
  );
};

export default AnimatedTitles;
