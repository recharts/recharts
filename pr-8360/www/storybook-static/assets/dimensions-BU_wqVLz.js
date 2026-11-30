import{u as n,j as e}from"./index-CpimOxCd.js";import{M as o,C as h}from"./blocks-BLmW_Ojb.js";import{C as d,W as s}from"./dimensions.stories-BSryIy3i.js";import"./iframe-GYZAJCjy.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DcFHrK4-.js";import"./index-B5d7QCZw.js";import"./index-BaTDhg2E.js";import"./ChartSizeDimensions-Cva4xSc1.js";import"./zIndexSlice-DDeEH65x.js";import"./resolveDefaultProps-Da3htUaD.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CaqhMuK-.js";import"./ComposedChart-Dzgk0B42.js";import"./RechartsWrapper-D6F-pKT3.js";import"./axisSelectors-CjIMkMgf.js";import"./polarAxisSelectors-DCuEXnVn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DzZrch9d.js";import"./index-z_xvl1ou.js";import"./renderedTicksSlice-D2Ai9ffz.js";import"./index-DMqPkb5S.js";import"./fillDefinitions-DwyPz51y.js";import"./CartesianChart-DEqAeNQg.js";import"./chartDataContext-Do1ABkEB.js";import"./CategoricalChart-C-IKlHWP.js";import"./Page-Cj8EiXz7.js";import"./Line-DpMTyd3F.js";import"./getRadiusAndStrokeWidthFromDot-x4QCVNb9.js";import"./Layer-CsDDUWYp.js";import"./Curve-CF-e25er.js";import"./types-YCGbzonA.js";import"./step-BrY0Rjuk.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CsZidin6.js";import"./Label-BAOm-EDk.js";import"./Text-B2wC1jWO.js";import"./ZIndexLayer-wLN2oukr.js";import"./ActivePoints-CC8sfNG-.js";import"./Dot-BmlUX1Vw.js";import"./activeStyles-33gwe_Z5.js";import"./useAnimationId-qa-11czf.js";import"./Symbols-vDOtDcIa.js";import"./symbol-DvcWT2rS.js";import"./ErrorBarContext-xjGj-KaR.js";import"./SetGraphicalItem-BPI2-Sl3.js";import"./ActiveShapeUtils-fJ-BFUfC.js";import"./useEffectiveDataKey-C0aDgsIF.js";import"./XAxis-BOeaPG5t.js";import"./CartesianAxis-nKuXAsUs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-EuzV_tlu.js";import"./Legend-DXWGU_0e.js";import"./getUniqPayload-Bwax-elH.js";import"./uniqBy-8elFJYRH.js";import"./iteratee-BQa7-7xu.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function me(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{me as default};
