// 反向构造答案：给定花境与花签，找到一组能测出该结果的选项
function solveAnswers(d, engine, fi, combo) {
  const Q = d.QUESTIONS;
  const tQs = [];
  for (let i = 0; i < 10; i++) {
    if (Q[i].opts.some(o => o.f === fi)) tQs.push(i);
  }
  const otherQs = [];
  for (let i = 0; i < 10; i++) if (tQs.indexOf(i) < 0) otherQs.push(i);

  for (let mask = 0; mask < 1024; mask++) {
    let m = mask;
    const choices = otherQs.map(() => {
      const v = m % 4;
      m = Math.floor(m / 4);
      return v;
    });
    const ans = [];
    for (let i = 0; i < 10; i++) {
      const q = Q[i];
      if (tQs.indexOf(i) >= 0) ans.push(q.opts.filter(o => o.f === fi)[0]);
      else ans.push(q.opts[choices[otherQs.indexOf(i)]]);
    }
    ans.push(Q[10].opts.filter(o => o.sex === combo[0])[0]);
    ans.push(Q[11].opts.filter(o => o.sex === combo[0])[0]);
    ans.push(Q[12].opts.filter(o => o.pos === combo[1])[0]);
    ans.push(Q[13].opts.filter(o => o.pos === combo[1])[0]);
    ans.push(Q[14].opts.filter(o => o.period === combo[2])[0]);

    const r = engine.compute(ans);
    if (!r.legend && r.familyIndex === fi && r.combo === combo) return ans;
  }
  throw new Error('无法构造答案：' + fi + ' / ' + combo);
}

module.exports = { solveAnswers };
