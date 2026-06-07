# زهرة المغرب — متجر الكريمات المغربية

## الخطوة 1: تجهيز Supabase

1. روح Supabase → SQL Editor
2. انسخ كامل محتوى ملف `supabase_setup.sql`
3. الصق واضغط Run
4. راح تشوف الجداول والمنتجات التجريبية اتضافت

## الخطوة 2: رفع المشروع على GitHub

```bash
# في مجلد المشروع
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/USERNAME/moroccan-store.git
git push -u origin main
```

## الخطوة 3: Deploy على Vercel

1. روح vercel.com → New Project
2. اربط الـ GitHub repo
3. اضغط Deploy — خلاص!

**مهم:** بعد الـ deploy، روح Vercel → Settings → Environment Variables وأضف:
- `VITE_SUPABASE_URL` = `https://epjdsvmcxtuvihomqqgd.supabase.co`
- `VITE_SUPABASE_ANON_KEY` = مفتاحك

ثم Redeploy.

## تشغيل محلي

```bash
npm install
npm run dev
```

## صفحات الموقع

- `/` — المتجر الرئيسي
- `/checkout` — إتمام الطلب
- `/success` — تأكيد الطلب
- `/admin` — لوحة التحكم
