
import React from 'react';

export default function Hero() {
  return (
    <section className="future-hero">
      <div className="hero-content">
        <span className="hero-label">NETWORK INTELLIGENCE / LIVE SYSTEM</span>
        <h1>
          Secure your network.
          <br />
          <span>See everything.</span>
        </h1>
        <p>
          Discover infrastructure, monitor connectivity
          and identify security risks from one workspace.
        </p>
        <div className="hero-status">
          <span className="live-dot" />
          NETWORK MONITORING ACTIVE
        </div>
      </div>

      <div className="hero-visual">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="network-node main-node">CORE</div>
        <div className="network-node node-one">SW</div>
        <div className="network-node node-two">PC</div>
        <div className="network-node node-three">SRV</div>
        <div className="network-line line-one" />
        <div className="network-line line-two" />
        <div className="network-line line-three" />
      </div>
    </section>
  );
}
