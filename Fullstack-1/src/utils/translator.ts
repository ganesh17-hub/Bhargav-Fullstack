/* eslint-disable @typescript-eslint/no-explicit-any */
export async function translateText(text: string, sourceLang: string, targetLang: string): Promise<string> {
  if (!text) return '';
  const sl = sourceLang.split('-')[0];
  const tl = targetLang.split('-')[0];
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&q=${encodeURIComponent(text)}`;
  
  try {
    const res = await fetch(url);
    const data = await res.json();
    let translated = '';
    data[0].forEach((item: any) => {
      translated += item[0];
    });
    return translated;
  } catch (error) {
    console.error("Translation error:", error);
    return "Error: Translation failed.";
  }
}
