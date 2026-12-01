export function DemoBar() {
  const niche = encodeURIComponent("ফ্যাশন বুটিক");
  return (
    <div className="demobar">
      <span>Live Demo by Mohammed Mainuddin · Want a website like this?</span>
      <a href={`https://wa.me/8801794441264?text=আমি%20${niche}%20এর%20ডেমোটি%20নিয়ে%20কথা%20বলতে%20চাই`} target="_blank" rel="noreferrer" className="primary">WhatsApp</a>
      <a href="https://mainuddin.com.bd/website?utm_source=demo&demo=01-fashion-boutique" target="_blank" rel="noreferrer">Packages</a>
    </div>
  );
}
