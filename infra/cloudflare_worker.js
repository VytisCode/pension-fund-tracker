// Išorinis „žadintuvas“ fondų duomenų rinkimui ir SEB 16:30 patikrai.
// Cron „15,45 11-16 * * MON-FRI“ -> GitHub darbas "Update fund data" (update.yml).
// Cron „30 13,14 * * MON-FRI“ (16:30 Vilniaus laiku žiemą/vasarą) -> "SEB 16:30 alert" (seb_alert.yml);
//   nereikalingas iš dviejų paleidimų pats supranta, kad ne laikas, ir nieko nesiunčia.
//
// Reikalingi nustatymai (Cloudflare -> Worker -> Settings -> Variables and Secrets):
//   GH_WORKFLOW_TOKEN - GitHub tokenas (Secret), turintis teisę „Actions: Read and write“ tik šioje repozitorijoje.

const REPOSITORY = "VytisCode/pension-fund-tracker";
const REF = "main";
const SEB_CRON = "30 13,14 * * MON-FRI";

async function dispatchWorkflow(env, workflowFile) {
  if (!env.GH_WORKFLOW_TOKEN) {
    return { ok: false, error: "GH_WORKFLOW_TOKEN nenustatytas" };
  }
  const resp = await fetch(
    `https://api.github.com/repos/${REPOSITORY}/actions/workflows/${workflowFile}/dispatches`,
    {
      method: "POST",
      headers: {
        "Accept": "application/vnd.github+json",
        "Authorization": `Bearer ${env.GH_WORKFLOW_TOKEN}`,
        "X-GitHub-Api-Version": "2022-11-28",
        "Content-Type": "application/json",
        "User-Agent": "pension-fund-tracker-trigger",
      },
      body: JSON.stringify({ ref: REF }),
    }
  );
  if (resp.status === 204) return { ok: true };
  return { ok: false, status: resp.status, detail: (await resp.text()).slice(0, 300) };
}

export default {
  // Kviečiama pagal Cron Trigger tvarkaraštį.
  async scheduled(event, env, ctx) {
    const file = event.cron === SEB_CRON ? "seb_alert.yml" : "update.yml";
    ctx.waitUntil(
      dispatchWorkflow(env, file).then((r) => console.log(JSON.stringify({ cron: event.cron, file, ...r })))
    );
  },

  // Atidarius worker'io adresą naršyklėje - tik būsenos patikra, nieko nepaleidžia.
  async fetch() {
    return new Response(JSON.stringify({ ok: true, service: "pension-fund-tracker-trigger" }), {
      headers: { "Content-Type": "application/json" },
    });
  },
};
