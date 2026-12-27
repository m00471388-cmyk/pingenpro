import React from "react";
import type { PinTemplateProps } from "./types";
import { PinTemplateShell } from "./PinTemplateShell";

import {
  Template7, Template8, Template9, Template10,
  Template21, Template22, Template23, Template24, Template25,
  Template26, Template27, Template28, Template29, Template30,
} from "./PinTemplates";

import {
  Template36, Template38, Template40, Template42,
  Template46, Template47, Template50, Template51, Template52,
  Template53, Template54, Template55, Template56, Template57,
  Template58, Template59, Template60, Template61, Template62,
  Template63, Template64, Template65, Template66, Template67,
  Template68, Template69, Template70,
} from "./PinTemplates36to70";

import {
  Template74, Template75,
  Template91, Template92, Template93, Template94, Template95,
  Template96, Template97, Template98, Template99, Template100,
} from "./PinTemplates71to100";

import {
  Template101, Template102, Template103, Template105,
  Template109, Template110, Template115, Template119,
  Template121, Template122, Template124, Template125, Template127,
  Template131, Template132, Template134, Template135, Template136,
  Template141, Template142, Template143, Template144, Template145,
  Template146, Template148, Template150,
} from "./PinTemplates101to150";

import {
  Template151, Template152, Template153, Template154, Template155,
  Template156, Template157, Template158, Template159, Template160,
  Template161, Template162, Template163, Template164, Template165,
  Template166, Template167, Template168, Template169, Template170,
  Template171, Template172, Template173, Template174, Template175,
  Template176, Template177, Template178, Template179, Template180,
} from "./PinTemplates151to180";

import {
  Template201, Template202, Template203, Template204, Template205,
  Template206, Template207, Template208, Template209, Template210,
  Template211, Template212, Template213, Template214, Template215,
  Template216, Template217, Template218, Template219, Template220,
} from "./PinTemplatesAffiliate";

import {
  Template221, Template222, Template223, Template224, Template225,
  Template226, Template227, Template228, Template229, Template230,
  Template231, Template232, Template233, Template234, Template235,
  Template236, Template237, Template238, Template239, Template240,
} from "./PinTemplatesProduct";

import {
  Template241, Template242, Template243, Template244, Template245,
  Template246, Template247, Template248, Template249, Template250,
  Template251, Template252, Template253, Template254, Template255,
  Template256, Template257, Template258, Template259, Template260,
} from "./PinTemplatesQuote";

import {
  Template261, Template262, Template263, Template264, Template265,
  Template266, Template267, Template268, Template269, Template270,
  Template271, Template272, Template273, Template274, Template275,
  Template276, Template277, Template278, Template279, Template280,
} from "./PinTemplatesTips";

import {
  Template281, Template282, Template283, Template284, Template285,
  Template286, Template287, Template288, Template289, Template290,
  Template291, Template292, Template293, Template294, Template295,
  Template296, Template297, Template298, Template299, Template300,
} from "./PinTemplatesInfographic";

import {
  Template301, Template302, Template303, Template304, Template305,
  Template306, Template307, Template308, Template309, Template310,
  Template311, Template312, Template313, Template314, Template315,
  Template316, Template317, Template318, Template319, Template320,
} from "./PinTemplatesChecklist";

import {
  Template321, Template322, Template323, Template324, Template325,
  Template326, Template327, Template328, Template329, Template330,
  Template331, Template332, Template333, Template334, Template335,
  Template336, Template337, Template338, Template339, Template340,
} from "./PinTemplatesComparison";

import {
  Template341, Template342, Template343, Template344, Template345,
  Template346, Template347, Template348, Template349, Template350,
  Template351, Template352, Template353, Template354, Template355,
  Template356, Template357, Template358, Template359, Template360,
} from "./PinTemplatesSeasonal";

export type { PinTemplateProps };

const wrap = (Comp: React.FC<PinTemplateProps>, templateNum: number): React.FC<PinTemplateProps> => {
  const Wrapped: React.FC<PinTemplateProps> = (props) =>
    React.createElement(
      PinTemplateShell,
      { templateNum, ...props },
      React.createElement(Comp, props)
    );
  Wrapped.displayName = `PinTemplate${templateNum}`;
  return Wrapped;
};

const ENTRIES: Array<[number, React.FC<PinTemplateProps>]> = [
  // Blog (existing 7-180)
  [7, Template7], [8, Template8], [9, Template9], [10, Template10],
  [21, Template21], [22, Template22], [23, Template23], [24, Template24],
  [25, Template25], [26, Template26], [27, Template27], [28, Template28],
  [29, Template29], [30, Template30],
  [36, Template36], [38, Template38], [40, Template40], [42, Template42],
  [46, Template46], [47, Template47], [50, Template50], [51, Template51],
  [52, Template52], [53, Template53], [54, Template54], [55, Template55],
  [56, Template56], [57, Template57], [58, Template58], [59, Template59],
  [60, Template60], [61, Template61], [62, Template62], [63, Template63],
  [64, Template64], [65, Template65], [66, Template66], [67, Template67],
  [68, Template68], [69, Template69], [70, Template70],
  [74, Template74], [75, Template75],
  [91, Template91], [92, Template92], [93, Template93], [94, Template94],
  [95, Template95], [96, Template96], [97, Template97], [98, Template98],
  [99, Template99], [100, Template100],
  [101, Template101], [102, Template102], [103, Template103], [105, Template105],
  [109, Template109], [110, Template110], [115, Template115], [119, Template119],
  [121, Template121], [122, Template122], [124, Template124], [125, Template125],
  [127, Template127], [131, Template131], [132, Template132], [134, Template134],
  [135, Template135], [136, Template136], [141, Template141], [142, Template142],
  [143, Template143], [144, Template144], [145, Template145], [146, Template146],
  [148, Template148], [150, Template150],
  [151, Template151], [152, Template152], [153, Template153], [154, Template154],
  [155, Template155], [156, Template156], [157, Template157], [158, Template158],
  [159, Template159], [160, Template160], [161, Template161], [162, Template162],
  [163, Template163], [164, Template164], [165, Template165], [166, Template166],
  [167, Template167], [168, Template168], [169, Template169], [170, Template170],
  [171, Template171], [172, Template172], [173, Template173], [174, Template174],
  [175, Template175], [176, Template176], [177, Template177], [178, Template178],
  [179, Template179], [180, Template180],

  // Affiliate (201-220)
  [201, Template201], [202, Template202], [203, Template203], [204, Template204],
  [205, Template205], [206, Template206], [207, Template207], [208, Template208],
  [209, Template209], [210, Template210], [211, Template211], [212, Template212],
  [213, Template213], [214, Template214], [215, Template215], [216, Template216],
  [217, Template217], [218, Template218], [219, Template219], [220, Template220],

  // Product (221-240)
  [221, Template221], [222, Template222], [223, Template223], [224, Template224],
  [225, Template225], [226, Template226], [227, Template227], [228, Template228],
  [229, Template229], [230, Template230], [231, Template231], [232, Template232],
  [233, Template233], [234, Template234], [235, Template235], [236, Template236],
  [237, Template237], [238, Template238], [239, Template239], [240, Template240],

  // Quote (241-260)
  [241, Template241], [242, Template242], [243, Template243], [244, Template244],
  [245, Template245], [246, Template246], [247, Template247], [248, Template248],
  [249, Template249], [250, Template250], [251, Template251], [252, Template252],
  [253, Template253], [254, Template254], [255, Template255], [256, Template256],
  [257, Template257], [258, Template258], [259, Template259], [260, Template260],

  // Tips (261-280)
  [261, Template261], [262, Template262], [263, Template263], [264, Template264],
  [265, Template265], [266, Template266], [267, Template267], [268, Template268],
  [269, Template269], [270, Template270], [271, Template271], [272, Template272],
  [273, Template273], [274, Template274], [275, Template275], [276, Template276],
  [277, Template277], [278, Template278], [279, Template279], [280, Template280],

  // Infographic (281-300)
  [281, Template281], [282, Template282], [283, Template283], [284, Template284],
  [285, Template285], [286, Template286], [287, Template287], [288, Template288],
  [289, Template289], [290, Template290], [291, Template291], [292, Template292],
  [293, Template293], [294, Template294], [295, Template295], [296, Template296],
  [297, Template297], [298, Template298], [299, Template299], [300, Template300],

  // Checklist (301-320)
  [301, Template301], [302, Template302], [303, Template303], [304, Template304],
  [305, Template305], [306, Template306], [307, Template307], [308, Template308],
  [309, Template309], [310, Template310], [311, Template311], [312, Template312],
  [313, Template313], [314, Template314], [315, Template315], [316, Template316],
  [317, Template317], [318, Template318], [319, Template319], [320, Template320],

  // Comparison (321-340)
  [321, Template321], [322, Template322], [323, Template323], [324, Template324],
  [325, Template325], [326, Template326], [327, Template327], [328, Template328],
  [329, Template329], [330, Template330], [331, Template331], [332, Template332],
  [333, Template333], [334, Template334], [335, Template335], [336, Template336],
  [337, Template337], [338, Template338], [339, Template339], [340, Template340],

  // Seasonal/Story (341-360)
  [341, Template341], [342, Template342], [343, Template343], [344, Template344],
  [345, Template345], [346, Template346], [347, Template347], [348, Template348],
  [349, Template349], [350, Template350], [351, Template351], [352, Template352],
  [353, Template353], [354, Template354], [355, Template355], [356, Template356],
  [357, Template357], [358, Template358], [359, Template359], [360, Template360],
];

export const PIN_TEMPLATE_IDS = ENTRIES.map(([id]) => id);
export const PIN_TEMPLATE_COUNT = PIN_TEMPLATE_IDS.length;

// Template type categories for gallery filtering
export const BLOG_TEMPLATE_IDS = PIN_TEMPLATE_IDS.filter(id => id <= 180);
export const AFFILIATE_TEMPLATE_IDS = PIN_TEMPLATE_IDS.filter(id => id >= 201 && id <= 220);
export const PRODUCT_TEMPLATE_IDS = PIN_TEMPLATE_IDS.filter(id => id >= 221 && id <= 240);
export const QUOTE_TEMPLATE_IDS = PIN_TEMPLATE_IDS.filter(id => id >= 241 && id <= 260);
export const TIPS_TEMPLATE_IDS = PIN_TEMPLATE_IDS.filter(id => id >= 261 && id <= 280);
export const INFOGRAPHIC_TEMPLATE_IDS = PIN_TEMPLATE_IDS.filter(id => id >= 281 && id <= 300);
export const CHECKLIST_TEMPLATE_IDS = PIN_TEMPLATE_IDS.filter(id => id >= 301 && id <= 320);
export const COMPARISON_TEMPLATE_IDS = PIN_TEMPLATE_IDS.filter(id => id >= 321 && id <= 340);
export const SEASONAL_TEMPLATE_IDS = PIN_TEMPLATE_IDS.filter(id => id >= 341 && id <= 360);

export const pinTemplateRegistry: Record<number, React.FC<PinTemplateProps>> = Object.fromEntries(
  ENTRIES.map(([id, Comp]) => [id, wrap(Comp, id)])
) as Record<number, React.FC<PinTemplateProps>>;
