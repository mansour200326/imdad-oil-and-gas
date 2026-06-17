export const LANG_STORAGE_KEY = 'imdad-lang';

/**
 * Runs in <head> before paint: applies the persisted (or browser-preferred)
 * language to <html lang/dir/data-lang> so there's no flash of wrong direction.
 * Plain module (no 'use client') so the server layout can call it directly.
 */
export function langInitScript() {
  return `(function(){try{var l=localStorage.getItem('${LANG_STORAGE_KEY}');if(l!=='en'&&l!=='ar'){l=(navigator.language||'').toLowerCase().indexOf('ar')===0?'ar':'en';}var d=l==='ar'?'rtl':'ltr';var e=document.documentElement;e.lang=l;e.dir=d;e.setAttribute('data-lang',l);}catch(e){}})();`;
}
