// Gửi mail báo bản patch mới qua Brevo. Chạy từ GitHub: tab Actions > "Gửi thông báo patch".
const GAMES = {
  'Hana Awase New Moon': ['hana-awase-vi', 'hana'], 'Reine des Fleurs': ['RDF', 'reine'], 'Matsurika no Kei': ['Matsurika-VI', 'matsu'],
  'Moshi Kono Sekai ni Kami-sama': ['Kami-EN', 'kami'], 'Monochrome Wizard': ['Monochrome-Wizard'], 'Virche Evermore': ['VE-ES', 'virche'],
  'Side Kicks! beyond': ['SideKicks-EN', 'side'], 'Shiro to Kuro no Alice': ['Alice-EN', 'alice'], 'Collar×Malice': ['CxM-VI', 'cxm'], 'UN:LOGICAL': ['ul-vi-patch', 'ul'],
};
const env = process.env, SITE = 'https://foxiary.github.io', BREVO = env.BREVO_URL || 'https://api.brevo.com/v3', GH = env.GH_URL || 'https://api.github.com';
const stop = m => { console.error('Lỗi: ' + m); process.exit(1); };
const thieu = ['BREVO_API_KEY', 'BREVO_LIST_ID', 'BREVO_SENDER'].filter(k => !env[k]);
if (thieu.length) stop('chưa có ' + thieu.join(', ') + ' trong Settings > Secrets and variables > Actions.');
if (!GAMES[env.GAME]) stop('không có game "' + env.GAME + '".');
const that = env.KIEU === 'Gửi cho mọi người', [repo, bia] = GAMES[env.GAME];

async function goi(url, opt) {
  const r = await fetch(url, opt), text = await r.text();
  if (!r.ok) stop(`${new URL(url).host} trả về ${r.status}: ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : null;
}
const brevo = (path, body) => goi(BREVO + path, { method: 'POST', headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' }, body: body && JSON.stringify(body) });

// lấy bản đăng gần nhất, kể cả pre-release (Alice chỉ có loại này)
const dsach = await goi(`${GH}/repos/Foxiary/${repo}/releases?per_page=30`, { headers: { accept: 'application/vnd.github+json', ...(env.GITHUB_TOKEN && { authorization: 'Bearer ' + env.GITHUB_TOKEN }) } });
const rel = dsach.filter(r => !r.draft).sort((a, b) => b.published_at.localeCompare(a.published_at))[0];
if (!rel) stop(repo + ' chưa có bản phát hành nào.');
// thêm cả { } để ghi chú không bị Brevo hiểu là biến
const esc = s => s.replace(/[&<>"{}]/g, c => `&#${c.charCodeAt(0)};`);
const html = `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body style="margin:0;background:#fbf9ff;color:#1d1a4a;font:16px/1.6 Arial,sans-serif">
<table role="presentation" width="100%"><tr><td align="center" style="padding:24px 12px"><table role="presentation" width="100%" style="max-width:520px;background:#fff;border:4px solid #1d1a4a;border-radius:16px"><tr><td style="padding:28px">
${bia ? `<img src="${SITE}/covers/${bia}.jpg" alt="Bìa ${esc(env.GAME)}" width="180" style="display:block;border:3px solid #1d1a4a;border-radius:6px;margin-bottom:20px">` : ''}
<h1 style="font-size:24px;line-height:1.3;margin:0 0 12px">${esc(env.GAME)} có bản mới</h1>
<p style="margin:0 0 12px">Phiên bản: <b>${esc(rel.tag_name)}</b></p>
${env.GHI_CHU ? `<p style="margin:0 0 12px">${esc(env.GHI_CHU)}</p>` : ''}
<p style="margin:20px 0"><a href="${rel.html_url}" style="display:inline-block;background:#ff5fa8;color:#1d1a4a;font-weight:bold;text-decoration:none;border:3px solid #1d1a4a;border-radius:12px;padding:12px 22px">Tải về</a></p>
<p style="margin:0;font-size:14px">Cách cài có trên <a href="${SITE}" style="color:#c4206f">Góc otome của Foxiary</a>.</p>
</td></tr></table>
<p style="font-size:13px;color:#5b578a">Bạn nhận mail này vì đã đăng ký trên trang của Foxiary. <a href="{{ unsubscribe }}" style="color:#5b578a">Huỷ đăng ký</a></p>
</td></tr></table></body></html>`;

const { id } = await brevo('/emailCampaigns', {
  name: `${that ? '' : '[Thử] '}${env.GAME} ${rel.tag_name}`, subject: `${env.GAME} có bản mới (${rel.tag_name})`,
  sender: { name: 'Foxiary', email: env.BREVO_SENDER }, htmlContent: html, recipients: { listIds: [Number(env.BREVO_LIST_ID)] },
});
if (that) await brevo(`/emailCampaigns/${id}/sendNow`);
else await brevo(`/emailCampaigns/${id}/sendTest`, { emailTo: [env.BREVO_SENDER] });
console.log(`${that ? 'Đã gửi cho cả danh sách' : 'Đã gửi thử cho riêng bạn'}: ${env.GAME} ${rel.tag_name} (chiến dịch ${id}).`);
