"use client";
import { useState } from "react";
import Link from "next/link";
import type { NoteTag } from "../../types/note";
import css from "./TagsMenu.module.css";

export default function TagsMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen(!isOpen);

  const tags: NoteTag[] = ["Work", "Personal", "Meeting", "Shopping", "Todo"];

  return (
    <div className={css.menuContainer}>
      <button
        className={css.menuButton}
        onClick={toggle}
      >
        Notes ▾
      </button>
      {isOpen && (
        <ul className={css.menuList}>
          <Link
            href="/notes/filter/All"
            className={css.menuLink}
          >
            All notes
          </Link>
          {tags.map((tag) => (
            <li
              key={tag}
              className={css.menuItem}
            >
              <Link
                href={`/notes/filter/${tag}`}
                className={css.menuLink}
                onClick={() => setIsOpen(false)}
              >
                {tag}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
