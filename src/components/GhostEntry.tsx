import React, { useEffect, useRef, useState } from 'react';

interface GhostEntryProps {
  onSecretSequence: () => void;
}

const GhostEntry: React.FC<GhostEntryProps> = ({ onSecretSequence }) => {
  const [isActive, setIsActive] = useState(false);
  const [currentInput, setCurrentInput] = useState('');
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const secretPassword = 'admin@mehul123';

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      console.log('Key pressed:', event.key, 'Ctrl:', event.ctrlKey, 'Shift:', event.shiftKey);
      
      // Check for activation key (Ctrl + Shift + X)
      if (event.ctrlKey && event.shiftKey && event.key === 'X') {
        console.log('Activation key pressed!');
        setIsActive(prev => !prev);
        setCurrentInput('');
        return;
      }

      // Only process if ghost entry is active
      if (!isActive) {
        console.log('Ghost entry not active, ignoring key');
        return;
      }

      // Don't capture if typing in input fields
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.contentEditable === 'true') {
        console.log('Typing in input field, ignoring');
        return;
      }

      // Handle Enter key
      if (event.key === 'Enter') {
        console.log('Enter pressed, checking password:', currentInput);
        if (currentInput === secretPassword) {
          console.log('PASSWORD MATCHED! Navigating...');
          onSecretSequence();
          setIsActive(false);
          setCurrentInput('');
          
          // Visual feedback
          document.body.style.boxShadow = 'inset 0 0 20px rgba(184, 134, 11, 0.3)';
          setTimeout(() => {
            document.body.style.boxShadow = '';
          }, 500);
        } else {
          console.log('Password incorrect:', currentInput);
          setCurrentInput('');
        }
        return;
      }

      // Handle Escape key to cancel
      if (event.key === 'Escape') {
        console.log('Escape pressed, cancelling');
        setIsActive(false);
        setCurrentInput('');
        return;
      }

      // Handle Backspace
      if (event.key === 'Backspace') {
        setCurrentInput(prev => prev.slice(0, -1));
        return;
      }

      // Only capture alphanumeric characters
      if (event.key.length === 1) {
        const newInput = currentInput + event.key;
        console.log('Adding character:', event.key, 'Current input:', newInput);
        setCurrentInput(newInput);
      }
    };

    const handleMouseDown = () => {
      if (isActive) {
        console.log('Mouse clicked, deactivating');
        setIsActive(false);
        setCurrentInput('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handleMouseDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handleMouseDown);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isActive, currentInput, onSecretSequence]);

  return (
    <>
      {/* Visual indicator for active ghost entry */}
      <div 
        className={`fixed top-2 right-2 z-50 transition-opacity duration-300 ${
          isActive ? 'opacity-30' : 'opacity-0'
        }`}
      >
        <div className="w-2 h-2 bg-gold rounded-full animate-pulse" />
      </div>
    </>
  );
};

export default GhostEntry;
