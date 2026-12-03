import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
let failures = 0;

function pass(msg) {
  console.log(`✅ ${msg}`);
}
function fail(msg) {
  console.error(`❌ ${msg}`);
  failures++;
}

console.log('🔎 [KOCity BTL Verifier] Kiểm tra trọn bộ 4 phần BTL: Prompt Engineering, 10 AI Skills, Workflow n8n & Báo cáo Hệ sinh thái...\n');

// 1. Check required docs for all 4 BTL pillars
const requiredDocs = [
  'README.md',
  'CLAUDE.md',
  'SKILL.md',
  'docs/AI_PROMPT_ENGINEERING.md',
  'docs/AI_SKILLS_BTL.md',
  'docs/AI_PROMPT_WORKFLOW_N8N.md',
  'docs/bao-cao-he-sinh-thai/BAO_CAO_HE_SINH_THAI_KOCITY.md',
  'docs/bao-cao-he-sinh-thai/data/bi_he_sinh_thai_snapshot.csv',
  'docs/bao-cao-he-sinh-thai/data/ecosystem_kpis_summary.json',
];
for (const rel of requiredDocs) {
  const full = path.join(ROOT, rel);
  if (fs.existsSync(full) && fs.readFileSync(full, 'utf8').trim().length > 100) {
    pass(`Tài liệu / Dữ liệu hợp lệ: ${rel}`);
  } else {
    fail(`Thiếu hoặc rỗng tài liệu: ${rel}`);
  }
}

// Validate ecosystem JSON
try {
  const eco = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'docs/bao-cao-he-sinh-thai/data/ecosystem_kpis_summary.json'), 'utf8')
  );
  const requiredPlatforms = ['google_analytics_ga4', 'website', 'threads', 'facebook', 'tiktok', 'zalo'];
  for (const p of requiredPlatforms) {
    if (!eco.platforms?.[p]) fail(`Thiếu dữ liệu nền tảng "${p}" trong ecosystem_kpis_summary.json`);
  }
  pass(`Dữ liệu JSON hệ sinh thái đủ 6 nền tảng (GA4, Website, Threads, Facebook, TikTok, Zalo)`);
} catch (err) {
  fail(`Lỗi JSON trong ecosystem_kpis_summary.json: ${err.message}`);
}

// 2. Check all 10 AI Skills
const expectedSkills = [
  'kocity-form-conversion-cro',
  'kocity-free-tools-leadgen',
  'kocity-geo-agentic-seo',
  'kocity-koc-strategic-matching',
  'kocity-programmatic-seo',
  'kocity-safe-deploy',
  'kocity-seo-editorial',
  'kocity-tiktok-fulfillment-sla-auditor',
  'kocity-ui-ux-design',
  'kocity-wysiwyg-cms',
];
for (const skill of expectedSkills) {
  const skillPath = path.join(ROOT, '.agents', 'skills', skill, 'SKILL.md');
  if (!fs.existsSync(skillPath)) {
    fail(`Thiếu Skill: .agents/skills/${skill}/SKILL.md`);
    continue;
  }
  const content = fs.readFileSync(skillPath, 'utf8');
  if (/^---[\s\S]*?name:\s*\S+[\s\S]*?description:\s*\S+[\s\S]*?---/.test(content)) {
    pass(`AI Skill (10/10) chuẩn frontmatter: ${skill}`);
  } else {
    fail(`AI Skill thiếu YAML frontmatter name/description: ${skill}`);
  }
}

// 3. Validate all 11 KOCity n8n workflows inside n8n-workflows/
const n8nDir = path.join(ROOT, 'n8n-workflows');
const dirWorkflowFiles = fs.existsSync(n8nDir)
  ? fs.readdirSync(n8nDir).filter((f) => f.endsWith('.json')).sort((a, b) => parseInt(a, 10) - parseInt(b, 10))
  : [];

if (dirWorkflowFiles.length < 11) {
  fail(`Thư mục n8n-workflows/ cần đủ 11 workflows (hiện có ${dirWorkflowFiles.length})`);
}

for (const wfFile of dirWorkflowFiles) {
  try {
    const raw = fs.readFileSync(path.join(n8nDir, wfFile), 'utf8');
    if (/apify_api_|AIzaSy|bot\d{8,}:/i.test(raw)) {
      fail(`Phát hiện token bí mật trong n8n-workflows/${wfFile}`);
      continue;
    }
    const wf = JSON.parse(raw);
    if (!Array.isArray(wf.nodes) || wf.nodes.length === 0) {
      fail(`Workflow không có nodes: n8n-workflows/${wfFile}`);
      continue;
    }
    pass(`n8n Workflow hợp lệ (${wf.nodes.length} nodes): n8n-workflows/${wfFile}`);
  } catch (err) {
    fail(`Lỗi JSON trong n8n-workflows/${wfFile}: ${err.message}`);
  }
}

console.log('');
if (failures > 0) {
  console.error(`❌ [KOCity BTL Verifier] Thất bại với ${failures} lỗi.`);
  process.exit(1);
}
console.log('✨ [KOCity BTL Verifier] TẤT CẢ KIỂM TRA 4 PHẦN BTL & 10 AI SKILLS ĐẠT CHUẨN 100%!');
