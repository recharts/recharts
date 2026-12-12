import{u as n,j as e}from"./index-DxeDx76x.js";import{M as o,C as h}from"./blocks-CK7fTWEw.js";import{C as d,W as s}from"./dimensions.stories-Cqb-mx7Q.js";import"./iframe-BXcSzLAx.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DtqvAoe0.js";import"./index-CFRSLR7B.js";import"./index-M4MO1_k2.js";import"./ChartSizeDimensions-7iG1HDtW.js";import"./zIndexSlice-KMNx82eO.js";import"./resolveDefaultProps-CIWc_sqg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-3FCYqWZV.js";import"./ComposedChart-iw1IMdZY.js";import"./RechartsWrapper-CMhpovKc.js";import"./axisSelectors-CxZrvSMu.js";import"./polarAxisSelectors-iIYYUGIV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D9_QSRIS.js";import"./renderedTicksSlice-CitusNkc.js";import"./index-CuvqjH0y.js";import"./fillDefinitions-u0M9in2P.js";import"./CartesianChart-CpTwbQXX.js";import"./chartDataContext-BgsfNlWQ.js";import"./CategoricalChart-BWjB8xj2.js";import"./Page-Cj8EiXz7.js";import"./Line-vN4nGT4x.js";import"./getRadiusAndStrokeWidthFromDot-KtMlclUp.js";import"./Layer-FnykxLRU.js";import"./Curve-CZ840USS.js";import"./types-vhLeJWxK.js";import"./step-CjClHh35.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DbBbv8xg.js";import"./dataEntryStyles-CwJNzHGc.js";import"./Label-47J30V5t.js";import"./Text-BnxBw_RV.js";import"./ZIndexLayer-DdFQjJNs.js";import"./ActivePoints-CS_Dj85s.js";import"./Dot-lrlteoaH.js";import"./activeStyles-DNpcMQ7V.js";import"./Symbols-mrTZezqZ.js";import"./symbol-BDAaJlsq.js";import"./ErrorBarContext-C-lk9DRY.js";import"./SetGraphicalItem-HrlZfT0o.js";import"./ActiveShapeUtils-DqR354C0.js";import"./useEffectiveDataKey-C8Z73Jpj.js";import"./XAxis-S9ghhAcd.js";import"./CartesianAxis-nW3g4Afv.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-XjYeifD0.js";import"./Legend-C6HTKEfZ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
