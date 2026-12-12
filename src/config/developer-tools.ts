export const developerTools = [
 {slug:"json-formatter",title:{en:"JSON Formatter",tr:"JSON Biçimlendirici"},description:{en:"Format, minify and validate JSON data.",tr:"JSON verilerini biçimlendir, küçült ve doğrula."}},
 {slug:"base64-encoder-decoder",title:{en:"Base64 Encoder / Decoder",tr:"Base64 Kodlayıcı / Çözücü"},description:{en:"Encode and decode UTF-8 text with Base64.",tr:"UTF-8 metinleri Base64 ile kodla ve çöz."}},
 {slug:"url-encoder-decoder",title:{en:"URL Encoder / Decoder",tr:"URL Kodlayıcı / Çözücü"},description:{en:"Encode or decode URL components safely.",tr:"URL bileşenlerini güvenli biçimde kodla veya çöz."}}
] as const;
export function getDeveloperTool(slug:string){return developerTools.find(tool=>tool.slug===slug);}
