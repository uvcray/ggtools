"use client";

import { useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowRight, Check, FileText, Image as ImageIcon, ShieldCheck, Zap } from "lucide-react";
import { ToolSearch } from "@/components/tool-search";
import styles from "./hero-comparison.module.css";

type Variant = "workspace" | "task";

export function HeroComparison({ locale }: { locale: "tr" | "en" }) {
  const [variant, setVariant] = useState<Variant>("workspace");
  const tr = locale === "tr";

  return (
    <section className={styles.preview}>
      <div className={styles.intro}>
        <span className={styles.kicker}>{tr ? "HERO TASARIM ÖNİZLEMESİ" : "HERO DESIGN PREVIEW"}</span>
        <h1>{tr ? "İki farklı yaklaşımı karşılaştır." : "Compare two directions."}</h1>
        <p>{tr ? "Hero alanını seçmeden önce iki farklı bilgi hiyerarşisini gerçek arama bileşeniyle deneyebilirsin." : "Try two different information hierarchies with the real search component before choosing a direction."}</p>
        <div className={styles.switcher} role="tablist" aria-label={tr ? "Hero tasarım seçenekleri" : "Hero design options"}>
          <button type="button" role="tab" aria-selected={variant === "workspace"} className={variant === "workspace" ? styles.active : ""} onClick={() => setVariant("workspace")}>
            <span>A</span>{tr ? "Çalışma alanı" : "Workspace"}
          </button>
          <button type="button" role="tab" aria-selected={variant === "task"} className={variant === "task" ? styles.active : ""} onClick={() => setVariant("task")}>
            <span>B</span>{tr ? "Görev odaklı" : "Task first"}
          </button>
        </div>
      </div>

      {variant === "workspace" ? (
        <div className={styles.workspaceHero}>
          <div className={styles.copy}>
            <span className={styles.trust}><ShieldCheck size={14} />{tr ? "Ücretsiz · Üyelik gerektirmez" : "Free · No account required"}</span>
            <h2>{tr ? <>Günlük işler.<br /><em>Daha hızlı.</em><br />Daha kolay.</> : <>Everyday tasks.<br /><em>Faster.</em><br />Easier.</>}</h2>
            <p>{tr ? "PDF, görsel, geliştirici ve hesaplama araçları. İhtiyacını bul, işini tamamla." : "PDF, image, developer and calculation tools. Find what you need and get it done."}</p>
            <ToolSearch />
            <div className={styles.taskLinks}>
              <span>{tr ? "POPÜLER GÖREVLER" : "POPULAR TASKS"}</span>
              <Link href="/pdf/pdf-editor">{tr ? "PDF imzala" : "Sign a PDF"}</Link>
              <Link href="/images/image-compressor">{tr ? "Görsel sıkıştır" : "Compress image"}</Link>
              <Link href="/calculators/financial-calculators">{tr ? "KDV hesapla" : "Calculate VAT"}</Link>
            </div>
            <div className={styles.privacy}><ShieldCheck size={15} />{tr ? "Desteklenen araçlarda dosyaların cihazında kalır." : "Your files stay on your device in supported tools."}</div>
          </div>
          <WorkspaceMock tr={tr} />
        </div>
      ) : (
        <div className={styles.taskHero}>
          <div className={styles.taskCopy}>
            <span className={styles.trust}><Zap size={14} />{tr ? "Günlük işler için pratik araçlar" : "Practical tools for everyday work"}</span>
            <h2>{tr ? <>İşini seç.<br /><em>Gerisini Raykit'e bırak.</em></> : <>Choose the task.<br /><em>Leave the rest to Raykit.</em></>}</h2>
            <p>{tr ? "Araç adını bilmen gerekmiyor. Ne yapmak istediğini yaz, doğru araca ulaş." : "You don't need to know the tool name. Describe what you want to do and find the right tool."}</p>
            <ToolSearch />
            <div className={styles.taskGrid}>
              <Link href="/pdf/pdf-editor"><FileText /><span><b>{tr ? "PDF imzala" : "Sign a PDF"}</b><small>{tr ? "İmzalı PDF dosyası oluştur" : "Create a signed PDF"}</small></span><ArrowRight /></Link>
              <Link href="/images/image-compressor"><ImageIcon /><span><b>{tr ? "Görsel sıkıştır" : "Compress an image"}</b><small>{tr ? "Daha küçük boyutlu görsel al" : "Get a smaller image file"}</small></span><ArrowRight /></Link>
              <Link href="/developer/csv-json-converter"><span className={styles.codeIcon}>{"{ }"}</span><span><b>CSV ⇄ JSON</b><small>{tr ? "Veri formatını dönüştür" : "Convert data formats"}</small></span><ArrowRight /></Link>
            </div>
            <div className={styles.privacy}><ShieldCheck size={15} />{tr ? "Üyelik yok. Desteklenen işlemler tarayıcıda gerçekleşir." : "No account. Supported operations run in your browser."}</div>
          </div>
          <div className={styles.taskVisual}>
            <div className={styles.taskVisualTop}><span>RAYKIT / {tr ? "ARAÇLAR" : "TOOLS"}</span><span>{tr ? "NE YAPMAK İSTİYORSUN?" : "WHAT DO YOU WANT TO DO?"}</span></div>
            <div className={styles.bigTask}><span>01</span><b>{tr ? "Bir PDF'yi düzenle" : "Edit a PDF"}</b><small>{tr ? "İmzala, sayfa ekle veya filigran koy." : "Sign, add pages or apply a watermark."}</small></div>
            <div className={styles.bigTask}><span>02</span><b>{tr ? "Bir görseli küçült" : "Make an image smaller"}</b><small>{tr ? "Kaliteyi kontrol ederek dosya boyutunu azalt." : "Reduce file size while controlling quality."}</small></div>
            <div className={styles.bigTask}><span>03</span><b>{tr ? "Veriyi dönüştür" : "Convert data"}</b><small>{tr ? "CSV ve JSON arasında dönüşüm yap." : "Convert between CSV and JSON."}</small></div>
            <div className={styles.visualFoot}><span><Check size={14}/>{tr ? "Ücretsiz kullanım" : "Free to use"}</span><span><ShieldCheck size={14}/>{tr ? "Gizlilik öncelikli" : "Privacy first"}</span></div>
          </div>
        </div>
      )}
      <div className={styles.note}>{tr ? "Bu sayfa yalnızca tasarım değerlendirmesi içindir. Seçimin onaylanana kadar ana sayfa değişmez." : "This page is for design review only. The homepage stays unchanged until you approve a direction."}</div>
    </section>
  );
}

function WorkspaceMock({ tr }: { tr: boolean }) {
  return (
    <div className={styles.mockWrap} aria-label={tr ? "Temsili tarayıcı çalışma alanı" : "Illustrative browser workspace"}>
      <div className={styles.mockWindow}>
        <div className={styles.mockTop}><span><Image src="/raykit-logo.svg" alt="" width={22} height={22} />raykit</span><i /><i /><i /></div>
        <div className={styles.mockBody}>
          <aside><small>WORKSPACE</small><b><FileText />PDF {tr ? "Düzenle" : "Editor"}</b><span><ImageIcon />{tr ? "Görseller" : "Images"}</span><div><ShieldCheck size={13}/>{tr ? "Yerel işlem" : "Local processing"}</div></aside>
          <div className={styles.mockEditor}>
            <div className={styles.mockEditorHead}><span>{tr ? "PDF ARAÇLARI" : "PDF TOOLS"}</span><b>{tr ? "Dosyan hazır" : "Your file is ready"} <Check size={12}/></b></div>
            <div className={styles.paper}><strong>RAYKIT <small>DOCUMENT</small></strong><i /><i /><i /><div /><i /><i /></div>
            <div className={styles.mockFoot}><span>PDF · 2.4 MB</span><span>{tr ? "1 sayfa" : "1 page"}</span></div>
          </div>
        </div>
      </div>
      <div className={styles.floatNote}><Check size={15}/><span><b>{tr ? "İşlem tamamlandı" : "Task complete"}</b><small>{tr ? "Dosya cihazında hazır" : "File ready on device"}</small></span></div>
    </div>
  );
}
