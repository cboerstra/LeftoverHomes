/* The tool artwork, paths and lighting come from the approved interactive study. */
export function createToolOrbit(canvas, image, extraImage) {
  const scene = canvas.getContext('2d', { alpha: false });
  if (!scene) return null;

  const referenceWidth = 1536;
  const referenceHeight = 1024;
  const lightPositions = [[-280, -250], [referenceWidth + 280, -250]];
  const directionSteps = 128;
  const directions = Array.from({ length: directionSteps }, (_, index) => {
    const angle = index * 2 * Math.PI / directionSteps;
    return [Math.cos(angle), Math.sin(angle)];
  });
  const surfaces = new Map();

  function tool(sourceCenter, pass, mask, source = image) {
    const path = new Path2D();
    path.moveTo(...mask[0]);
    for (const point of mask.slice(1)) path.lineTo(...point);
    path.closePath();
    return { sourceCenter, pass, path, mask, source };
  }

  const mainTools = [
    // Tape measure, high and shallow behind the drill.
    tool([119, 90], {
      window: [7, 40], curve: [[-155, 243], [590, -14], [1710, 128]],
      scale: 0.93, rotation: [-0.55, 1.7]
    },
      [[20,149],[20,62],[46,24],[95,21],[140,37],[158,62],[161,99],[225,96],[232,113],[222,129],[146,132],[135,144]]),
    // Caulking gun, a late and distant pass.
    tool([758, 452], {
      window: [80, 115], curve: [[1890, 650], [1110, 325], [-405, 430]],
      scale: 0.80, rotation: [1.05, -1.7]
    },
      [[498,437],[499,404],[524,385],[573,368],[586,395],[609,372],[719,332],[868,291],[900,306],[1018,298],[1020,321],[919,369],[914,402],[771,446],[733,461],[712,490],[747,574],[742,592],[724,608],[676,541],[646,501],[621,506],[582,609],[547,616],[548,586],[583,471],[569,451],[525,459]]),
    // Hammer, descending from high on the right.
    tool([1228, 259], {
      window: [48, 73], curve: [[1850, -460], [1090, 45], [-550, 780]],
      scale: 0.83, rotation: [1.35, -1.92], bank: [-1.05, 0.58, 0.9]
    },
      [[897,632],[896,599],[1037,376],[1209,127],[1186,110],[1154,128],[1104,123],[1090,85],[1138,40],[1212,24],[1298,30],[1359,62],[1378,99],[1450,143],[1446,181],[1408,233],[1364,239],[1320,204],[1286,190],[1257,212],[1180,360],[1097,495],[1014,645],[996,675],[962,674]]),
    // Roller, climbing from lower left.
    tool([1316, 605], {
      window: [24, 57], curve: [[-360, 1240], [530, 520], [1620, -340]],
      scale: 0.80, rotation: [1.2, -1.65]
    },
      [[1128,850],[1165,762],[1234,635],[1270,617],[1279,581],[1361,555],[1431,535],[1385,531],[1252,508],[1206,472],[1187,448],[1195,407],[1219,375],[1256,367],[1360,392],[1475,435],[1509,468],[1506,505],[1481,565],[1440,587],[1301,613],[1297,626],[1321,644],[1318,688],[1228,870],[1189,903],[1148,894],[1125,875]]),
    // Paintbrush, a low drift beneath the hammer.
    tool([780, 814], {
      window: [45, 78], curve: [[1880, 690], [1040, 910], [-375, 1115]],
      scale: 0.78, rotation: [-0.96, 1.77]
    },
      [[494,693],[515,665],[553,657],[631,669],[703,711],[778,724],[815,724],[889,748],[1033,785],[1062,809],[1056,833],[1000,933],[959,998],[922,987],[795,915],[722,894],[700,870],[703,836],[679,804],[602,769],[528,728]]),
    // Scraper, crossing down and right.
    tool([1407, 826], {
      window: [67, 91], curve: [[-315, -220], [285, 420], [1240, 1290]],
      scale: 0.76, rotation: [-0.98, 1.8], bank: [-0.85, 0.56, -0.7]
    },
      [[1268,918],[1366,816],[1402,780],[1449,740],[1476,671],[1495,653],[1536,649],[1536,736],[1501,769],[1491,805],[1490,857],[1474,995],[1422,981]]),
    // Drill, the closest pass at the beginning.
    tool([355, 500], {
      window: [-16, 31], curve: [[1940, 790], [900, 530], [-650, 455]],
      scale: 0.83, rotation: [1.45, -1.75]
    },
      [[8,981],[6,773],[37,729],[140,678],[161,638],[174,577],[193,497],[195,439],[184,410],[136,393],[94,362],[87,305],[90,255],[106,197],[143,164],[246,110],[364,79],[430,54],[492,64],[621,17],[699,20],[757,34],[790,79],[861,56],[895,67],[895,90],[786,134],[786,168],[759,193],[661,230],[629,255],[544,293],[503,307],[498,351],[477,375],[466,433],[428,470],[410,507],[382,556],[341,667],[352,694],[422,731],[442,763],[467,800],[504,823],[507,874],[490,997],[439,1019],[107,1024]])
  ];

  const driver = tool([250, 258], {
    window: [-8, 28], curve: [[-250, -45], [380, 40], [1790, 505]],
    scale: 0.52, rotation: [-0.95, 1.72], bank: [-0.79, 0.67, 0.65]
  }, [[44,391],[61,353],[104,304],[149,263],[199,235],[234,228],[246,193],[270,178],[304,181],[410,79],[455,37],[477,27],[490,38],[477,72],[429,112],[330,207],[334,234],[316,264],[282,280],[259,349],[212,403],[165,442],[113,468],[71,453],[50,424]], extraImage);

  const pryBar = tool([762, 258], {
    window: [19, 57], curve: [[-345, 790], [550, 440], [1810, 65]],
    scale: 0.78, rotation: [1.05, -1.87], bank: [-0.81, 0.82, 1.42]
  }, [[533,445],[582,401],[662,336],[805,199],[884,115],[901,88],[905,72],[886,72],[847,83],[832,77],[852,54],[880,29],[902,26],[937,37],[964,53],[978,87],[981,119],[971,159],[955,160],[949,135],[932,145],[823,255],[701,373],[650,438],[590,478],[566,478],[560,466],[573,449],[562,456]], extraImage);

  const cutter = tool([1282, 254], {
    window: [54, 95], curve: [[1800, 1170], [980, 740], [-310, 335]],
    scale: 0.67, rotation: [1.32, -1.35], bank: [-0.58, 0.72, -1.12]
  }, [[1064,444],[1077,369],[1088,343],[1115,320],[1125,291],[1240,204],[1370,119],[1410,90],[1446,85],[1473,89],[1495,104],[1508,132],[1507,158],[1489,190],[1466,209],[1400,223],[1338,268],[1265,311],[1222,366],[1189,387],[1146,397],[1090,429]], extraImage);

  const sawBlade = tool([252, 750], {
    window: [30, 73], curve: [[1840, -420], [1350, 820], [-420, 830]],
    scale: 0.90, rotation: [-0.8, 1.98], bank: [0.20, 0.92, 1.7]
  }, [[50,801],[60,727],[85,677],[111,639],[149,606],[183,573],[224,555],[265,536],[306,539],[352,552],[389,571],[422,603],[449,659],[459,711],[466,757],[453,799],[432,854],[406,894],[364,931],[306,958],[249,972],[205,967],[157,957],[119,929],[82,892],[63,857],[51,828]], extraImage);

  const screw = tool([765, 745], {
    window: [-13, 25], curve: [[-160, 1170], [375, 935], [1720, 710]],
    scale: 0.21, rotation: [0.8, -1.72], bank: [-0.84, 0.70, 0.28]
  }, [[568,961],[592,908],[620,872],[661,815],[698,766],[736,709],[777,665],[815,623],[828,599],[831,567],[846,546],[864,539],[894,546],[924,566],[948,591],[966,620],[971,642],[962,655],[942,667],[918,679],[886,706],[838,751],[776,807],[724,858],[676,890],[626,926],[602,952]], extraImage);

  const nail = tool([1285, 750], {
    window: [-5, 42], curve: [[1640, 330], [1020, 525], [-180, 125]],
    scale: 0.17, rotation: [-0.95, 1.65], bank: [-0.8, 0.57, -1.0]
  }, [[1078,959],[1103,909],[1220,780],[1374,614],[1392,600],[1388,576],[1395,558],[1413,551],[1437,560],[1464,582],[1483,607],[1484,627],[1471,643],[1448,644],[1427,635],[1418,651],[1260,810],[1126,942]], extraImage);

  // Repeated fasteners share their photographs and have independent, reversible passes.
  const tools = [
    screw, nail,
    { ...screw, pass: {
      window: [20, 58], curve: [[960, 1210], [1260, 540], [1460, -145]],
      scale: 0.16, rotation: [-0.3, 2.1], bank: [-0.85, 0.70, 0.32]
    } },
    { ...nail, pass: {
      window: [31, 77], curve: [[-165, 370], [660, 240], [1720, 470]],
      scale: 0.21, rotation: [1.16, -1.59]
    } },
    { ...screw, pass: {
      window: [53, 97], curve: [[-150, 1030], [480, 840], [1670, 620]],
      scale: 0.18, rotation: [1.21, -1.78], bank: [-0.81, 0.80, -0.83]
    } },
    { ...nail, pass: {
      window: [64, 112], curve: [[1690, 225], [1200, 180], [-150, 700]],
      scale: 0.14, rotation: [0.12, 2.16], bank: [-0.82, 0.66, 1.85]
    } },
    { ...screw, pass: {
      window: [77, 118], curve: [[-130, 165], [700, 130], [1640, 890]],
      scale: 0.15, rotation: [-1.08, 1.57], bank: [-0.77, 0.70, 1.22]
    } },
    driver, pryBar, cutter, sawBlade,
    { ...driver, pass: {
      window: [75, 114], curve: [[-280, 1260], [650, 1050], [1800, 95]],
      scale: 0.60, rotation: [0.94, -2.01], bank: [-0.77, 0.85, -0.36]
    } },
    ...mainTools
  ];

  function directionToLight([lightX, lightY], [x, y]) {
    const dx = lightX - x;
    const dy = lightY - y;
    const distance = Math.hypot(dx, dy);
    return [dx / distance, dy / distance];
  }

  function outlineDirection(x, y, edges) {
    let bestDistance = Infinity;
    let normalX = 0;
    let normalY = 0;
    for (const { startX, startY, dx, dy, lengthSquared } of edges) {
      const along = Math.max(0, Math.min(1, ((x - startX) * dx + (y - startY) * dy) / lengthSquared));
      const offsetX = startX + along * dx - x;
      const offsetY = startY + along * dy - y;
      const distance = offsetX * offsetX + offsetY * offsetY;
      if (distance < bestDistance) {
        bestDistance = distance;
        normalX = offsetX;
        normalY = offsetY;
      }
    }
    const length = Math.hypot(normalX, normalY) || 1;
    return [normalX / length, normalY / length];
  }

  function prepareSurface(item) {
    const left = Math.min(...item.mask.map(([x]) => x));
    const top = Math.min(...item.mask.map(([, y]) => y));
    const right = Math.max(...item.mask.map(([x]) => x));
    const bottom = Math.max(...item.mask.map(([, y]) => y));
    const layer = document.createElement('canvas');
    layer.width = right - left;
    layer.height = bottom - top;
    const context = layer.getContext('2d');
    context.translate(-left, -top);
    context.clip(item.path);
    context.drawImage(item.source, 0, 0, referenceWidth, referenceHeight);
    const pixels = context.getImageData(0, 0, layer.width, layer.height);
    const edges = item.mask.map(([startX, startY], i) => {
      const [endX, endY] = item.mask[(i + 1) % item.mask.length];
      const dx = endX - startX;
      const dy = endY - startY;
      return { startX, startY, dx, dy, lengthSquared: dx * dx + dy * dy };
    });
    const fromSheet = item.source === extraImage;
    const referenceCenter = fromSheet ? [referenceWidth / 2, referenceHeight / 2] : item.sourceCenter;
    const [cyanRay, pinkRay] = lightPositions.map(position => directionToLight(position, referenceCenter));
    const offsets = [];
    const normals = [];
    const reflectance = [];

    // Estimate rim directions from the contour and the two reflections in the reference.
    const data = pixels.data;
    for (let offset = 0; offset < data.length; offset += 4) {
      const red = data[offset];
      const green = data[offset + 1];
      const blue = data[offset + 2];
      const alpha = data[offset + 3];
      const detail = Math.max(red, green, blue);
      if (detail < 5 || !alpha) {
        data[offset] = data[offset + 1] = data[offset + 2] = 0;
        continue;
      }
      const index = offset / 4;
      const x = left + index % layer.width + 0.5;
      const y = top + Math.floor(index / layer.width) + 0.5;
      const [edgeX, edgeY] = outlineDirection(x, y, edges);
      const pinkWeight = (red + 1) / (red + green + 2);
      const cyanWeight = 1 - pinkWeight;
      const faceX = edgeX * 0.45 + cyanRay[0] * cyanWeight + pinkRay[0] * pinkWeight;
      const faceY = edgeY * 0.45 + cyanRay[1] * cyanWeight + pinkRay[1] * pinkWeight;
      const angle = Math.atan2(faceY, faceX);
      offsets.push(offset);
      normals.push((Math.round(angle * directionSteps / (2 * Math.PI)) + directionSteps) % directionSteps);
      const chroma = (detail - Math.min(red, green, blue)) / detail;
      reflectance.push(fromSheet ? detail * (0.22 + 0.78 * chroma) : detail);
    }

    return {
      layer, context, left, top, pixels,
      offsets: Uint32Array.from(offsets),
      normals: Uint8Array.from(normals),
      reflectance: Uint8Array.from(reflectance)
    };
  }

  function planeProjection(tumble, travel, foreshortening, bank = [0, 0, 0]) {
    const [axis, amount, phase] = bank;
    const tilt = amount * Math.sin(travel * 4.3 + phase);
    const width = Math.cos(tilt);
    const shear = 0.10 * Math.sin(tilt);
    const alongX = Math.cos(axis);
    const alongY = Math.sin(axis);
    // Compress the width across the bank axis while preserving the tool's length.
    const xx = alongX ** 2 + width * alongY ** 2 - shear * alongX * alongY;
    const xy = (1 - width) * alongX * alongY + shear * alongX ** 2;
    const yx = (1 - width) * alongX * alongY - shear * alongY ** 2;
    const yy = alongY ** 2 + width * alongX ** 2 + shear * alongX * alongY;
    const c = Math.cos(tumble);
    const s = Math.sin(tumble);
    return [
      c * foreshortening * xx - s * yx, s * foreshortening * xx + c * yx,
      c * foreshortening * xy - s * yy, s * foreshortening * xy + c * yy
    ];
  }

  function applyLighting(surface, center, [a, b, c, d]) {
    const rays = lightPositions.map(position => directionToLight(position, center));
    const response = directions.map(([x, y]) => {
      // The inverse transpose keeps the projected rim directions perpendicular.
      const worldX = d * x - b * y;
      const worldY = a * y - c * x;
      const length = Math.hypot(worldX, worldY);
      const [cyan, pink] = rays.map(([dx, dy]) => {
        const facing = (worldX * dx + worldY * dy) / length;
        return 1.22 * Math.max(0, (facing - 0.25) / 0.75) ** 2;
      });
      return [pink + cyan * 0.025, cyan * 0.76 + pink * 0.022, cyan + pink * 0.65];
    });
    const { pixels, context, offsets, normals, reflectance } = surface;
    for (let i = 0; i < offsets.length; i++) {
      const offset = offsets[i];
      const [r, g, b] = response[normals[i]];
      const detail = reflectance[i];
      pixels.data[offset] = r * detail;
      pixels.data[offset + 1] = g * detail;
      pixels.data[offset + 2] = b * detail;
    }
    context.putImageData(pixels, 0, 0);
  }

  return function draw(progress) {
    const unit = canvas.width / referenceWidth;
    const verticalSpace = canvas.height / unit / referenceHeight;
    const portraitBoost = Math.min(1, Math.max(0, (verticalSpace - 1) * 0.72));
    const fit = Math.min(1, verticalSpace) * (0.90 + 0.22 * portraitBoost);
    scene.fillStyle = '#000';
    scene.fillRect(0, 0, canvas.width, canvas.height);

    for (const item of tools) {
      const [entry, exit] = item.pass.window;
      const travel = (progress - entry) / (exit - entry);
      if (travel < 0 || travel > 1) continue;

      const [start, bend, finish] = item.pass.curve;
      const remaining = 1 - travel;
      const center = start.map((coordinate, axis) =>
        remaining ** 2 * coordinate +
        2 * remaining * travel * bend[axis] +
        travel ** 2 * finish[axis]
      );
      center[1] *= verticalSpace;

      const proximity = Math.sin(Math.PI * travel);
      const scale = item.pass.scale * (0.84 + 0.16 * proximity) * unit * fit;
      const foreshortening = 0.92 + 0.08 * proximity;
      const [firstAngle, lastAngle] = item.pass.rotation;
      const tumble = remaining * firstAngle + travel * lastAngle;
      const projection = planeProjection(tumble, travel, foreshortening, item.pass.bank);
      if (!surfaces.has(item.path)) surfaces.set(item.path, prepareSurface(item));
      const surface = surfaces.get(item.path);
      applyLighting(surface, center, projection);

      scene.save();
      scene.translate(center[0] * unit, center[1] * unit);
      scene.transform(...projection, 0, 0);
      scene.scale(scale, scale);
      scene.translate(-item.sourceCenter[0], -item.sourceCenter[1]);
      scene.drawImage(surface.layer, surface.left, surface.top);
      scene.restore();
    }
  };
}
