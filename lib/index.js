import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "高反预防";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "altitude_sick",
    description: "高反预防：按参数返回徒步登山方案。",
    parameters: {"level":{"type":"string","description":"程度（轻度高反/中度高反/严重（肺水肿）/严重（脑水肿）/预防），默认轻度高反"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const level = a.level || "轻度";
  const rows = {
    "轻度高反": { symptom: "头痛/恶心/乏力/食欲差", act: "休息补水、缓慢行动、勿剧烈运动", tip: "多数1-2天适应" },
    "中度高反": { symptom: "持续头痛/呕吐/嗜睡", act: "停止上升、吸氧、考虑下撤", tip: "症状加重立即下撤" },
    "严重（肺水肿）": { symptom: "呼吸困难/咳粉红泡沫痰", act: "立即下撤+送医（救命）", tip: "肺水肿是生命危险，分秒必争" },
    "严重（脑水肿）": { symptom: "意识模糊/共济失调/剧烈头痛", act: "立即下撤+送医", tip: "脑水肿极危险，勿延误" },
    "预防": { symptom: "提前适应/缓慢爬升/多喝水", act: "阶梯适应（每天升500m）+药物（乙酰唑胺）", tip: "预防胜于治疗" },
  };
  const r = rows[level] || rows["轻度"];
  return { output: { level, symptom: r.symptom, act: r.act, tip: r.tip, note: "高反铁律：上升要缓（每天<500m）、症状加重就下撤、别硬扛（下撤是唯一可靠疗法）。" } };
})(args),
  }));
}

export { apply, inject, name };
