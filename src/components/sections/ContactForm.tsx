"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowIcon } from "@/components/ui/Icons";
import styles from "./ContactForm.module.css";

/**
 * お問い合わせフォーム（Netlify Forms）。
 * - 送信先は public/__forms.html（Next.js が処理しない静的ファイル）。項目名は同ファイルと一致させる
 * - 通知先メールアドレスはコードに書かず、Netlify の管理画面で設定する（docs/contact-form.md）
 */

const ENDPOINT = "/__forms.html";
const TOPICS = ["スポンサー・協賛", "コラボレーション", "取材・メディア", "その他"];

type Status = "idle" | "sending" | "done" | "error";

export function ContactForm({ xUrl }: { xUrl: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const body = new URLSearchParams();
    new FormData(e.currentTarget).forEach((v, k) => {
      if (typeof v === "string") body.append(k, v);
    });
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className={styles.done}>
        <p className={styles.doneTitle}>送信しました</p>
        <p>
          <span className={styles.phrase}>お問い合わせありがとうございます。</span>
          <span className={styles.phrase}>内容を確認のうえ、</span>
          <span className={styles.phrase}>担当者よりご連絡します。</span>
        </p>
      </div>
    );
  }

  return (
    <form name="contact" method="POST" action={ENDPOINT} onSubmit={onSubmit} className={styles.form}>
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="subject" value="【CAT AGGRESSION】サイトからのお問い合わせ" />
      {/* 迷惑送信対策: 人には見えない欄。入力があれば Netlify 側で破棄される */}
      <div className="visually-hidden" aria-hidden="true">
        <label>
          入力しないでください
          <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className={styles.field}>
        <label htmlFor="cf-topic">
          お問い合わせ種別<span className={styles.req}>必須</span>
        </label>
        <select id="cf-topic" name="topic" required defaultValue="">
          <option value="" disabled>
            選択してください
          </option>
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="cf-name">
          お名前<span className={styles.req}>必須</span>
        </label>
        <input id="cf-name" type="text" name="name" required maxLength={100} autoComplete="name" />
      </div>
      <div className={styles.field}>
        <label htmlFor="cf-org">
          会社名・団体名<span className={styles.opt}>任意</span>
        </label>
        <input id="cf-org" type="text" name="organization" maxLength={100} autoComplete="organization" />
      </div>
      <div className={styles.field}>
        <label htmlFor="cf-email">
          メールアドレス<span className={styles.req}>必須</span>
        </label>
        <input id="cf-email" type="email" name="email" required maxLength={200} autoComplete="email" />
      </div>
      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="cf-message">
          お問い合わせ内容<span className={styles.req}>必須</span>
        </label>
        <textarea id="cf-message" name="message" required rows={8} maxLength={5000} />
      </div>

      <div className={`${styles.wide} ${styles.foot}`}>
        <p className={styles.note}>
          <span className={styles.phrase}>
            <Link href="/privacy">プライバシーポリシー</Link>に
          </span>
          <span className={styles.phrase}>同意のうえ送信してください。</span>
        </p>
        <button type="submit" className="btn btn--primary" disabled={status === "sending"}>
          <span>{status === "sending" ? "送信中…" : "同意して送信する"}</span>
          <ArrowIcon className="btn__icon btn__icon--arrow" />
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className={`${styles.wide} ${styles.error}`}>
          <span className={styles.phrase}>送信できませんでした。</span>
          <span className={styles.phrase}>時間をおいて再度お試しいただくか、</span>
          <span className={styles.phrase}>
            <a href={xUrl} target="_blank" rel="noopener noreferrer">
              公式XのDM
            </a>
            でご連絡ください。
          </span>
        </p>
      )}
    </form>
  );
}
