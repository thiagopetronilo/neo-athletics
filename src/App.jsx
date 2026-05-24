import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ArrowLeft, ArrowRight, ShoppingBag, Activity } from 'lucide-react';
import { products } from './data';
import { useScramble } from './useScramble';

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slideRef = useRef(null);
  const metaRef = useRef(null);
  const hudRef = useRef(null);

  const currentProduct = products[activeIndex];

  const scrambledName = useScramble(currentProduct.name, 25, 3);
  const scrambledCategory = useScramble(currentProduct.category, 20, 2);
  const scrambledCoords = useScramble(currentProduct.telemetry.coords, 15, 2);

  const handleSlideChange = (direction) => {
    let nextIndex = activeIndex;
    
    if (direction === 'next') {
      nextIndex = activeIndex === products.length - 1 ? 0 : activeIndex + 1;
    } else {
      nextIndex = activeIndex === 0 ? products.length - 1 : activeIndex - 1;
    }

    const tl = gsap.timeline({
      onComplete: () => setActiveIndex(nextIndex)
    });

    // Animação de saída englobando também o painel de telemetria
    tl.to([slideRef.current, metaRef.current, hudRef.current], {
      opacity: 0,
      y: 15,
      duration: 0.25,
      stagger: 0.02,
      ease: 'power2.in'
    });

    // Animação de entrada remontando tudo de forma fluida
    tl.to([slideRef.current, metaRef.current, hudRef.current], {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.04,
      ease: 'power3.out',
      delay: 0.1
    });
  };

  useEffect(() => {
    gsap.fromTo([slideRef.current, metaRef.current, hudRef.current], 
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.05, ease: 'power3.out' }
    );
  }, []);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', backgroundColor: '#050507' }}>
      <div className="scanline" />

      {/* CABEÇALHO HUD */}
      <header style={{
        position: 'absolute', top: '0', left: '0', width: '100%', padding: '40px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10
      }}>
        <div style={{ fontFamily: 'monospace', fontSize: '12px', fontWeight: 'bold', color: '#007BFF', letterSpacing: '1px' }}>
          NEO_ATHLETICS // SYSTEM_DECRYPT_v2.0
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', cursor: 'pointer' }}>
          <ShoppingBag size={16} color="#00f3ff" />
          <span>CART [0]</span>
        </div>
      </header>

      {/* GRID PRINCIPAL */}
      <div style={{
        display: 'flex', width: '100%', height: '100%', 
        alignItems: 'center', padding: '0 80px', gap: '60px'
      }}>
        
        {/* BLOCO ESQUERDO: TEXTOS */}
        <div style={{ width: '45%', display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
          <span style={{ fontSize: '14px', color: '#007BFF', marginBottom: '10px', fontFamily: 'monospace' }}>
            ID_{currentProduct.id} // {scrambledCategory}
          </span>
          
          <h1 style={{ fontSize: '3rem', fontWeight: '800', lineHeight: '1.1', marginBottom: '20px', letterSpacing: '-1px', color: '#fff', minHeight: '3.3rem' }}>
            {scrambledName}
          </h1>
          
          <div ref={metaRef}>
            <p style={{ fontSize: '14px', color: '#a1a1aa', lineHeight: '1.6', marginBottom: '30px', maxWidth: '400px' }}>
              {currentProduct.desc}
            </p>
            
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px' }}>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>SPECIFICATION_MATRIX:</span>
              <div style={{ fontSize: '13px', color: '#00f3ff', fontWeight: 'bold', marginTop: '4px' }}>
                {currentProduct.tech}
              </div>
            </div>
          </div>
        </div>

        {/* BLOCO DIREITO: PREÇO + NOVO PAINEL DE TELEMETRIA HUD */}
        <div style={{ width: '55%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* CONTAINER DO PREÇO */}
          <div ref={slideRef} style={{ 
            width: '100%', height: '340px', background: 'rgba(255,255,255,0.01)',
            border: '1px solid rgba(255,255,255,0.05)', position: 'relative',
            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'
          }}>
            <div style={{ fontSize: '5.5rem', fontWeight: '800', color: 'rgba(255,255,255,0.02)', userSelect: 'none', position: 'absolute' }}>
              {currentProduct.id}
            </div>

            <div style={{ zIndex: 2, textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#fff', letterSpacing: '2px' }}>
                {currentProduct.price}
              </div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '10px', letterSpacing: '4px' }}>
                SYSTEM_SECURE_NODE
              </div>
            </div>

            <div style={{ position: 'absolute', top: '20px', left: '20px', width: '10px', height: '10px', borderTop: '2px solid #007BFF', borderLeft: '2px solid #007BFF' }} />
            <div style={{ position: 'absolute', bottom: '20px', right: '20px', width: '10px', height: '10px', borderBottom: '2px solid #007BFF', borderRight: '2px solid #007BFF' }} />
          </div>

          {/* PAINEL DINÂMICO DE TELEMETRIA (MOLDURA GRÁFICA INFERIOR) */}
          <div ref={hudRef} style={{
            width: '100%', padding: '20px', background: 'rgba(0,123,255,0.01)',
            border: '1px solid rgba(0,123,255,0.1)', display: 'flex', justifyContent: 'space-between',
            alignItems: 'center', fontFamily: 'monospace', fontSize: '11px'
          }}>
            
            {/* 1. Barras de Carregamento que mudam de largura dinamicamente */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '45%' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,0.5)', marginBottom: '3px' }}>
                  <span>LOAD_CAPACITY:</span>
                  <span style={{ color: '#00f3ff' }}>{currentProduct.telemetry.power}</span>
                </div>
                <div style={{ width: '100%', height: '3px', background: 'rgba(255,255,255,0.05)' }}>
                  <div style={{ width: currentProduct.telemetry.power, height: '100%', background: '#007BFF', transition: 'width 0.6s cubic-bezier(0.25, 1, 0.5, 1)' }} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,0.5)', marginBottom: '3px' }}>
                  <span>THERMAL_REG:</span>
                  <span style={{ color: '#00f3ff' }}>{currentProduct.telemetry.thermal}</span>
                </div>
                <div style={{ width: '100%', height: '3px', background: 'rgba(255,255,255,0.05)' }}>
                  <div style={{ width: currentProduct.telemetry.thermal, height: '100%', background: '#00f3ff', transition: 'width 0.6s cubic-bezier(0.25, 1, 0.5, 1)' }} />
                </div>
              </div>
            </div>

            {/* 2. Elemento de Onda Gráfica Estática/Animada (SVG de varredura de sinal) */}
            <div style={{ width: '20%', display: 'flex', justifyContent: 'center' }}>
              <svg width="60" height="30" viewBox="0 0 60 30" style={{ opacity: 0.5 }}>
                <path 
                  d="M0,15 Q10,5 20,15 T40,15 T60,15" 
                  fill="none" 
                  stroke="#00f3ff" 
                  strokeWidth="1.5"
                  strokeDasharray="4 2"
                />
                <circle cx="30" cy="15" r="3" fill="#007BFF" className="animate-ping" style={{ animationDuration: '2s' }} />
              </svg>
            </div>

            {/* 3. Output de Coordenadas que se reembaralham */}
            <div style={{ width: '35%', textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ color: 'rgba(255,255,255,0.3)' }}>TARGET_NODE_LOC:</div>
              <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '12px', letterSpacing: '0.5px' }}>
                [{scrambledCoords}]
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', justifyContent: 'flex-end', color: '#27c93f', fontSize: '10px' }}>
                <span style={{ width: '5px', height: '5px', background: '#27c93f', borderRadius: '50%' }} />
                <span>STREAM_LIVE</span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* CONTROLES DE NAVEGAÇÃO */}
      <footer style={{
        position: 'absolute', bottom: '0', left: '0', width: '100%', padding: '40px 80px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10
      }}>
        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>
          CORE_ENGINE: CUSTOM_SCRAMBLE_HOOK + HUD_TELEMETRY
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
          <button 
            onClick={() => handleSlideChange('prev')}
            style={{
              background: 'none', border: '1px solid rgba(255,255,255,0.1)', color: '#fff',
              padding: '12px 24px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
              fontFamily: 'monospace'
            }}
          >
            <ArrowLeft size={16} />
            <span>PREV</span>
          </button>
          <button 
            onClick={() => handleSlideChange('next')}
            style={{
              background: 'none', border: '1px solid rgba(255,255,255,0.1)', color: '#fff',
              padding: '12px 24px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
              fontFamily: 'monospace'
            }}
          >
            <span>NEXT</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </footer>
    </div>
  );
}