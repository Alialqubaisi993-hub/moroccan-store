-- ==========================================
-- تشغيل هذا الكود في Supabase SQL Editor
-- ==========================================

-- جدول المنتجات
create table if not exists products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  description text,
  price numeric(10,2) not null,
  image_emoji text default '🧴',
  badge text default '',
  in_stock boolean default true,
  created_at timestamp with time zone default now()
);

-- جدول الطلبات
create table if not exists orders (
  id uuid default gen_random_uuid() primary key,
  customer_name text not null,
  customer_phone text not null,
  customer_address text not null,
  total numeric(10,2) not null,
  status text default 'pending',
  created_at timestamp with time zone default now()
);

-- جدول تفاصيل الطلبات
create table if not exists order_items (
  id uuid default gen_random_uuid() primary key,
  order_id uuid references orders(id) on delete cascade,
  product_id uuid references products(id),
  product_name text not null,
  price numeric(10,2) not null,
  quantity integer not null
);

-- تفعيل القراءة العامة للمنتجات
alter table products enable row level security;
create policy "products_public_read" on products for select using (true);
create policy "products_admin_all" on products for all using (true);

-- تفعيل الكتابة العامة للطلبات
alter table orders enable row level security;
create policy "orders_insert" on orders for insert with check (true);
create policy "orders_select" on orders for select using (true);
create policy "orders_admin_all" on orders for all using (true);

alter table order_items enable row level security;
create policy "order_items_insert" on order_items for insert with check (true);
create policy "order_items_select" on order_items for select using (true);

-- بيانات تجريبية
insert into products (name, description, price, image_emoji, badge) values
  ('كريم أركان الملكي', 'غني بزيت الأركان المغربي الأصيل لترطيب عميق', 89.00, '🧴', 'best'),
  ('كريم الورد الدمشقي', 'مستخلص من أجود أنواع الورد المغربي', 75.00, '🌹', ''),
  ('زبدة الشيا النقية', 'مرطب فائق لجميع أنواع البشرة', 65.00, '🫙', 'new'),
  ('كريم الغسول التقليدي', 'وصفة مغربية أصيلة للعناية اليومية', 55.00, '🌿', ''),
  ('زيت الأركان الخالص', '100% طبيعي من جبال الأطلس', 120.00, '✨', 'best'),
  ('كريم جوز الهند والزعفران', 'مزيج فاخر للبشرة المشرقة', 95.00, '🥥', 'new');
