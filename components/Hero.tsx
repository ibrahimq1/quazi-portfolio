'use client';
import { useEffect, useState, useRef } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [rotationY, setRotationY] = useState(0);
  const [rotationX, setRotationX] = useState(0);
  const [rotationZ, setRotationZ] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [velocityY, setVelocityY] = useState(0);
  const [velocityX, setVelocityX] = useState(0);
  const [velocityZ, setVelocityZ] = useState(0);
  const [lastMouseX, setLastMouseX] = useState(0);
  const [lastMouseY, setLastMouseY] = useState(0);
  const [hasBeenInteracted, setHasBeenInteracted] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [isDizzy, setIsDizzy] = useState(false);
  const [dizzyText, setDizzyText] = useState('');
  const circleRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const dizzyTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const roles = ['Integration Engineer', 'Technical Team Lead', 'SaaS Specialist', 'Automation Expert', 'Team Builder', 'Solutions Architect'];

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    
    if (isTyping) {
      // Typing phase
      if (displayedText.length < currentRole.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        }, 100); // Typing speed
        return () => clearTimeout(timeout);
      } else {
        // Finished typing, wait then start erasing
        const timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000); // Pause duration
        return () => clearTimeout(timeout);
      }
    } else {
      // Erasing phase
      if (displayedText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayedText(displayedText.slice(0, -1));
        }, 50); // Erasing speed (faster)
        return () => clearTimeout(timeout);
      } else {
        // Finished erasing, move to next role
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        setIsTyping(true);
      }
    }
  }, [displayedText, currentRoleIndex, isTyping, roles]);

  // Animation loop - starts static, animates only after interaction, gradually slows to stop
  useEffect(() => {
    const animate = () => {
      if (!isDragging && hasBeenInteracted) {
        // Only animate if there's meaningful velocity
        if (Math.abs(velocityY) > 0.01 || Math.abs(velocityX) > 0.01 || Math.abs(velocityZ) > 0.01) {
          setRotationY(prev => prev + velocityY);
          setRotationX(prev => prev + velocityX);
          setRotationZ(prev => prev + velocityZ);
          
          // Check if spinning fast enough to trigger dizzy effect
          const totalVelocity = Math.abs(velocityY) + Math.abs(velocityX) + Math.abs(velocityZ);
          if (totalVelocity > 15 && !isDizzy) {
            setIsDizzy(true);
            const dizzyMessages = ['Wooooow! 😵‍💫', 'Ahhhhh!!! 😵', 'Wheeeeee! 🌪️', 'So dizzy! 😵‍💫', 'Stop spinning! 🤪', 'I\'m getting dizzy! 😵'];
            setDizzyText(dizzyMessages[Math.floor(Math.random() * dizzyMessages.length)]);
            
            // Clear dizzy effect after 3 seconds
            if (dizzyTimeoutRef.current) clearTimeout(dizzyTimeoutRef.current);
            dizzyTimeoutRef.current = setTimeout(() => {
              setIsDizzy(false);
              setDizzyText('');
            }, 3000);
          }
          
          // Apply strong friction to gradually slow down to a stop
          setVelocityY(prev => prev * 0.98); // Gradual slowdown
          setVelocityX(prev => prev * 0.98);
          setVelocityZ(prev => prev * 0.98);
          
          animationRef.current = requestAnimationFrame(animate);
        }
        // When velocity gets very small, the animation naturally stops
      }
    };

    if (!isDragging && hasBeenInteracted) {
      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isDragging, velocityY, velocityX, velocityZ, hasBeenInteracted]);

  // Cleanup dizzy timeout on unmount
  useEffect(() => {
    return () => {
      if (dizzyTimeoutRef.current) {
        clearTimeout(dizzyTimeoutRef.current);
      }
    };
  }, []);

  const handleStart = (event: React.MouseEvent | React.TouchEvent) => {
    if (!circleRef.current) return;
    
    setIsDragging(true);
    setVelocityY(0);
    setVelocityX(0);
    setVelocityZ(0);
    
    const rect = circleRef.current.getBoundingClientRect();
    let clientX, clientY;
    
    if ('touches' in event) {
      clientX = event.touches[0].clientX;
      clientY = event.touches[0].clientY;
    } else {
      clientX = event.clientX;
      clientY = event.clientY;
    }
    
    setLastMouseX(clientX);
    setLastMouseY(clientY);
    
    event.preventDefault();
  };

  const handleMove = (event: MouseEvent | TouchEvent) => {
    if (!isDragging || !circleRef.current) return;
    
    // Mark that user has interacted (starts the animation system)
    if (!hasBeenInteracted) {
      setHasBeenInteracted(true);
    }
    
    let clientX, clientY;
    if ('touches' in event) {
      clientX = event.touches[0].clientX;
      clientY = event.touches[0].clientY;
    } else {
      clientX = event.clientX;
      clientY = event.clientY;
    }
    
    const deltaX = clientX - lastMouseX;
    const deltaY = clientY - lastMouseY;
    
    // Globe-like rotation: more sensitive to create faster spinning when user wants it
    const rotationYDelta = deltaX * 1.2; // Horizontal movement = Y rotation
    const rotationXDelta = -deltaY * 1.2; // Vertical movement = X rotation  
    const rotationZDelta = (deltaX + deltaY) * 0.3; // Combined movement = Z rotation for full 3D
    
    setRotationY(prev => prev + rotationYDelta);
    setRotationX(prev => prev + rotationXDelta);
    setRotationZ(prev => prev + rotationZDelta);
    
    // Set interaction velocity - this will create momentum after release
    setVelocityY(rotationYDelta);
    setVelocityX(rotationXDelta);
    setVelocityZ(rotationZDelta);
    
    setLastMouseX(clientX);
    setLastMouseY(clientY);
    
    event.preventDefault();
  };

  const handleEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      const handleMouseMove = (e: MouseEvent) => handleMove(e);
      const handleMouseUp = () => handleEnd();
      const handleTouchMove = (e: TouchEvent) => handleMove(e);
      const handleTouchEnd = () => handleEnd();

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchmove', handleTouchMove);
      document.addEventListener('touchend', handleTouchEnd);

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleTouchEnd);
      };
    }
  }, [isDragging, lastMouseX, lastMouseY]);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 lg:pt-24" id="home">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-gradient-to-r from-yellow-400 to-red-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center min-h-[80vh]">
          {/* Text Content */}
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="space-y-6">
              <div className="flex items-center space-x-2 text-indigo-600 font-medium text-base">
                <div className="w-12 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
                <span>Hello, I&apos;m</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-bold text-slate-800 leading-[0.85] sm:leading-[0.9] tracking-tight">
                Quazi Rafid
                <span className="block gradient-text">Ibrahim</span>
              </h1>
              
              <div className="text-lg sm:text-xl lg:text-2xl xl:text-3xl text-slate-600 h-8 sm:h-10 lg:h-12">
                <span className="inline-block">I&apos;m an&nbsp;</span>
                <span className="inline-block gradient-text font-semibold">
                  {displayedText}
                  <span className="animate-pulse">|</span>
                </span>
              </div>
            </div>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-2xl">
              Building scalable integrations, automating complex workflows, and enabling global teams.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
              <a
                href="#projects"
                className="group bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 text-center pulse-glow text-sm sm:text-base"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>View My Work</span>
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
              
              <a
                href="#contact"
                className="group border-2 border-slate-300 text-slate-700 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:border-indigo-600 hover:text-indigo-600 hover:shadow-lg hover:scale-105 transition-all duration-300 text-center text-sm sm:text-base"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Let&apos;s Connect</span>
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </span>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 lg:gap-8 pt-8 sm:pt-12">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold gradient-text mb-1 sm:mb-2">14+</div>
                <div className="text-xs sm:text-sm lg:text-base text-slate-600 font-medium leading-tight">Team Members Led</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold gradient-text mb-1 sm:mb-2">60%</div>
                <div className="text-xs sm:text-sm lg:text-base text-slate-600 font-medium leading-tight">Time Saved</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold gradient-text mb-1 sm:mb-2">16</div>
                <div className="text-xs sm:text-sm lg:text-base text-slate-600 font-medium leading-tight">Week Curriculum</div>
              </div>
            </div>
          </div>

          {/* Spinnable 3D Profile Circle */}
          <div className={`flex justify-center lg:justify-end transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="relative" style={{ perspective: '1200px' }}>
              <div 
                ref={circleRef}
                className={`w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full flex items-center justify-center shadow-2xl cursor-grab select-none touch-none relative overflow-hidden ${isDragging ? 'cursor-grabbing scale-105' : ''}`}
                style={{
                  transform: `rotateX(${rotationX}deg) rotateY(${rotationY}deg) rotateZ(${rotationZ}deg)`,
                  transition: isDragging ? 'none' : 'transform 0.02s linear',
                  transformStyle: 'preserve-3d'
                }}
                onMouseDown={handleStart}
                onTouchStart={handleStart}
              >
                {/* Profile Image */}
                <img 
                  src="https://rafidibrahim.com/img/rafid.jpg" 
                  alt="Quazi Rafid Ibrahim"
                  className="w-full h-full object-cover rounded-full"
                />
                
                {/* Drag indicator - only shows on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-20 transition-opacity duration-300 bg-black/40 rounded-full">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13.5 2c-5.621 0-10.211 4.443-10.475 10H3c-.552 0-1 .449-1 1s.448 1 1 1h.025C3.289 19.557 7.879 24 13.5 24S23.711 19.557 23.975 14H24c.552 0 1-.449 1-1s-.448-1-1-1h-.025C23.711 6.443 19.121 2 13.5 2zm0 2c4.411 0 8 3.589 8 8s-3.589 8-8 8-8-3.589-8-8 3.589-8 8-8z"/>
                    <path d="M13.5 6c-.552 0-1 .449-1 1v5.5c0 .551.448 1 1 1s1-.449 1-1V7c0-.551-.448-1-1-1z"/>
                  </svg>
                </div>
              </div>
              
              {/* Dizzy Effect */}
              {isDizzy && (
                <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 pointer-events-none z-20">
                  {/* Animated dizzy circles */}
                  <div className="relative">
                    <div className="animate-spin-slow">
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-3 h-3 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-4 h-4 bg-yellow-300 rounded-full animate-bounce" style={{ animationDelay: '200ms' }}></div>
                        <div className="w-3 h-3 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: '400ms' }}></div>
                      </div>
                    </div>
                    <div className="animate-spin-reverse-slow absolute top-0 left-0">
                      <div className="flex items-center justify-center space-x-3">
                        <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
                        <div className="w-5 h-5 bg-orange-300 rounded-full animate-pulse" style={{ animationDelay: '300ms' }}></div>
                        <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Dizzy text */}
                  <div className="mt-4 text-center">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg animate-bounce">
                      <span className="text-lg font-bold text-gray-800">{dizzyText}</span>
                    </div>
                  </div>
                </div>
              )}
              
              {/* 3D shadow effect */}
              <div 
                className="absolute inset-0 w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-full opacity-20 blur-xl pointer-events-none"
                style={{
                  transform: `rotateX(${rotationX + 10}deg) rotateY(${rotationY + 5}deg) rotateZ(${rotationZ + 3}deg) translateZ(-30px)`,
                  transition: isDragging ? 'none' : 'transform 0.02s linear'
                }}
              ></div>
              
              {/* Floating elements - Globe-like satellites with full 3D rotation */}
              <div 
                className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 lg:-top-4 lg:-right-4 w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 bg-white rounded-full shadow-lg flex items-center justify-center pointer-events-none backdrop-blur-sm border border-white/20"
                style={{
                  transform: `rotateX(${rotationX * 0.6 + 20}deg) rotateY(${rotationY * 0.8 + 45}deg) rotateZ(${rotationZ * 0.4 + 15}deg) translateZ(25px)`,
                  transition: isDragging ? 'none' : 'transform 0.02s linear'
                }}
              >
                <span className="text-sm sm:text-lg lg:text-xl xl:text-2xl">⚡</span>
              </div>
              <div 
                className="absolute -bottom-1 -left-1 sm:-bottom-2 sm:-left-2 lg:-bottom-4 lg:-left-4 w-10 h-10 sm:w-14 sm:h-14 lg:w-16 lg:h-16 xl:w-20 xl:h-20 bg-white rounded-full shadow-lg flex items-center justify-center pointer-events-none backdrop-blur-sm border border-white/20"
                style={{
                  transform: `rotateX(${rotationX * 0.7 - 15}deg) rotateY(${rotationY * 0.9 - 30}deg) rotateZ(${rotationZ * 0.6 - 25}deg) translateZ(20px)`,
                  transition: isDragging ? 'none' : 'transform 0.02s linear'
                }}
              >
                <span className="text-xs sm:text-base lg:text-lg xl:text-xl">🚀</span>
              </div>
              <div 
                className="absolute top-1/2 -right-2 sm:-right-4 lg:-right-6 xl:-right-8 w-8 h-8 sm:w-12 sm:h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 bg-white rounded-full shadow-lg flex items-center justify-center pointer-events-none backdrop-blur-sm border border-white/20"
                style={{
                  transform: `rotateX(${rotationX * 0.5 + 10}deg) rotateY(${rotationY * 1.1 + 90}deg) rotateZ(${rotationZ * 0.3 + 180}deg) translateZ(18px)`,
                  transition: isDragging ? 'none' : 'transform 0.02s linear'
                }}
              >
                <span className="text-xs sm:text-sm lg:text-base xl:text-lg">💡</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <a href="#about" className="block w-6 h-10 border-2 border-slate-400 rounded-full hover:border-indigo-600 transition-colors duration-200">
            <div className="w-1 h-3 bg-slate-400 rounded-full mx-auto mt-2 animate-pulse"></div>
          </a>
        </div>
      </div>
    </section>
  );
}
