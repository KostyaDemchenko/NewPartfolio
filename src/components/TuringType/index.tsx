import React, { useEffect, useRef } from "react";
import { TuringType } from "@/src/utils/functions/turingType";

import "./style.scss";

type TextTags = "p" | "span" | "a" | "h1" | "h2" | "h3" | "h4";

type TuringTypeProps = {
  el: TextTags;
  className?: string;
  text: string;
  speed?: number;
  accuracy?: number;
  callback?: () => void;
  href?: string;
  target?: string;
  rel?: string;
};

const BLOCK_TAGS = new Set<TextTags>(["p", "h1", "h2", "h3", "h4"]);

function TuringTypeText({
  el,
  className,
  text,
  speed = 100,
  accuracy = 0.95,
  callback,
  href,
  target,
  rel,
}: TuringTypeProps) {
  const typedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!typedRef.current) return;
    const typer = new TuringType(typedRef.current, text, {
      interval: speed,
      accuracy: accuracy,
      callback: callback,
    });
    // Stop the timers on unmount; without this, leaving the page mid-typing
    // kept writing into a detached node and Strict Mode typed everything twice.
    return () => typer.pause();
  }, [text, speed, accuracy, callback]);

  // Block lines reserve the size of the finished text from the first paint:
  // an invisible copy sets the size and the typing runs on top of it. Before,
  // the lines started empty, grew as the first letters appeared, and the
  // centred intro jumped up on every visit. The copy also puts the real text
  // into the server HTML for search engines and screen readers.
  if (BLOCK_TAGS.has(el)) {
    return React.createElement(
      el,
      { className: `${className ?? ""} turing-block` },
      <span className='turing-sizer'>{text}</span>,
      <span
        className='turing-typed'
        aria-hidden='true'
        ref={(node: HTMLSpanElement | null) => {
          typedRef.current = node;
        }}
      />
    );
  }

  const inlineProps = {
    className,
    "aria-label": text,
    ref: (node: HTMLElement | null) => {
      typedRef.current = node;
    },
  };

  if (el === "a") {
    return <a href={href} target={target} rel={rel} {...inlineProps}></a>;
  }
  return React.createElement(el, inlineProps);
}

export default TuringTypeText;
