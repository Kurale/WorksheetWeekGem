    // Генератор E: фигуры из клеток + задачи на периметр/площадь
function generateGeometry(settings) {
  return buildMultiExampleTask("E", examplesCountForType("E", settings), () => {
    const shapes = [
      // Исходные фигуры
      [[0,0],[1,0],[0,1],[1,1],[2,1],[2,2]],
      [[0,0],[1,0],[2,0],[1,1],[1,2]],
      [[0,0],[0,1],[1,1],[2,1],[2,2],[3,2]],
      [[0,0],[1,0],[0,1],[1,1]],                         // квадрат 2×2 (4 клетки)
      [[0,0],[1,0],[2,0],[0,1],[2,1]],                   // П‑образная (5 клеток)
      [[0,0],[1,0],[2,0],[2,1],[3,1],[4,1],[4,2]],       // змейка (7 клеток)
      [[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1]]  // прямоугольник 4×2 (8 клеток)
    ];
    const cells = pick(shapes);
    const area = cells.length;
    const set = new Set(cells.map(([x,y])=>`${x},${y}`));
    let perimeter = 0;
    for (const [x,y] of cells) {
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy]) => {
        if (!set.has(`${x+dx},${y+dy}`)) perimeter++;
      });
    }
    const askPerimeter = state.rng() > 0.5;
    return {
      questionHTML: `<div class="geometry-wrap">${geometrySvg(cells)}<div style="font-size:16px">${askPerimeter ? "Периметр" : "Площадь"} = ___</div></div>`,
      answer: askPerimeter ? `${perimeter} см` : `${area} см²`
    };
  }, { horizontal: true, twoPerRow: true });
}

// Генератор H: текстовые задачи по шаблонам
    function generateWordProblem(settings) {
      return buildMultiExampleTask("H", examplesCountForType("H", settings), () => {
        if (state.rng() > 0.5) {
          const k = pick([2, 3, 4, 5]);
          const maxBase = settings.difficulty === 1 ? 20 : 50;
          const base = randInt(5, maxBase);
          const sum = base * k;
          const minA = settings.difficulty === 1 ? 5 : 10;
          const A = randInt(minA, sum - minA);
          const B = sum - A;
          return {
            questionHTML: `Сумму ${A} и ${B} уменьшить в ${k} раз.`,
            answer: sum / k
          };
        }
        const max = settings.difficulty === 1 ? 12 : 20;
        const A = randInt(4, max), B = randInt(4, max), D = pick([2, 3, 4, 5]), q = randInt(2, 6);
        const C = D * q;
        return {
          questionHTML: `Из произведения ${A} и ${B} вычесть частное ${C} и ${D}.`,
          answer: A * B - C / D
        };
      }, { wrap: true });
    }

        function clockSvg(hour, minute, showHands) {
      const cx = 50, cy = 50, r = 40;
      let marks = "";
      for (let i = 1; i <= 12; i++) {
        const ang = (Math.PI * 2 * i) / 12 - Math.PI / 2;
        const x = cx + (r - 8) * Math.cos(ang), y = cy + (r - 8) * Math.sin(ang);
        marks += `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="12">${i}</text>`;
      }
      let hands = "";
      if (showHands) {
        const minAng = (Math.PI * 2 * minute) / 60 - Math.PI / 2;
        const hrAng = (Math.PI * 2 * ((hour % 12) + minute / 60)) / 12 - Math.PI / 2;
        hands = `<line x1="${cx}" y1="${cy}" x2="${cx + 28 * Math.cos(hrAng)}" y2="${cy + 28 * Math.sin(hrAng)}" stroke="#111" stroke-width="4"/>` +
                `<line x1="${cx}" y1="${cy}" x2="${cx + 34 * Math.cos(minAng)}" y2="${cy + 34 * Math.sin(minAng)}" stroke="#111" stroke-width="2"/>`;
      }
      return `<svg width="100" height="100" viewBox="0 0 100 100"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#111" stroke-width="1.5"/>${marks}${hands}<circle cx="${cx}" cy="${cy}" r="3" fill="#111"/></svg>`;
    }

    function generateTime(settings) {
      return buildMultiExampleTask("I", examplesCountForType("I", settings), () => {
        const hour = randInt(1, 12);
        const minute = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
        const askRead = state.rng() > 0.45;
        if (askRead) {
          return {
            questionHTML: `<div class="clock-wrap">${clockSvg(hour, minute, true)}<div style="font-size:16px">__ : __</div></div>`,
            answer: `${pad2(hour)}:${pad2(minute)}`
          };
        }
        return {
          questionHTML: `<div class="clock-wrap">${clockSvg(hour, minute, false)}<div style="font-size:16px">${pad2(hour)}:${pad2(minute)}</div></div>`,
          answer: `${pad2(hour)}:${pad2(minute)}`
        };
      }, { horizontal: true, twoPerRow: true });
    }