"use client";

import * as React from "react";
import { UserButton } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { useTheme } from "@/context/theme-context";

interface ThemedUserButtonProps {
  appearance?: React.ComponentProps<typeof UserButton>["appearance"];
}

export function ThemedUserButton({ appearance }: ThemedUserButtonProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <UserButton
      appearance={{
        ...appearance,
        theme: isDark ? (dark as any) : undefined,
        elements: {
          userButtonAvatarBox: "w-9 h-9 ring-2 ring-border-primary rounded-full",
          userButtonPopoverCard: isDark
            ? "!bg-slate-900 !border !border-slate-800 !text-slate-100 !shadow-2xl"
            : "!bg-white !border !border-slate-200 !text-slate-900 !shadow-xl",
          userButtonPopoverActionButton: isDark
            ? "!text-slate-200 hover:!bg-slate-800 active:!bg-slate-700 active:!scale-[0.98] transition-all hover:!text-white"
            : "!text-slate-700 hover:!bg-slate-100 active:!bg-slate-200 active:!scale-[0.98] transition-all hover:!text-slate-900",
          userButtonPopoverActionButtonText: isDark ? "!text-slate-200" : "!text-slate-700",
          userButtonPopoverActionButtonIcon: isDark ? "!text-slate-400" : "!text-slate-500",
          userButtonPopoverFooter: isDark
            ? "!bg-slate-900 !border-t !border-slate-800"
            : "!bg-slate-50 !border-t !border-slate-200",
          userPreviewMainIdentifier: isDark ? "!text-slate-100 font-bold" : "!text-slate-900 font-bold",
          userPreviewSecondaryIdentifier: isDark ? "!text-slate-400" : "!text-slate-500",
          ...appearance?.elements,
        },
      }}
    />
  );
}
