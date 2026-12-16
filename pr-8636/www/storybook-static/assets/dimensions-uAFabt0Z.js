import{u as n,j as e}from"./index-DrNdegMW.js";import{M as o,C as h}from"./blocks-DcR0Qb8e.js";import{C as d,W as s}from"./dimensions.stories-efMposhC.js";import"./iframe-Dsf4R1hi.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CWOGwVQG.js";import"./index-BggrnqOE.js";import"./index-JMu7Zzfv.js";import"./ChartSizeDimensions-BatnupXG.js";import"./zIndexSlice-a35ZYKWU.js";import"./resolveDefaultProps-DKxul8E3.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bfwdv_rZ.js";import"./ComposedChart-CP-V0_Rj.js";import"./RechartsWrapper-BSmF3N5n.js";import"./axisSelectors-B4NF4FwL.js";import"./polarAxisSelectors-Cy2HG1QH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bn0oCcIa.js";import"./renderedTicksSlice-DsCXVOHZ.js";import"./index-DZg2zgug.js";import"./fillDefinitions-DxhV3RLp.js";import"./CartesianChart-DxAKwzeh.js";import"./chartDataContext-DS6bVlIy.js";import"./CategoricalChart-JhkThlb4.js";import"./Page-Cj8EiXz7.js";import"./Line-aLy8xqDJ.js";import"./getMaxDotSize-DDTu7hRd.js";import"./dataEntryStyles-5361uwQc.js";import"./Label-C__drpTz.js";import"./Text-svp2UwyZ.js";import"./ZIndexLayer-CWFzxXlQ.js";import"./Layer-Dn7bSIgO.js";import"./Curve-BLFEmlu-.js";import"./types-strryqAR.js";import"./step-mbvGwLwX.js";import"./path-BBMZd4YL.js";import"./useAnimationId-cXl8wPCF.js";import"./ActivePoints-Ce9oseyZ.js";import"./Dot-VAyyb7EV.js";import"./Symbols-9U-snZh5.js";import"./symbol-DVIr4Ff8.js";import"./activeStyles-CZGcldC2.js";import"./ErrorBarContext-DRldiGGC.js";import"./SetGraphicalItem-C32F-IcU.js";import"./ActiveShapeUtils-BliNFkgc.js";import"./useEffectiveDataKey-BUYvxRNY.js";import"./XAxis-GFcVOwYA.js";import"./CartesianAxis-WlR_Etmx.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-D8Vg1jik.js";import"./Legend-DQqc6bhm.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
`,e.jsxs(i.h1,{id:"usechartwidth-usechartheight",children:[e.jsx(i.code,{children:"useChartWidth"}),", ",e.jsx(i.code,{children:"useChartHeight"})]}),`
`,e.jsxs(i.p,{children:["The ",e.jsx(i.code,{children:"useChartWidth"})," hook returns the width of the chart in pixels. ",e.jsx(i.code,{children:"useChartHeight"})," returns the height of the chart in pixels."]}),`
`,e.jsxs(i.p,{children:["If you are using chart with hardcoded ",e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"}),` props, then the width returned will be the same
as the `,e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"})," prop on the main chart element."]}),`
`,e.jsxs(i.p,{children:["If you are using a chart with a ",e.jsx(i.code,{children:"ResponsiveContainer"}),`, the width and height will be the size of the chart
as the ResponsiveContainer has decided it would be.`]}),`
`,e.jsxs(i.p,{children:["If the chart has any axes or legend, the ",e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"}),` will be the size of the chart
including the axes and legend.`]}),`
`,e.jsx(i.p,{children:`The dimensions do not scale, meaning as user zoom in and out, the width/height number will not change
as the chart gets visually larger or smaller.`}),`
`,e.jsx(h,{of:s,layout:"padded"}),`
`,e.jsx(i.h2,{id:"parent-component",children:"Parent Component"}),`
`,e.jsx(i.p,{children:"The hooks can be used within any chart:"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<AreaChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<BarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<ComposedChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<FunnelChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<LineChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<PieChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<RadarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<RadialBarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<Sankey/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<ScatterChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<SunburstChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<Treemap/>"})}),`
`]})]})}function ae(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{ae as default};
