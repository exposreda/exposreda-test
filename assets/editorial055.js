// Редакционная конфигурация. Только подтверждённые публикации.
// id — целое число >= 7, неизменяемое; publishedAt — ISO с часовым поясом.
// kind: news или article; status: published; source: https://...; cover: assets/...
const editorial055 = { pinnedId: null, publications: [] };
const published055 = () => editorial055.publications.filter(x => x && Number.isInteger(x.id) && x.id >= 7 && x.status === 'published' && ['news','article'].includes(x.kind) && ['Выставки','Люди','Идеи','Опыт'].includes(x.section) && x.title && x.summary && Array.isArray(x.body) && x.body.length && x.rubric && typeof x.publishedAt === 'string' && /(?:Z|[+-]\d{2}:\d{2})$/.test(x.publishedAt) && Number.isFinite(Date.parse(x.publishedAt)) && Date.parse(x.publishedAt)<=Date.now() && /^https:\/\//.test(x.source||'')).sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt)||b.id-a.id);
const focus055 = () => {const rows=published055();return rows.find(x=>x.id===editorial055.pinnedId)||rows.find(x=>x.kind==='news')||null};
const item055 = i => published055().find(x=>x.id===i);
const esc055 = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const date055 = x => new Date(x.publishedAt).toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Moscow'});
