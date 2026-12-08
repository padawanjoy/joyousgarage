"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Logo } from "./logo";

const subscribeNothing = () => () => {};
const getYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export function Footer() {
  const year = useSyncExternalStore(subscribeNothing, getYear, getServerYear);

  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-brand">
          <Logo href="/" size="1.15rem" />
          <p>
            개발자 <strong>Padawan Joy</strong>의 작업실.
            <br />
            만들고, 배우고, 기록합니다.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <h2 className="footer-heading">Browse</h2>
            <ul>
              <li><Link href="/writing">Writing</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/uses">Uses</Link></li>
              <li><Link href="/about">About</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="footer-heading">Elsewhere</h2>
            <ul>
              <li><a href="https://github.com/padawanjoy" target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href="https://www.threads.com/@padawan.joy" target="_blank" rel="noreferrer">Threads</a></li>
              <li><a href="https://x.com/padawanjoy" target="_blank" rel="noreferrer">X</a></li>
              <li><a href="/rss.xml">RSS</a></li>
              <li><Link href="/#newsletter">Newsletter</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {year} JoyousGarage</span>
        <Link href="/privacy">Privacy Policy</Link>
      </div>
    </footer>
  );
}
