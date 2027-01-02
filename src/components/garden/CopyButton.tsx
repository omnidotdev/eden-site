import { Button } from "@omnidotdev/thornberry/button";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import type { ReactNode } from "react";

interface Props {
  text: string;
  className?: string;
  /** Shown before the label, inside the button. */
  children?: ReactNode;
}

/**
 * Copies a command and says so on the button.
 */
const CopyButton = ({ text, className, children }: Props) => {
  const [isCopied, setIsCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      toast.error("Couldn't copy. Select the command and copy it instead.");
      return;
    }

    setIsCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setIsCopied(false), 1600);
  };

  return (
    <Button variant="unstyled" className={className} onClick={copy}>
      {children}
      <span className="copy-label" aria-live="polite">
        {isCopied ? "Copied" : "Copy"}
        {!children && <span className="sr-only"> {text}</span>}
      </span>
    </Button>
  );
};

export default CopyButton;
