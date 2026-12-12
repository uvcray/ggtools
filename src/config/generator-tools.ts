export const generatorTools = [
 {slug:"qr-code-generator",title:{en:"QR Code Generator",tr:"QR Kod Oluşturucu"},description:{en:"Create a downloadable QR code from text or a URL.",tr:"Metin veya bağlantıdan indirilebilir QR kod oluştur."}},
 {slug:"password-generator",title:{en:"Password Generator",tr:"Şifre Oluşturucu"},description:{en:"Generate strong random passwords in your browser.",tr:"Tarayıcında güçlü ve rastgele şifreler oluştur."}},
 {slug:"uuid-generator",title:{en:"UUID Generator",tr:"UUID Oluşturucu"},description:{en:"Generate one or many UUID v4 identifiers.",tr:"Bir veya birden fazla UUID v4 kimliği oluştur."}}
] as const;
export function getGeneratorTool(slug:string){return generatorTools.find(tool=>tool.slug===slug);}
