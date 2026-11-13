"use client";

import React, { useEffect, useState } from "react";
import { SignupModal } from "@/components/SignupModal";

// 2 minutes and 30 seconds = 150,000 milliseconds
const POPUP_INTERVAL_MS = 2 * 60 * 1000 + 30 * 1000;

export function TimedSignupPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Recurring timer that opens the popup every 2 minutes 30 seconds
    const interval = setInterval(() => {
      setIsOpen(true);
    }, POPUP_INTERVAL_MS);

    return () => clearInterval(interval);
  }, []);

  return <SignupModal open={isOpen} onOpenChange={setIsOpen} />;
}

