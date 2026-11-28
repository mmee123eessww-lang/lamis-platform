async function getAllTenants() {
  const { data } = await supabase.from("tenants").select("*").order("serial_number");
  return data || [];
}

async function getPendingTopups() {
  const { data } = await supabase
    .from("topup_requests")
    .select("*, tenants(store_name)")
    .eq("status", "pending");
  return data || [];
}
