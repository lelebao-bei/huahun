// 结果计算引擎：Node 构建与浏览器共用同一份逻辑
function createEngine(d) {
  const { FAMILIES, FLOWERS, COMBOS, COPY, LEGENDARY, PRIORITY } = d;
  const COMBO_MAP = new Map(COMBOS.map(c => [c.code, c]));

  function describe(familyIndex, combo) {
    const family = FAMILIES[familyIndex];
    const sex = combo[0];
    const posture = combo[1];
    const period = combo[2];
    const comboLabel = (COMBO_MAP.get(combo) || {}).label || combo;
    const baseFlower = FLOWERS.find(f => f.f === family.name && f.c === combo);
    if (!baseFlower) throw new Error('找不到花：' + family.name + ' / ' + combo);
    const similar = FLOWERS
      .filter(f => f.f === family.name)
      .map(f => ({ f, dist: [...f.c].filter((ch, i) => ch !== combo[i]).length }))
      .filter(x => x.dist === 2)
      .slice(0, 3)
      .map(x => x.f);
    return {
      family, familyIndex, sex, posture, period, combo, comboLabel, baseFlower, similar,
      sexLine: COPY.sex[sex],
      postureLine: COPY.posture[posture],
      periodLine: COPY.period[period]
    };
  }

  function compute(answers) {
    const fam = new Array(8).fill(0);
    const sub = new Array(8).fill(0);
    let so = 0, si = 0, ps = 0, pf = 0, period = 'M';
    answers.forEach((opt, i) => {
      if (i < 10) { fam[opt.f] += 2; fam[opt.s] += 1; sub[opt.s] += 1; }
      else if (i < 12) { if (opt.sex === 'O') so++; else si++; }
      else if (i < 14) { if (opt.pos === 'S') ps++; else pf++; }
      else period = opt.period;
    });
    const best = Math.max(...fam);
    const tops = fam.map((v, i) => [v, i]).filter(([v]) => v === best).map(([, i]) => i);
    const sorted = tops.slice().sort((a, b) => (sub[b] - sub[a]) || (PRIORITY.indexOf(a) - PRIORITY.indexOf(b)));

    let legend = null;
    if (best >= 13) legend = LEGENDARY[0];
    else if (tops.length >= 3 && best >= 6) legend = LEGENDARY[1];
    else if (tops.length === 2 && best >= 8 && sub[tops[0]] === sub[tops[1]]) legend = LEGENDARY[2];

    const familyIndex = sorted[0];
    const family = FAMILIES[familyIndex];
    const sex = so > si ? 'O' : si > so ? 'I' : family.defaultSex;
    const posture = pf > ps ? 'F' : ps > pf ? 'S' : family.defaultPosture;
    const combo = sex + posture + period;
    const result = describe(familyIndex, combo);

    result.scores = fam;
    result.subScores = sub;
    result.best = best;
    result.tops = tops;
    result.legend = legend;
    result.affinity = fam.map((v, i) => ({ name: FAMILIES[i].name, img: FAMILIES[i].img, score: v }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
    result.percentage = Math.round(best / 15 * 100);
    return result;
  }

  return { compute, describe };
}

module.exports = { createEngine };
