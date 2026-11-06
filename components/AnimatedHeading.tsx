"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedHeadingProps {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
  stagger?: number;
  delay?: number;
  duration?: number;
}

export function AnimatedHeading({
  children,
  className = "",
  as = "h1",
  stagger = 0.05,
  delay = 0.1,
  duration = 0.6,
}: AnimatedHeadingProps) {
  // If children is a simple string, we can split into words & letters
  const renderContent = (node: React.ReactNode): React.ReactNode => {
    if (typeof node === "string") {
      const words = node.split(" ");
      return words.map((word, wordIndex) => {
        if (!word) return null;
        return (
          <span
            key={wordIndex}
            className="inline-block whitespace-nowrap mr-[0.28em]"
          >
            {Array.from(word).map((char, charIndex) => (
              <motion.span
                key={charIndex}
                className="inline-block"
                variants={{
                  hidden: {
                    opacity: 0,
                    x: -16,
                    filter: "blur(12px)",
                  },
                  visible: {
                    opacity: 1,
                    x: 0,
                    filter: "blur(0px)",
                    transition: {
                      duration,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        );
      });
    }

    if (React.isValidElement(node)) {
      const element = node as React.ReactElement<{
        children?: React.ReactNode;
        className?: string;
      }>;
      if (element.props && element.props.children) {
        return React.cloneElement(
          element,
          {},
          renderContent(element.props.children)
        );
      }
      return element;
    }

    if (Array.isArray(node)) {
      return node.map((child, i) => (
        <React.Fragment key={i}>{renderContent(child)}</React.Fragment>
      ));
    }

    return node;
  };

  const Component = motion[as];

  return (
    <Component
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={cn("flex flex-wrap", className)}
    >
      {renderContent(children)}
    </Component>
  );
}

