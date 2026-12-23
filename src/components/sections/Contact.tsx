import Link from "next/link";
import type { SiteSettings } from "@/lib/cms/types";
import { ArrowIcon, MailIcon, XIcon } from "@/components/ui/Icons";
import styles from "./Simple.module.css";

/** showFormLink: フォームのあるページ（/contact）ではボタンを出さない */
export function Contact({ settings, showFormLink = true }: { settings: SiteSettings; showFormLink?: boolean }) {
  const email = settings.contactEmail?.trim();
  const url = settings.contactUrl?.trim();
  const xUrl = settings.officialXUrl;

  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className={styles.contactShape} aria-hidden="true" />
      <div className={`container ${styles.contactInner}`}>
        <p className={`sec-eyebrow ${styles.contactEyebrow}`}>Join Us</p>
        <h2 id="contact-title" className={styles.contactTitle}>
          <span>Leave</span>
          <span className={styles.contactTitleOutline}>Your Mark</span>
        </h2>
        <p className={styles.contactText}>
          <span className="phrase">スポンサー・協賛、</span>
          <span className="phrase">コラボレーション、</span>
          <span className="phrase">取材・メディア、</span>
          <span className="phrase">その他のご相談を</span>
          <span className="phrase">受け付けています。</span>
          {!showFormLink && (
            <>
              <br />
              <span className="phrase">フォームのほか、</span>
              <span className="phrase">公式XのDMでも</span>
              <span className="phrase">ご連絡いただけます。</span>
            </>
          )}
        </p>
        <div className={styles.contactActions}>
          {showFormLink && (
            <Link href="/contact#form" className="btn btn--primary">
              <span>お問い合わせフォーム</span>
              <ArrowIcon className="btn__icon btn__icon--arrow" />
            </Link>
          )}
          {url && (
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn--ghost-light">
              <span>外部フォーム</span>
              <ArrowIcon className="btn__icon btn__icon--arrow" />
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`} className="btn btn--ghost-light">
              <MailIcon className="btn__icon" />
              <span>{email}</span>
            </a>
          )}
          <a href={xUrl} target="_blank" rel="noopener noreferrer" className={showFormLink ? "btn btn--ghost-light" : "btn btn--primary"}>
            <XIcon className="btn__icon" />
            <span>{showFormLink ? "公式X" : "公式Xで問い合わせる"}</span>
          </a>
        </div>
        <ul className={styles.contactTopics} aria-label="お問い合わせ内容">
          <li>Sponsorship</li>
          <li>Collaboration</li>
          <li>Press</li>
          <li>Others</li>
        </ul>
      </div>
    </section>
  );
}
