async function getMyTenant() {
  const user = await getCurrentUser();
  if (!user) return null;
  const { data } = await supabase.from("tenants").select("*").eq("owner_id", user.id).maybeSingle();
  return data;
}

async function updateTenantSettings(fields) {
  const tenant = await getMyTenant();
  if (!tenant) throw new Error("لا يوجد متجر");
  const { error } = await supabase.from("tenants").update(fields).eq("id", tenant.id);
  if (error) throw error;
}
