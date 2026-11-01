import {
  WebAppProvider,
  useExpand,
  useWebApp,
} from "@vkruglikov/react-telegram-web-app";
import type { PropsWithChildren } from "react";
import { useEffect, useState } from "react";

const isTelegramMiniApp = () => Boolean(window.Telegram?.WebApp);
const TELEGRAM_MOBILE_OFFSET_CLASS = "telegram-mobile-offset-active";
const MOBILE_MEDIA_QUERY = "(max-width: 800px)";
const TELEGRAM_VIEWPORT_CLASS = "telegram-mobile-viewport-offset";
const TELEGRAM_VIEWPORT_HEIGHT_VAR = "--telegram-viewport-height";
const TELEGRAM_KEYBOARD_INSET_VAR = "--telegram-keyboard-inset";
const TELEGRAM_VIEWPORT_OFFSET_VAR = "--telegram-mobile-viewport-offset";
const TELEGRAM_FALLBACK_VIEWPORT_OFFSET = 100;

type TelegramInsets = {
  top?: number;
};

type TelegramWebAppWithInsets = {
  contentSafeAreaInset?: TelegramInsets;
  safeAreaInset?: TelegramInsets;
};

const AppWebViewport = ({ children }: PropsWithChildren) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_isExpanded, expand] = useExpand();
  const WebApp = useWebApp();
  const [hasTelegramWebApp, setHasTelegramWebApp] = useState(() =>
    isTelegramMiniApp(),
  );
  const [isMobileViewport, setIsMobileViewport] = useState(
    () => window.matchMedia(MOBILE_MEDIA_QUERY).matches,
  );

  useEffect(() => {
    try {
      if (isTelegramMiniApp() && WebApp) {
        expand();
        WebApp.requestFullscreen?.();
        WebApp.disableVerticalSwipes?.();
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      /* empty */
    }
  }, [WebApp, expand]);

  useEffect(() => {
    if (hasTelegramWebApp) return;

    const checkTelegramWebApp = () => {
      if (isTelegramMiniApp()) {
        setHasTelegramWebApp(true);
      }
    };
    const intervalId = window.setInterval(checkTelegramWebApp, 100);

    checkTelegramWebApp();

    return () => window.clearInterval(intervalId);
  }, [hasTelegramWebApp]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_MEDIA_QUERY);
    const handleChange = () => setIsMobileViewport(mediaQuery.matches);

    handleChange();
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const shouldOffsetTelegramViewport = hasTelegramWebApp && isMobileViewport;

  useEffect(() => {
    document.body.classList.toggle(
      TELEGRAM_MOBILE_OFFSET_CLASS,
      shouldOffsetTelegramViewport,
    );

    return () => {
      document.body.classList.remove(TELEGRAM_MOBILE_OFFSET_CLASS);
    };
  }, [shouldOffsetTelegramViewport]);

  useEffect(() => {
    if (!shouldOffsetTelegramViewport) {
      document.documentElement.style.removeProperty(
        TELEGRAM_VIEWPORT_HEIGHT_VAR,
      );
      document.documentElement.style.removeProperty(
        TELEGRAM_KEYBOARD_INSET_VAR,
      );
      document.documentElement.style.removeProperty(
        TELEGRAM_VIEWPORT_OFFSET_VAR,
      );

      return;
    }

    const visualViewport = window.visualViewport;

    const updateViewportVars = () => {
      const viewportHeight = visualViewport?.height ?? window.innerHeight;
      const keyboardInset = Math.max(
        0,
        window.innerHeight - viewportHeight - (visualViewport?.offsetTop ?? 0),
      );
      const telegramWebApp = window.Telegram?.WebApp as
        | TelegramWebAppWithInsets
        | undefined;
      const topInset = Math.max(
        TELEGRAM_FALLBACK_VIEWPORT_OFFSET,
        telegramWebApp?.contentSafeAreaInset?.top ??
          telegramWebApp?.safeAreaInset?.top ??
          0,
      );

      document.documentElement.style.setProperty(
        TELEGRAM_VIEWPORT_HEIGHT_VAR,
        `${viewportHeight}px`,
      );
      document.documentElement.style.setProperty(
        TELEGRAM_VIEWPORT_OFFSET_VAR,
        `${topInset}px`,
      );
      document.documentElement.style.setProperty(
        TELEGRAM_KEYBOARD_INSET_VAR,
        `${keyboardInset}px`,
      );
    };

    const handleFocusIn = () => {
      requestAnimationFrame(() => {
        const activeElement = document.activeElement;

        if (
          activeElement instanceof HTMLInputElement ||
          activeElement instanceof HTMLTextAreaElement
        ) {
          activeElement.scrollIntoView({
            block: "nearest",
            behavior: "smooth",
          });
        }
      });
    };

    updateViewportVars();

    visualViewport?.addEventListener("resize", updateViewportVars);
    visualViewport?.addEventListener("scroll", updateViewportVars);
    window.addEventListener("resize", updateViewportVars);
    document.addEventListener("focusin", handleFocusIn);

    return () => {
      visualViewport?.removeEventListener("resize", updateViewportVars);
      visualViewport?.removeEventListener("scroll", updateViewportVars);
      window.removeEventListener("resize", updateViewportVars);
      document.removeEventListener("focusin", handleFocusIn);
      document.documentElement.style.removeProperty(
        TELEGRAM_VIEWPORT_HEIGHT_VAR,
      );
      document.documentElement.style.removeProperty(
        TELEGRAM_KEYBOARD_INSET_VAR,
      );
      document.documentElement.style.removeProperty(
        TELEGRAM_VIEWPORT_OFFSET_VAR,
      );
    };
  }, [shouldOffsetTelegramViewport]);

  return (
    <div
      className={shouldOffsetTelegramViewport ? TELEGRAM_VIEWPORT_CLASS : ""}
    >
      {children}
    </div>
  );
};

export const AppWebProvider = ({ children }: PropsWithChildren) => (
  <WebAppProvider options={{ smoothButtonsTransition: true }}>
    <AppWebViewport>{children}</AppWebViewport>
  </WebAppProvider>
);
