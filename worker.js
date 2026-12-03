/**
 * Cloudflare Workers 边缘脚本：仅拦截公开访问人数计数器接口 /api/visits，
 * 其余所有静态资源直接由 Cloudflare Static Assets 免费托管返回。
 */

// 允许写入计数接口的合法来源白名单
const ALLOWED_ORIGINS = new Set([
  'https://cards.mrshitsun.com',
  'https://china-college-cards.mr5h1t114514.workers.dev',
  'http://127.0.0.1:18432',
  'http://localhost:18432'
]);

// 模块级建表状态标记，避免同实例热请求重复执行建表 DDL
let schemaReady = false;

/**
 * 构造统一禁用缓存的 JSON 响应
 */
function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate'
    }
  });
}

/**
 * 懒初始化统计数据表
 */
async function ensureSchema(db) {
  if (schemaReady) return;
  await db
    .prepare(
      'CREATE TABLE IF NOT EXISTS site_stats (key TEXT PRIMARY KEY, count INTEGER NOT NULL DEFAULT 0)'
    )
    .run();
  schemaReady = true;
}

/**
 * 查询当前独立访客数（uv）与累计访问次数（pv）
 */
async function readVisitStats(db) {
  const { results } = await db
    .prepare("SELECT key, count FROM site_stats WHERE key IN ('uv', 'pv')")
    .all();
  let uv = 0;
  let pv = 0;
  if (Array.isArray(results)) {
    for (const row of results) {
      if (row && row.key === 'uv') uv = Number(row.count) || 0;
      if (row && row.key === 'pv') pv = Number(row.count) || 0;
    }
  }
  return { uv, pv };
}

/**
 * 原子递增指定统计键的计数
 */
async function incrementStat(db, key) {
  await db
    .prepare(
      'INSERT INTO site_stats (key, count) VALUES (?, 1) ON CONFLICT(key) DO UPDATE SET count = count + 1'
    )
    .bind(key)
    .run();
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 仅处理计数接口，其他路径透传至 Static Assets
    if (url.pathname !== '/api/visits') {
      return env.ASSETS.fetch(request);
    }

    if (!env || !env.DB) {
      return jsonResponse({ ok: false, error: 'db_unavailable' });
    }

    const method = request.method.toUpperCase();
    if (method !== 'GET' && method !== 'POST') {
      return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405);
    }

    if (method === 'POST') {
      const origin = request.headers.get('Origin');
      if (origin && !ALLOWED_ORIGINS.has(origin)) {
        return jsonResponse({ ok: false, error: 'forbidden' }, 403);
      }
    }

    try {
      await ensureSchema(env.DB);

      if (method === 'POST') {
        let newVisitor = false;
        try {
          const body = await request.json();
          newVisitor = Boolean(body && body.newVisitor === true);
        } catch (_) {
          // 请求体为空或非合法 JSON 时仅按普通访问自增 pv
          newVisitor = false;
        }

        await incrementStat(env.DB, 'pv');
        if (newVisitor) {
          await incrementStat(env.DB, 'uv');
        }
      }

      const stats = await readVisitStats(env.DB);
      return jsonResponse({
        ok: true,
        uv: stats.uv,
        pv: stats.pv
      });
    } catch (_) {
      return jsonResponse({ ok: false, error: 'storage_error' });
    }
  }
};
