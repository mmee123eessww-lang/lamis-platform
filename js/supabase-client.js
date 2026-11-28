// 1. تعريف الرابط والمفتاح الخاصين بمشروعك
const SUPABASE_URL = "https://ptbimhwlkzgdlhssfbsh.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_lAwjw9C0S0ZbqjpX0tKtrA_1ZCA1kvK";

// 2. إنشاء الاتصال (لاحظي استخدام Supabase بحرف S كبير)
const supabase = Supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// 3. دوال مساعدة لجلب بيانات المستخدم
async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

async function getProfile(userId) {
  const { data } = await supabase.from("profiles").select("*").eq("id", userId).single();
  return data;
}

async function logout() {
  await supabase.auth.signOut();
  window.location.href = "/login.html";
}
