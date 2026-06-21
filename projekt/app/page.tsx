import React from 'react';
import Link from 'next/link';
import Navbar from '../components/layout/Navbar';

export default function Home() {
  return (
    <div className="home-container">
      <Navbar />
      
      {/* Glow Mesh Background */}
      <div className="mesh-bg"></div>

      <main className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="pulse-dot"></span>
            <span className="badge-text">Rendszer Aktív & Biztonságos</span>
          </div>
          
          <h1 className="hero-title">
            <span className="gradient-text">Okos Kapunyitás</span>
            <br />
            Egyszerűen, a Felhőből.
          </h1>
          
          <p className="hero-description">
            Nyisd ki a garázsajtót vagy a kerti kaput a telefonodról bárhonnan. Supabase által biztosított biztonságos beléptetés és HiveMQ alapú azonnali, valós idejű kommunikáció az ESP32 vezérlővel.
          </p>

          <div className="hero-actions">
            <Link href="/login" className="btn btn-primary">
              Bejelentkezés
            </Link>
            <Link href="/dashboard" className="btn btn-secondary">
              Vezérlőpult megnyitása
            </Link>
          </div>
        </div>

        {/* Architecture Cards */}
        <div className="architecture-grid">
          <div className="glass-panel arc-card">
            <div className="card-icon">🌐</div>
            <h3>Webes Felület</h3>
            <p>
              Next.js 14-es keretrendszerrel épített felület. Gyors, reszponzív, és bárhonnan biztonságosan elérhető a böngészőből.
            </p>
          </div>

          <div className="glass-panel arc-card">
            <div className="card-icon">📡</div>
            <h3>HiveMQ MQTT Bróker</h3>
            <p>
              Kiszolgálja az üzeneteket a weboldal és a kapu között. 100 ezredmásodperc alatti válaszidő a felhőn keresztül.
            </p>
          </div>

          <div className="glass-panel arc-card">
            <div className="card-icon">🔌</div>
            <h3>ESP32 Smart Relé</h3>
            <p>
              A kapura szerelt mikrokontroller. Figyeli a jeleket WiFi-n, meghúzza a relét és visszajelzi a kapu pillanatnyi állapotát.
            </p>
          </div>
        </div>
      </main>

      <footer className="home-footer">
        <p>© 2026 Okos Kapunyitó Projekt. Minden jog fenntartva.</p>
      </footer>
    </div>
  );
}
