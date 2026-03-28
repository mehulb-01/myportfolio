import React, { useEffect, useState } from 'react';
import styled from 'styled-components';

interface ScrollDownButtonProps {
  darkBackground?: boolean;
  nextSectionId: string;
  currentSectionId?: string;
}

const ScrollDownButton = ({ darkBackground = false, nextSectionId, currentSectionId }: ScrollDownButtonProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      // Check if current section is in view
      if (currentSectionId) {
        const currentSection = document.getElementById(currentSectionId);
        if (currentSection) {
          const rect = currentSection.getBoundingClientRect();
          const isInView = rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2;
          
          // Check if we should hide due to contact section
          const contactSection = document.getElementById('contact');
          let shouldHideDueToContact = false;
          if (contactSection) {
            const contactRect = contactSection.getBoundingClientRect();
            shouldHideDueToContact = contactRect.top < window.innerHeight * 0.3;
          }
          
          setIsVisible(isInView && !shouldHideDueToContact);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentSectionId]);

  const scrollToNextSection = () => {
    console.log('Scrolling to:', nextSectionId); // Debug log
    const nextSection = document.getElementById(nextSectionId);
    if (nextSection) {
      console.log('Found section:', nextSection); // Debug log
      nextSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    } else {
      console.log('Section not found:', nextSectionId); // Debug log
    }
  };

  return (
    <StyledWrapper darkBackground={darkBackground} isVisible={isVisible} className="fixed left-4 bottom-4 z-40">
      <div className="scrolldown" onClick={scrollToNextSection}>
        <div className="chevrons">
          <div className="chevrondown" />
          <div className="chevrondown" />
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div<{ darkBackground: boolean; isVisible: boolean }>`
  opacity: ${props => props.isVisible ? 1 : 0};
  transition: opacity 0.5s ease-in-out;
  pointer-events: ${props => props.isVisible ? 'auto' : 'none'};
  
  .scrolldown {
    --color: ${props => props.darkBackground ? 'white' : 'black'};
    --sizeX: 20px;
    --sizeY: 35px;
    position: relative;
    width: var(--sizeX);
    height: var(--sizeY);
    margin-left: calc(var(--sizeX) / 2);
    border: calc(var(--sizeX) / 10) solid var(--color);
    border-radius: 50px;
    box-sizing: border-box;
    margin-bottom: 16px;
    cursor: pointer;
  }

  .scrolldown::before {
    content: "";
    position: absolute;
    bottom: 20px;
    left: 50%;
    width: 4px;
    height: 4px;
    margin-left: -2px;
    background-color: var(--color);
    border-radius: 100%;
    animation: scrolldown-anim 2s infinite;
    box-sizing: border-box;
    box-shadow: 0px -3px 2px 1px #2a547066;
  }

  @keyframes scrolldown-anim {
    0% {
      opacity: 0;
      height: 4px;
    }

    40% {
      opacity: 1;
      height: 7px;
    }

    80% {
      transform: translate(0, 15px);
      height: 7px;
      opacity: 0;
    }

    100% {
      height: 2px;
      opacity: 0;
    }
  }

  .chevrons {
    padding: 4px 0 0 0;
    margin-left: -2px;
    margin-top: 35px;
    width: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .chevrondown {
    margin-top: -4px;
    position: relative;
    border: solid var(--color);
    border-width: 0 2px 2px 0;
    display: inline-block;
    width: 7px;
    height: 7px;
    transform: rotate(45deg);
  }

  .chevrondown:nth-child(odd) {
    animation: pulse54012 500ms ease infinite alternate;
  }

  .chevrondown:nth-child(even) {
    animation: pulse54012 500ms ease infinite alternate 250ms;
  }

  @keyframes pulse54012 {
    from {
      opacity: 0;
    }

    to {
      opacity: 0.5;
    }
  }
`;

export default ScrollDownButton;
