'use client';
import { useEffect, useRef, useState, createElement, useMemo } from 'react';
import { gsap } from 'gsap';
import './TextType.css';

const TextType = ({
  text,
  as: Component = 'div',
  typingSpeed = 25,       // FASTER typing
  deletingSpeed = 15,     // FASTER deleting
  pauseDuration = 1000,   // Shorter pause
  loop = true,
  showCursor = true,
  cursorCharacter = '|',
  className = '',
  textColors = ['#4F46E5', '#1D4ED8', '#9333EA'], // Colors for each line
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const cursorRef = useRef(null);

  const textArray = useMemo(() => (Array.isArray(text) ? text : [text]), [text]);

  const getCurrentColor = () => textColors[currentTextIndex % textColors.length];

  useEffect(() => {
    if (showCursor && cursorRef.current) {
      gsap.set(cursorRef.current, { opacity: 1 });
      gsap.to(cursorRef.current, {
        opacity: 0,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut',
      });
    }
  }, [showCursor]);

  useEffect(() => {
    let timeout;
    const currentText = textArray[currentTextIndex];

    const type = () => {
      if (!isDeleting) {
        if (currentCharIndex < currentText.length) {
          setDisplayedText((prev) => prev + currentText[currentCharIndex]);
          setCurrentCharIndex((prev) => prev + 1);
          timeout = setTimeout(type, typingSpeed);
        } else {
          timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
        }
      } else {
        if (currentCharIndex > 0) {
          setDisplayedText((prev) => prev.slice(0, -1));
          setCurrentCharIndex((prev) => prev - 1);
          timeout = setTimeout(type, deletingSpeed);
        } else {
          setIsDeleting(false);
          setCurrentTextIndex((prev) =>
            loop ? (prev + 1) % textArray.length : prev
          );
        }
      }
    };

    timeout = setTimeout(type, 300);
    return () => clearTimeout(timeout);
  }, [
    currentCharIndex,
    isDeleting,
    currentTextIndex,
    textArray,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    loop,
  ]);

  return createElement(
    Component,
    { className: `text-type ${className}`, style: { color: getCurrentColor() } },
    <span>{displayedText}</span>,
    showCursor && <span ref={cursorRef} className="text-type__cursor">{cursorCharacter}</span>
  );
};

export default TextType;
