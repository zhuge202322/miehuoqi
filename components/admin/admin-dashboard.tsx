"use client";

import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import {
  Boxes,
  Building2,
  Check,
  ChevronRight,
  ExternalLink,
  Flame,
  ImageIcon,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Package,
  Pencil,
  Plus,
  Save,
  Trash2,
  Upload,
  X
} from "lucide-react";
import type {
  CmsData,
  CompanySettings,
  ProductCategory,
  ProductRecord,
  SectionImage
} from "@/lib/cms-types";
import styles from "./admin.module.css";

type View = "overview" | "categories" | "products" | "company" | "images" | "security";
type Editor =
  | { kind: "category"; item: ProductCategory; isNew: boolean }
  | { kind: "product"; item: ProductRecord; isNew: boolean }
  | { kind: "image"; item: SectionImage; isNew: boolean }
  | null;

const navItems: { id: View; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "总览", icon: LayoutDashboard },
  { id: "categories", label: "产品类目", icon: Boxes },
  { id: "products", label: "产品管理", icon: Package },
  { id: "company", label: "品牌与客服", icon: Building2 },
  { id: "images", label: "页面图片", icon: ImageIcon },
  { id: "security", label: "账户安全", icon: KeyRound }
];

const pageLabels: Record<string, string> = {
  home: "首页",
  about: "关于我们",
  inquiry: "询价页",
  products: "产品页",
  resources: "资源中心"
};

function makeId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function splitList(value: string) {
  return value.split(/[,\n]/).map((item) => item.trim()).filter(Boolean);
}

async function uploadImage(file: File) {
  const body = new FormData();
  body.append("file", file);
  const response = await fetch("/api/admin/upload", { method: "POST", body });
  const result = (await response.json()) as { url?: string; message?: string };
  if (!response.ok || !result.url) throw new Error(result.message ?? "图片上传失败");
  return result.url;
}

function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const [uploading, setUploading] = useState(false);

  async function onFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      onChange(await uploadImage(file));
    } catch (error) {
      window.alert(error instanceof Error ? error.message : "图片上传失败");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <div className={styles.imageField}>
      <label>{label}<input onChange={(event) => onChange(event.target.value)} placeholder="/images/... 或 https://..." value={value} /></label>
      <label className={styles.uploadButton}>
        <Upload aria-hidden="true" size={17} />{uploading ? "上传中..." : "上传图片"}
        <input accept="image/jpeg,image/png,image/webp,image/gif" disabled={uploading} onChange={onFile} type="file" />
      </label>
      {value ? <div className={styles.imagePreview}><img alt="预览" src={value} /></div> : null}
    </div>
  );
}

export function AdminDashboard({ initialData }: { initialData: CmsData }) {
  const [data, setData] = useState(initialData);
  const [view, setView] = useState<View>("overview");
  const [editor, setEditor] = useState<Editor>(null);
  const [companyDraft, setCompanyDraft] = useState(initialData.company);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const categoryMap = useMemo(() => new Map(data.categories.map((item) => [item.id, item.name])), [data.categories]);

  async function persist(next: CmsData, successMessage: string) {
    setSaving(true);
    setNotice("");
    const response = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next)
    });
    const result = (await response.json()) as CmsData & { message?: string };
    if (response.status === 401) {
      window.location.href = "/admin/login";
      return false;
    }
    if (!response.ok) {
      window.alert(result.message ?? "保存失败");
      setSaving(false);
      return false;
    }
    setData(result);
    setCompanyDraft(result.company);
    setNotice(successMessage);
    setSaving(false);
    window.setTimeout(() => setNotice(""), 2600);
    return true;
  }

  async function saveEditor(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor) return;
    let next = data;
    if (editor.kind === "category") {
      const categories = editor.isNew
        ? [...data.categories, editor.item]
        : data.categories.map((item) => (item.id === editor.item.id ? editor.item : item));
      next = { ...data, categories };
    }
    if (editor.kind === "product") {
      const products = editor.isNew
        ? [...data.products, editor.item]
        : data.products.map((item) => (item.id === editor.item.id ? editor.item : item));
      next = { ...data, products };
    }
    if (editor.kind === "image") {
      const sectionImages = editor.isNew
        ? [...data.sectionImages, editor.item]
        : data.sectionImages.map((item) => (item.id === editor.item.id ? editor.item : item));
      next = { ...data, sectionImages };
    }
    if (await persist(next, editor.isNew ? "已添加" : "修改已保存")) setEditor(null);
  }

  async function remove(kind: "category" | "product" | "image", id: string) {
    if (kind === "category" && data.products.some((item) => item.categoryId === id)) {
      window.alert("该类目仍有关联产品，请先调整或删除相关产品。");
      return;
    }
    if (!window.confirm("确定删除这条内容吗？此操作保存后立即影响前台。")) return;
    const next = {
      ...data,
      categories: kind === "category" ? data.categories.filter((item) => item.id !== id) : data.categories,
      products: kind === "product" ? data.products.filter((item) => item.id !== id) : data.products,
      sectionImages: kind === "image" ? data.sectionImages.filter((item) => item.id !== id) : data.sectionImages
    };
    await persist(next, "已删除");
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  function openNew(kind: "category" | "product" | "image") {
    if (kind === "category") {
      setEditor({ kind, isNew: true, item: { id: makeId("category"), name: "", description: "", sortOrder: data.categories.length + 1, active: true } });
    } else if (kind === "product") {
      setEditor({ kind, isNew: true, item: { id: makeId("product"), name: "", categoryId: data.categories[0]?.id ?? "", agent: "", format: "", image: "", sourceUrl: "", models: [], standards: [], temperature: "", pressure: "", charge: "", rating: "", summary: "", sortOrder: data.products.length + 1, active: true } });
    } else {
      setEditor({ kind, isNew: true, item: { id: makeId("image"), page: "home", section: "", label: "", image: "", alt: "", sortOrder: data.sectionImages.length + 1, active: true } });
    }
  }

  const title = navItems.find((item) => item.id === view)?.label ?? "总览";

  return (
    <div className={styles.adminShell}>
      <aside className={styles.sidebar}>
        <div className={styles.adminBrand}><span><Flame size={21} /></span><div><strong>{data.company.siteName}</strong><small>内容管理后台</small></div></div>
        <nav aria-label="后台导航">
          {navItems.map((item) => {
            const Icon = item.icon;
            return <button className={view === item.id ? styles.navActive : ""} key={item.id} onClick={() => setView(item.id)} type="button"><Icon size={18} /><span>{item.label}</span><ChevronRight size={15} /></button>;
          })}
        </nav>
        <button aria-label="退出登录" className={styles.logoutButton} onClick={logout} title="退出登录" type="button"><LogOut size={18} />退出登录</button>
      </aside>

      <main className={styles.adminMain}>
        <header className={styles.adminHeader}>
          <div><span>网站内容管理</span><h1>{title}</h1></div>
          <div className={styles.headerActions}><a href="/" target="_blank">查看网站<ExternalLink size={16} /></a></div>
        </header>
        {notice ? <div className={styles.notice}><Check size={17} />{notice}</div> : null}

        {view === "overview" ? (
          <section className={styles.overview}>
            <div className={styles.statRow}>
              <article><Boxes size={22} /><strong>{data.categories.length}</strong><span>产品类目</span></article>
              <article><Package size={22} /><strong>{data.products.length}</strong><span>产品</span></article>
              <article><ImageIcon size={22} /><strong>{data.sectionImages.length}</strong><span>页面图片</span></article>
            </div>
            <div className={styles.activityPanel}>
              <div><h2>内容状态</h2><p>所有修改保存后会同步到官网页面。</p></div>
              <dl><div><dt>网站名称</dt><dd>{data.company.siteName}</dd></div><div><dt>客服号码</dt><dd>{data.company.phone || "未设置"}</dd></div><div><dt>最后更新</dt><dd>{new Date(data.updatedAt).toLocaleString("zh-CN")}</dd></div></dl>
            </div>
          </section>
        ) : null}

        {view === "categories" ? (
          <ContentSection title="产品类目" description="用于组织产品系列；有关联产品的类目不能直接删除。" action={() => openNew("category")}>
            <table className={styles.dataTable}><thead><tr><th>类目名称</th><th>说明</th><th>产品数</th><th>状态</th><th>操作</th></tr></thead><tbody>{[...data.categories].sort((a,b) => a.sortOrder-b.sortOrder).map((item) => <tr key={item.id}><td><strong>{item.name}</strong><small>{item.id}</small></td><td>{item.description || "-"}</td><td>{data.products.filter((product) => product.categoryId === item.id).length}</td><td><Status active={item.active} /></td><td><RowActions onEdit={() => setEditor({ kind: "category", item: { ...item }, isNew: false })} onRemove={() => remove("category", item.id)} /></td></tr>)}</tbody></table>
          </ContentSection>
        ) : null}

        {view === "products" ? (
          <ContentSection title="产品管理" description="管理产品资料、规格参数、归属类目和产品主图。" action={() => openNew("product")}>
            <table className={styles.dataTable}><thead><tr><th>产品</th><th>类目</th><th>灭火剂 / 形式</th><th>状态</th><th>操作</th></tr></thead><tbody>{[...data.products].sort((a,b) => a.sortOrder-b.sortOrder).map((item) => <tr key={item.id}><td><div className={styles.productCell}>{item.image ? <img alt="" src={item.image} /> : <span><ImageIcon size={18} /></span>}<div><strong>{item.name}</strong><small>{item.id}</small></div></div></td><td>{categoryMap.get(item.categoryId) ?? "未分类"}</td><td>{item.agent}<small>{item.format}</small></td><td><Status active={item.active} /></td><td><RowActions onEdit={() => setEditor({ kind: "product", item: { ...item }, isNew: false })} onRemove={() => remove("product", item.id)} /></td></tr>)}</tbody></table>
          </ContentSection>
        ) : null}

        {view === "company" ? (
          <section className={styles.settingsPanel}>
            <div className={styles.sectionTitle}><div><h2>品牌与客服</h2><p>统一控制网站名称、Logo、公司信息和客服联系方式。</p></div><button disabled={saving} onClick={() => persist({ ...data, company: companyDraft }, "品牌与客服信息已保存")} type="button"><Save size={17} />保存设置</button></div>
            <div className={styles.settingsGrid}>
              <div className={styles.formGroup}><h3>网站品牌</h3><label>网站名称<input value={companyDraft.siteName} onChange={(e) => setCompanyDraft({ ...companyDraft, siteName: e.target.value })} /></label><label>品牌副标题<input value={companyDraft.siteTagline} onChange={(e) => setCompanyDraft({ ...companyDraft, siteTagline: e.target.value })} /></label><ImageField label="公司 Logo" value={companyDraft.logo} onChange={(logo) => setCompanyDraft({ ...companyDraft, logo })} />{companyDraft.logo ? <button className={styles.textButton} onClick={() => setCompanyDraft({ ...companyDraft, logo: "" })} type="button"><Trash2 size={15} />删除 Logo</button> : null}</div>
              <div className={styles.formGroup}><h3>公司与客服</h3><label>公司全称<input value={companyDraft.legalName} onChange={(e) => setCompanyDraft({ ...companyDraft, legalName: e.target.value })} /></label><label>客服电话<input value={companyDraft.phone} onChange={(e) => setCompanyDraft({ ...companyDraft, phone: e.target.value })} /></label><label>客服邮箱<input type="email" value={companyDraft.email} onChange={(e) => setCompanyDraft({ ...companyDraft, email: e.target.value })} /></label><label>WhatsApp<input value={companyDraft.whatsapp} onChange={(e) => setCompanyDraft({ ...companyDraft, whatsapp: e.target.value })} /></label><label>公司地址<textarea rows={3} value={companyDraft.address} onChange={(e) => setCompanyDraft({ ...companyDraft, address: e.target.value })} /></label><label>企业资料链接<input value={companyDraft.sourceProfile} onChange={(e) => setCompanyDraft({ ...companyDraft, sourceProfile: e.target.value })} /></label></div>
            </div>
          </section>
        ) : null}

        {view === "images" ? (
          <ContentSection title="页面图片" description="按页面和板块管理图片；同一板块可添加多张图片。" action={() => openNew("image")}>
            <table className={styles.dataTable}><thead><tr><th>图片</th><th>页面 / 板块</th><th>名称</th><th>状态</th><th>操作</th></tr></thead><tbody>{[...data.sectionImages].sort((a,b) => a.sortOrder-b.sortOrder).map((item) => <tr key={item.id}><td>{item.image ? <img className={styles.tableImage} alt="" src={item.image} /> : "-"}</td><td><strong>{pageLabels[item.page] ?? item.page}</strong><small>{item.section}</small></td><td>{item.label}<small>{item.alt}</small></td><td><Status active={item.active} /></td><td><RowActions onEdit={() => setEditor({ kind: "image", item: { ...item }, isNew: false })} onRemove={() => remove("image", item.id)} /></td></tr>)}</tbody></table>
          </ContentSection>
        ) : null}

        {view === "security" ? <SecurityPanel /> : null}
      </main>

      {editor ? <EditorDrawer editor={editor} categories={data.categories} saving={saving} onChange={setEditor} onClose={() => setEditor(null)} onSubmit={saveEditor} /> : null}
    </div>
  );
}

function SecurityPanel() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function changePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const currentPassword = String(formData.get("currentPassword") ?? "");
    const newPassword = String(formData.get("newPassword") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (newPassword !== confirmPassword) {
      setMessage("两次输入的新密码不一致");
      return;
    }

    setPending(true);
    setMessage("");
    const response = await fetch("/api/admin/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword })
    });
    const result = (await response.json()) as { message?: string };

    if (response.ok) {
      form.reset();
      window.location.href = "/admin/login?changed=1";
      return;
    }
    if (response.status === 401) {
      window.location.href = "/admin/login";
      return;
    }

    setMessage(result.message ?? "密码修改失败，请稍后重试");
    setPending(false);
  }

  return (
    <section className={styles.settingsPanel}>
      <div className={styles.sectionTitle}>
        <div><h2>账户安全</h2><p>修改后台管理员密码，成功后所有已登录设备都需要重新登录。</p></div>
      </div>
      <div className={styles.securityLayout}>
        <form className={styles.securityForm} onSubmit={changePassword}>
          <div className={styles.securityIntro}><KeyRound aria-hidden="true" size={24} /><div><h3>修改管理员密码</h3><p>新密码至少 10 个字符，建议同时包含字母、数字和符号。</p></div></div>
          <label>当前密码<input autoComplete="current-password" name="currentPassword" required type="password" /></label>
          <label>新密码<input autoComplete="new-password" minLength={10} name="newPassword" required type="password" /></label>
          <label>确认新密码<input autoComplete="new-password" minLength={10} name="confirmPassword" required type="password" /></label>
          {message ? <p aria-live="polite" className={styles.formError}>{message}</p> : null}
          <button className={styles.securityButton} disabled={pending} type="submit"><Save size={17} />{pending ? "修改中..." : "修改密码"}</button>
        </form>
      </div>
    </section>
  );
}

function ContentSection({ title, description, action, children }: { title: string; description: string; action: () => void; children: React.ReactNode }) {
  return <section className={styles.contentPanel}><div className={styles.sectionTitle}><div><h2>{title}</h2><p>{description}</p></div><button onClick={action} type="button"><Plus size={17} />添加</button></div><div className={styles.tableWrap}>{children}</div></section>;
}

function Status({ active }: { active: boolean }) {
  return <span className={active ? styles.statusActive : styles.statusInactive}>{active ? "显示" : "隐藏"}</span>;
}

function RowActions({ onEdit, onRemove }: { onEdit: () => void; onRemove: () => void }) {
  return <div className={styles.rowActions}><button aria-label="编辑" onClick={onEdit} title="编辑" type="button"><Pencil size={16} /></button><button aria-label="删除" onClick={onRemove} title="删除" type="button"><Trash2 size={16} /></button></div>;
}

function EditorDrawer({ editor, categories, saving, onChange, onClose, onSubmit }: { editor: Exclude<Editor, null>; categories: ProductCategory[]; saving: boolean; onChange: (editor: Editor) => void; onClose: () => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  const setItem = (patch: Record<string, unknown>) => onChange({ ...editor, item: { ...editor.item, ...patch } } as Editor);
  const title = `${editor.isNew ? "添加" : "编辑"}${editor.kind === "category" ? "产品类目" : editor.kind === "product" ? "产品" : "页面图片"}`;
  return <div className={styles.drawerBackdrop} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><aside aria-label={title} aria-modal="true" className={styles.drawer} role="dialog"><header><div><span>内容编辑</span><h2>{title}</h2></div><button aria-label="关闭" onClick={onClose} title="关闭" type="button"><X size={20} /></button></header><form onSubmit={onSubmit}>
    {editor.kind === "category" ? <><label>类目名称<input required value={editor.item.name} onChange={(e) => setItem({ name: e.target.value })} /></label><label>类目标识<input disabled={!editor.isNew} required value={editor.item.id} onChange={(e) => setItem({ id: e.target.value })} /></label><label>说明<textarea rows={4} value={editor.item.description} onChange={(e) => setItem({ description: e.target.value })} /></label><label>排序<input min="0" type="number" value={editor.item.sortOrder} onChange={(e) => setItem({ sortOrder: Number(e.target.value) })} /></label><Toggle checked={editor.item.active} label="在前台显示" onChange={(active) => setItem({ active })} /></> : null}
    {editor.kind === "product" ? <><label>产品名称<input required value={editor.item.name} onChange={(e) => setItem({ name: e.target.value })} /></label><label>产品标识（URL）<input disabled={!editor.isNew} required value={editor.item.id} onChange={(e) => setItem({ id: e.target.value })} /></label><label>产品类目<select required value={editor.item.categoryId} onChange={(e) => setItem({ categoryId: e.target.value })}>{categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><div className={styles.fieldRow}><label>灭火剂<input value={editor.item.agent} onChange={(e) => setItem({ agent: e.target.value })} /></label><label>形式<input value={editor.item.format} onChange={(e) => setItem({ format: e.target.value })} /></label></div><ImageField label="产品主图" value={editor.item.image} onChange={(image) => setItem({ image })} /><label>产品简介<textarea required rows={4} value={editor.item.summary} onChange={(e) => setItem({ summary: e.target.value })} /></label><label>型号（逗号或换行分隔）<textarea rows={3} value={editor.item.models.join(", ")} onChange={(e) => setItem({ models: splitList(e.target.value) })} /></label><label>标准（逗号或换行分隔）<textarea rows={3} value={editor.item.standards.join(", ")} onChange={(e) => setItem({ standards: splitList(e.target.value) })} /></label><div className={styles.fieldRow}><label>温度范围<input value={editor.item.temperature} onChange={(e) => setItem({ temperature: e.target.value })} /></label><label>工作压力<input value={editor.item.pressure} onChange={(e) => setItem({ pressure: e.target.value })} /></label></div><div className={styles.fieldRow}><label>充装量<input value={editor.item.charge} onChange={(e) => setItem({ charge: e.target.value })} /></label><label>灭火级别<input value={editor.item.rating} onChange={(e) => setItem({ rating: e.target.value })} /></label></div><label>来源链接<input value={editor.item.sourceUrl} onChange={(e) => setItem({ sourceUrl: e.target.value })} /></label><label>排序<input min="0" type="number" value={editor.item.sortOrder} onChange={(e) => setItem({ sortOrder: Number(e.target.value) })} /></label><Toggle checked={editor.item.active} label="在前台显示" onChange={(active) => setItem({ active })} /></> : null}
    {editor.kind === "image" ? <><div className={styles.fieldRow}><label>页面<select value={editor.item.page} onChange={(e) => setItem({ page: e.target.value })}>{Object.entries(pageLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label><label>板块标识<input required placeholder="例如 hero" value={editor.item.section} onChange={(e) => setItem({ section: e.target.value })} /></label></div><label>图片名称<input required value={editor.item.label} onChange={(e) => setItem({ label: e.target.value })} /></label><ImageField label="图片" value={editor.item.image} onChange={(image) => setItem({ image })} /><label>替代文字<input value={editor.item.alt} onChange={(e) => setItem({ alt: e.target.value })} /></label><label>排序<input min="0" type="number" value={editor.item.sortOrder} onChange={(e) => setItem({ sortOrder: Number(e.target.value) })} /></label><Toggle checked={editor.item.active} label="在前台显示" onChange={(active) => setItem({ active })} /></> : null}
    <footer><button className={styles.cancelButton} onClick={onClose} type="button">取消</button><button disabled={saving} type="submit"><Save size={17} />{saving ? "保存中..." : "保存"}</button></footer>
  </form></aside></div>;
}

function Toggle({ checked, label, onChange }: { checked: boolean; label: string; onChange: (checked: boolean) => void }) {
  return <label className={styles.toggle}><input checked={checked} onChange={(event) => onChange(event.target.checked)} type="checkbox" /><span aria-hidden="true" />{label}</label>;
}
