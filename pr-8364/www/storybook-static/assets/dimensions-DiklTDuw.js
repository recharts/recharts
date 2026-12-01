import{u as n,j as e}from"./index-CZkKu_fa.js";import{M as o,C as h}from"./blocks-CS9OxYw4.js";import{C as d,W as s}from"./dimensions.stories-Ch13T1O5.js";import"./iframe-DuMxf9BY.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DzqZ1elj.js";import"./index-DywGz7TY.js";import"./index-B5Ovd9Ki.js";import"./ChartSizeDimensions-DGYcR4z-.js";import"./zIndexSlice-CtOIE1U8.js";import"./resolveDefaultProps-CK4iQddl.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BPxyyJTz.js";import"./ComposedChart-D0FfEGwb.js";import"./RechartsWrapper-C5vdSHEx.js";import"./axisSelectors-D5Ld9rmy.js";import"./polarAxisSelectors-DadAlXDW.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-_P-Pys1I.js";import"./index-BEl0MBt4.js";import"./renderedTicksSlice-7usQayk8.js";import"./index-B7kVI2xe.js";import"./fillDefinitions-WYlMe_e0.js";import"./CartesianChart-CSyqtLKV.js";import"./chartDataContext-CeM8A8ww.js";import"./CategoricalChart-1FYAWTXq.js";import"./Page-Cj8EiXz7.js";import"./Line-BJVvSo2y.js";import"./getRadiusAndStrokeWidthFromDot-Cm8UvGEP.js";import"./Layer-D6B-iLdp.js";import"./Curve-DalYyCuj.js";import"./types-DmtJJIng.js";import"./step-WbNxn5gT.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BNsRy4Lz.js";import"./dataEntryStyles-7WQm50HX.js";import"./Label-BugEkvzf.js";import"./Text-BVsc4lxU.js";import"./ZIndexLayer-vAyOg9EV.js";import"./ActivePoints-CRgsREGI.js";import"./Dot-DVBThuAR.js";import"./activeStyles-B2xcGa0r.js";import"./useAnimationId-BJ20lCOO.js";import"./Symbols-9jsnh-Qa.js";import"./symbol-C3zVZtv7.js";import"./ErrorBarContext-B49eFaYH.js";import"./SetGraphicalItem-CV0NODno.js";import"./ActiveShapeUtils-IhmV4lJT.js";import"./useEffectiveDataKey-CTrAJkQ-.js";import"./XAxis-BQEX7Eb-.js";import"./CartesianAxis-DybUcu3E.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-Btb3LKUr.js";import"./Legend-B3o1llpK.js";import"./getUniqPayload-CatmFEZM.js";import"./uniqBy-wDy1V_Vp.js";import"./iteratee-C5lS4Zpo.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function xe(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{xe as default};
