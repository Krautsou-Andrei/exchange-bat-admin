import {
  WebAppProvider,
  useExpand,
  useWebApp,
} from "@vkruglikov/react-telegram-web-app";
import type { PropsWithChildren } from "react";
import { useEffect, useState } from "react";

const isTelegramMiniApp = () => Boolean(window.Telegram?.WebApp?.initData);
const TELEGRAM_MOBILE_OFFSET_CLASS = "telegram-mobile-offset-active";
const MOBILE_MEDIA_QUERY = "(max-width: 700px)";

const AppWebViewport = ({ children }: PropsWithChildren) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_isExpanded, expand] = useExpand();
  const WebApp = useWebApp();
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    window.matchMedia(MOBILE_MEDIA_QUERY).matches,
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
    const mediaQuery = window.matchMedia(MOBILE_MEDIA_QUERY);
    const handleChange = () => setIsMobileViewport(mediaQuery.matches);

    handleChange();
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const shouldOffsetTelegramViewport =
    isTelegramMiniApp() && WebApp && isMobileViewport;

  useEffect(() => {
    document.body.classList.toggle(
      TELEGRAM_MOBILE_OFFSET_CLASS,
      shouldOffsetTelegramViewport,
    );

    return () => {
      document.body.classList.remove(TELEGRAM_MOBILE_OFFSET_CLASS);
    };
  }, [shouldOffsetTelegramViewport]);

  return (
    <div
      className={
        shouldOffsetTelegramViewport ? "telegram-mobile-viewport-offset" : ""
      }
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
