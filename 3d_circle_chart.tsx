import React, { useState, useEffect, useRef } from 'react';
import { TreeDeciduous, Building2, Plane, Share2 } from 'lucide-react';

const ThreeDCircleChart = () => {
  const [rotation, setRotation] = useState(0);
  const [hoveredSection, setHoveredSection] = useState(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const animate = () => {
      setRotation(prev => (prev + 0.5) % 360);
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, []);

  const sections = [
    { 
      id: 1, 
      percentage: 40, 
      color: '#10b981', 
      icon: TreeDeciduous, 
      label: 'Environment',
      startAngle: 0,
      angle: 144 // 40% of 360
    },
    { 
      id: 2, 
      percentage: 30, 
      color: '#3b82f6', 
      icon: Building2, 
      label: 'Finance',
      startAngle: 144,
      angle: 108 // 30% of 360
    },
    { 
      id: 3, 
      percentage: 20, 
      color: '#f59e0b', 
      icon: Plane, 
      label: 'Travel',
      startAngle: 252,
      angle: 72 // 20% of 360
    },
    { 
      id: 4, 
      percentage: 10, 
      color: '#8b5cf6', 
      icon: Share2, 
      label: 'Social Media',
      startAngle: 324,
      angle: 36 // 10% of 360
    }
  ];

  const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians))
    };
  };

  const createArcPath = (x, y, radius, startAngle, endAngle) => {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    
    return [
      "M", start.x, start.y,
      "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y,
      "L", x, y,
      "Z"
    ].join(" ");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8">
      <div className="relative">
        <svg width="600" height="600" viewBox="0 0 600 600">
          <defs>
            <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="10"/>
              <feOffset dx="0" dy="10" result="offsetblur"/>
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.3"/>
              </feComponentTransfer>
              <feMerge>
                <feMergeNode/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            
            {sections.map(section => (
              <linearGradient key={`gradient-${section.id}`} id={`gradient-${section.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: section.color, stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: section.color, stopOpacity: 0.7}} />
              </linearGradient>
            ))}
          </defs>
          
          <g transform={`rotate(${rotation} 300 300)`}>
            {sections.map((section, index) => {
              const isHovered = hoveredSection === section.id;
              const radius = isHovered ? 165 : 160;
              const innerRadius = 40;
              
              return (
                <g key={section.id}>
                  <path
                    d={createArcPath(300, 300, radius, section.startAngle, section.startAngle + section.angle)}
                    fill={`url(#gradient-${section.id})`}
                    stroke="#1f2937"
                    strokeWidth="3"
                    filter="url(#shadow)"
                    style={{
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      transformOrigin: '300px 300px'
                    }}
                    onMouseEnter={() => setHoveredSection(section.id)}
                    onMouseLeave={() => setHoveredSection(null)}
                  />
                  
                  <path
                    d={createArcPath(300, 300, innerRadius, section.startAngle, section.startAngle + section.angle)}
                    fill="#1f2937"
                  />
                </g>
              );
            })}
            
            <circle cx="300" cy="300" r="35" fill="#111827" filter="url(#shadow)"/>
          </g>
          
          {sections.map((section) => {
            const midAngle = section.startAngle + section.angle / 2 - rotation;
            const iconRadius = 120;
            const iconPos = polarToCartesian(300, 300, iconRadius, midAngle);
            const Icon = section.icon;
            
            return (
              <g key={`icon-${section.id}`} transform={`translate(${iconPos.x}, ${iconPos.y})`}>
                <circle 
                  cx="0" 
                  cy="0" 
                  r="30" 
                  fill={hoveredSection === section.id ? section.color : '#1f2937'}
                  stroke={section.color}
                  strokeWidth="2"
                  style={{transition: 'all 0.3s ease'}}
                />
                <foreignObject x="-20" y="-20" width="40" height="40">
                  <div className="flex items-center justify-center w-full h-full">
                    <Icon size={24} color="white" />
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </svg>
        
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
          <div className="text-white text-2xl font-bold">100%</div>
        </div>
      </div>
      
      <div className="ml-12 space-y-4">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <div 
              key={`legend-${section.id}`}
              className="flex items-center space-x-4 p-4 rounded-lg bg-gray-800 border-2 transition-all cursor-pointer"
              style={{
                borderColor: hoveredSection === section.id ? section.color : 'transparent',
                transform: hoveredSection === section.id ? 'scale(1.05)' : 'scale(1)'
              }}
              onMouseEnter={() => setHoveredSection(section.id)}
              onMouseLeave={() => setHoveredSection(null)}
            >
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{backgroundColor: section.color}}
              >
                <Icon size={24} color="white" />
              </div>
              <div>
                <div className="text-white font-semibold">{section.label}</div>
                <div className="text-gray-400 text-sm">{section.percentage}%</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ThreeDCircleChart;