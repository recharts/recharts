import{u as n,j as e}from"./index-D7Lukqlk.js";import{M as o,C as h}from"./blocks-BtIpsleR.js";import{C as d,W as s}from"./dimensions.stories-CtG-MrZ2.js";import"./iframe-C8WzLcL-.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C1GVWbHL.js";import"./index-C44M9mNB.js";import"./index-Bse_8bc5.js";import"./ChartSizeDimensions-D8N90RsJ.js";import"./zIndexSlice-Bi3YIPUw.js";import"./resolveDefaultProps-OfTJDugL.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-h9QZuGwu.js";import"./ComposedChart-D8jSx7oK.js";import"./RechartsWrapper-CyWDYFc3.js";import"./axisSelectors-CYGUEtF-.js";import"./polarAxisSelectors-DUzTCmfg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BOEw3_g-.js";import"./renderedTicksSlice-DnJAWOGi.js";import"./index-CV6zTzNI.js";import"./fillDefinitions-BOfLsW5H.js";import"./CartesianChart-BUZ4UiGb.js";import"./chartDataContext-B4KdTtal.js";import"./CategoricalChart-Bsbsh5q7.js";import"./Page-Cj8EiXz7.js";import"./Line-sOl4RooF.js";import"./getRadiusAndStrokeWidthFromDot-BOxSj4mj.js";import"./Layer-CWrj9N4-.js";import"./Curve-DLvDaZW2.js";import"./types-Dka_elXD.js";import"./step-CPJg15Rk.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BZT5DK83.js";import"./dataEntryStyles-CyDt4jHV.js";import"./Label-BW7OeOik.js";import"./Text-CcOKgK42.js";import"./ZIndexLayer-BtFBmlxY.js";import"./ActivePoints-Dw6pfexp.js";import"./Dot-CkTegHCm.js";import"./activeStyles-BV0d9NUc.js";import"./Symbols-CW_hReEf.js";import"./symbol-BHGaigaq.js";import"./ErrorBarContext-CIpcSVVB.js";import"./SetGraphicalItem-0IC_yqP0.js";import"./ActiveShapeUtils-Ta8sS03S.js";import"./useEffectiveDataKey-mjrY4sxR.js";import"./XAxis-BfPi4vDZ.js";import"./CartesianAxis-dwzG4X9-.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CsspcPYt.js";import"./Legend-DcHT9vRW.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
