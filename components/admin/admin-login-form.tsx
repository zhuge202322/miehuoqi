"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, Flame, LockKeyhole } from "lucide-react";
import styles from "./admin.module.css";

export function AdminLoginForm({ passwordChanged = false }: { passwordChanged?: boolean }) {
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setPending(true);
    setMessage("");

    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: formData.get("username"),
        password: formData.get("password")
      })
    });

    if (response.ok) {
      window.location.href = "/admin";
      return;
    }

    const result = (await response.json()) as { message?: string };
    setMessage(result.message ?? "登录失败，请稍后重试");
    setPending(false);
  }

  return (
    <main className={styles.loginPage}>
      <section className={styles.loginPanel}>
        <div className={styles.loginBrand}>
          <span><Flame aria-hidden="true" size={22} /></span>
          <div><strong>TEZHI FIRE</strong><small>内容管理后台</small></div>
        </div>
        <div className={styles.loginCopy}>
          <LockKeyhole aria-hidden="true" size={28} />
          <h1>登录管理后台</h1>
          <p>管理网站产品、联系方式、品牌信息和页面图片。</p>
        </div>
        <form className={styles.loginForm} onSubmit={onSubmit}>
          {passwordChanged ? <p className={styles.formSuccess}>密码已修改，请使用新密码重新登录。</p> : null}
          <label>用户名<input autoComplete="username" name="username" required /></label>
          <label>密码<input autoComplete="current-password" name="password" required type="password" /></label>
          {message ? <p className={styles.formError}>{message}</p> : null}
          <button disabled={pending} type="submit">
            {pending ? "正在登录..." : "登录"}
            <ArrowRight aria-hidden="true" size={18} />
          </button>
        </form>
      </section>
    </main>
  );
}
