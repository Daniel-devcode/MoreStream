async function main() {
  try {
    const res = await fetch("http://localhost:3000/api/admin/users");
    const text = await res.text();
    console.log("Status:", res.status);
    console.log("Response:", text.substring(0, 500));
  } catch (err: any) {
    console.error("Fetch error:", err.message);
  }
}
main();
