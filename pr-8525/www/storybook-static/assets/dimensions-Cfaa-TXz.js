import{u as n,j as e}from"./index-7v3R7c2R.js";import{M as o,C as h}from"./blocks-CcN2UiSU.js";import{C as d,W as s}from"./dimensions.stories-C1nfvScv.js";import"./iframe-OnGNXNpF.js";import"./preload-helper-Dp1pzeXC.js";import"./index-anwWy69S.js";import"./index-BMkiwq5D.js";import"./index-C6_4ZuJ6.js";import"./ChartSizeDimensions-Bam_z-Rg.js";import"./zIndexSlice-upk2XjN2.js";import"./resolveDefaultProps-C6oxPH7I.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-CDKLcMHP.js";import"./ComposedChart-47NGDaT1.js";import"./RechartsWrapper-cLd8lRxO.js";import"./axisSelectors-kWmzHYbs.js";import"./polarAxisSelectors-ph5HESAC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DW2Q9qIV.js";import"./renderedTicksSlice-ge2BRVMi.js";import"./index-Fiqb7I2J.js";import"./fillDefinitions-BSxqa574.js";import"./CartesianChart-C_l9rPsS.js";import"./chartDataContext-BcUK3_6S.js";import"./CategoricalChart-Dz02l8m5.js";import"./Page-Cj8EiXz7.js";import"./Line-BkcXdsKF.js";import"./getRadiusAndStrokeWidthFromDot-CPSeyolq.js";import"./Layer-DvPOx4bo.js";import"./Curve-DANsOCH3.js";import"./types-C11mSzgp.js";import"./step-DlOFspkC.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DyVGMYGA.js";import"./dataEntryStyles-Cb4Vch6c.js";import"./Label-CSU88JvP.js";import"./Text-CewVZyi-.js";import"./ZIndexLayer-D6pSLaUT.js";import"./ActivePoints-Cwkr6pD6.js";import"./Dot-DbpkupcO.js";import"./activeStyles-CvUjdjx4.js";import"./Symbols-Bzuwa3nx.js";import"./symbol-CKJBqgZX.js";import"./ErrorBarContext-D1Cyx5De.js";import"./SetGraphicalItem-DklTBJsI.js";import"./ActiveShapeUtils-bnqNfNJQ.js";import"./useEffectiveDataKey-CBAo8wpW.js";import"./XAxis-D0cP5PBB.js";import"./CartesianAxis-BKYWkhUB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./YAxis-nEAsQ4J5.js";import"./Legend-BaT3dS5U.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
