// Tema seçimi: açık (varsayılan) ya da koyu. Seçim tarayıcıda bu anahtarla saklanır.
export const THEME_KEY = "kc-theme";

// Sayfa boyanmadan önce <head> içinde çalışır; koyu temayı seçmiş ziyaretçide beyaz ekran yanıp sönmez.
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;
