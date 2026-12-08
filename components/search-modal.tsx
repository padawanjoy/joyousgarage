"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { useEffect, useMemo, useRef, useState } from "react";
import Fuse, { type FuseResult } from "fuse.js";
import { formatPostDate, type SearchIndexEntry } from "@/lib/post-utils";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: Props) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchIndexEntry[] | null>(null);
  const [active, setActive] = useState(0);
  const [prevOpen, setPrevOpen] = useState(open);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  useFocusTrap(dialogRef, open);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (!open) {
      setQuery("");
      setActive(0);
    }
  }

  useEffect(() => {
    if (!open || index) return;
    fetch("/api/search-index")
      .then((r) => r.json())
      .then((data) => setIndex(data as SearchIndexEntry[]))
      .catch(() => setIndex([]));
  }, [open, index]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    return () => clearTimeout(t);
  }, [open]);

  const results = useMemo<SearchIndexEntry[]>(() => {
    if (!index) return [];
    if (!query.trim()) return index.slice(0, 8);
    const fuse = new Fuse(index, {
      keys: [
        { name: "title", weight: 2 },
        { name: "description", weight: 1 },
        { name: "tags", weight: 1.5 },
        { name: "category", weight: 0.5 },
      ],
      threshold: 0.4,
      ignoreLocation: true,
    });
    return fuse.search(query).slice(0, 12).map((r: FuseResult<SearchIndexEntry>) => r.item);
  }, [query, index]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((i) => Math.min(i + 1, results.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && results[active]) {
        e.preventDefault();
        onClose();
        router.push(`/writing/${results[active].slug}`);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, results, active, onClose, router]);

  if (!open) return null;

  return (
    <div className="search-overlay" onClick={onClose}>
      <div
        ref={dialogRef}
        className="search-modal"
        role="dialog"
        aria-modal="true"
        aria-label="글 검색"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="search-input-row">
          <svg
            className="search-icon"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            className="search-input"
            type="search"
            aria-label="글 검색"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `search-option-${active}` : undefined}
            placeholder="제목, 설명, 태그로 검색"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            spellCheck={false}
            autoComplete="off"
          />
          <kbd className="search-kbd">Esc</kbd>
        </div>

        <div className="search-results">
          <p className="sr-only" aria-live="polite">
            {index ? (query ? `검색 결과 ${results.length}개` : "") : "불러오는 중"}
          </p>
          {!index ? (
            <div className="search-msg">불러오는 중…</div>
          ) : results.length === 0 ? (
            <div className="search-msg">
              {query ? "검색 결과가 없어요." : "아직 발행된 글이 없어요."}
            </div>
          ) : (
            <ul className="search-list" id="search-results" role="listbox" aria-label="검색 결과">
              {!query && (
                <li className="search-section-label" role="presentation">최근 글</li>
              )}
              {results.map((post, i) => (
                <li key={post.slug} role="presentation">
                  <Link
                    id={`search-option-${i}`}
                    role="option"
                    aria-selected={i === active}
                    href={`/writing/${post.slug}`}
                    className={`search-item ${i === active ? "active" : ""}`}
                    onClick={onClose}
                    onMouseEnter={() => setActive(i)}
                  >
                    <div className="search-item-meta">
                      <span className="search-item-cat">{post.category}</span>
                      <span className="search-item-date">{formatPostDate(post.date)}</span>
                    </div>
                    <div className="search-item-title">{post.title}</div>
                    <div className="search-item-desc">{post.description}</div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="search-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> 이동</span>
          <span><kbd>Enter</kbd> 열기</span>
          <span><kbd>Esc</kbd> 닫기</span>
        </div>
      </div>
    </div>
  );
}
