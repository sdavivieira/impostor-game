import { useEffect } from "react";

export default function AdBanner() {
  useEffect(() => {
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.error("Erro ao carregar anúncio:", e);
    }
  }, []);

  return (
    <ins
      className="adsbygoogle"
      style={{ display: "block" }}
      data-ad-client={process.env.REACT_APP_ADSENSE_CLIENT}
      data-ad-slot={process.env.REACT_APP_ADSENSE_SLOT}
      data-ad-format="auto"
      data-full-width-responsive="true"
    ></ins>
  );
}
