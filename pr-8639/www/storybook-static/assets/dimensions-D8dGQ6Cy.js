import{u as n,j as e}from"./index-CvFI_kc-.js";import{M as o,C as h}from"./blocks-CLUQgMoM.js";import{C as d,W as s}from"./dimensions.stories-Dani1n9F.js";import"./iframe-C0Dr-xeS.js";import"./preload-helper-Dp1pzeXC.js";import"./index-fc1604rH.js";import"./index-DmeYf8Vd.js";import"./index-ClTbbk4v.js";import"./ChartSizeDimensions-CD9FB7Z9.js";import"./zIndexSlice-DqNjtlfM.js";import"./resolveDefaultProps-DqIZ1f0u.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DFUwjESh.js";import"./ComposedChart-BvxfNSuL.js";import"./RechartsWrapper-DmjlGAzM.js";import"./axisSelectors-C9X2ruZL.js";import"./polarAxisSelectors-B2WgURzR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cdg9XRwq.js";import"./renderedTicksSlice-BxbyLhP9.js";import"./index-DcRNypYp.js";import"./fillDefinitions-BoKwb7nw.js";import"./CartesianChart-NOLWZRKn.js";import"./chartDataContext-BFhV8DRB.js";import"./CategoricalChart-D3UfhiRv.js";import"./Page-Cj8EiXz7.js";import"./Line-BVWVqmn0.js";import"./getRadiusAndStrokeWidthFromDot-CnEoGUdQ.js";import"./Layer-O9VdCETf.js";import"./Curve-DkZC32a2.js";import"./types-CTl1KLFE.js";import"./step-CtiMTeuA.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DLmGEsoY.js";import"./dataEntryStyles-qpseXkWd.js";import"./Label-hhWKUbC4.js";import"./Text-k9nZ9x4C.js";import"./ZIndexLayer-CMSpEAnv.js";import"./ActivePoints-Dgj4EZB3.js";import"./Dot-DhewMIuG.js";import"./activeStyles-CMqSMsBr.js";import"./Symbols-DFm6YPUU.js";import"./symbol-BJqMHcEm.js";import"./ErrorBarContext-FIweFnGH.js";import"./SetGraphicalItem--_gHuo-t.js";import"./ActiveShapeUtils-9uhqBnvM.js";import"./useEffectiveDataKey-KRLXfE67.js";import"./XAxis-BWFTQxv5.js";import"./CartesianAxis-BCScKCVS.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BEvAG5VJ.js";import"./Legend-BCmfMIBa.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
