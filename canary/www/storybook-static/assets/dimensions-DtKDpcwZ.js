import{u as n,j as e}from"./index-BtujZaJR.js";import{M as o,C as h}from"./blocks-BhAjvB1c.js";import{C as d,W as s}from"./dimensions.stories-Co0SPxsf.js";import"./iframe-DfbO148v.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Di8UUcoH.js";import"./index-CWji_-e3.js";import"./index-CbxK10Jv.js";import"./ChartSizeDimensions-COSi88hJ.js";import"./zIndexSlice-Be8bztv6.js";import"./resolveDefaultProps-xrRSvNv1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CsQ8XBsT.js";import"./ComposedChart-qKcpe_nX.js";import"./RechartsWrapper-Dms_V5xQ.js";import"./axisSelectors-5-MbwJRB.js";import"./polarAxisSelectors-sjsRmpZN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DnK9eoTi.js";import"./renderedTicksSlice-De6RELiH.js";import"./index-C0FYOYbw.js";import"./fillDefinitions-DobFKkX8.js";import"./CartesianChart-CObfmCtS.js";import"./chartDataContext-DUOx4IXX.js";import"./CategoricalChart-PLgljICc.js";import"./Page-Cj8EiXz7.js";import"./Line--tjzUAEq.js";import"./getRadiusAndStrokeWidthFromDot-EQsxKKW-.js";import"./Layer-BgBWu4R5.js";import"./Curve-BA3dSXfO.js";import"./types-CPgAojsE.js";import"./step-BMikMe-l.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DiylEWMe.js";import"./dataEntryStyles-BoorSRio.js";import"./Label-iwTK87Oa.js";import"./Text-Dv5xaDFT.js";import"./ZIndexLayer-hxKWzcw1.js";import"./ActivePoints-B0IGUsi4.js";import"./Dot-DcXloCNl.js";import"./activeStyles-jSuhu9Ax.js";import"./Symbols-BV_oYieA.js";import"./symbol-CH3sH93J.js";import"./ErrorBarContext-Bwj9cmHb.js";import"./SetGraphicalItem-BTSp1Y3M.js";import"./ActiveShapeUtils-DCiSqHHc.js";import"./useEffectiveDataKey-C_-xsegT.js";import"./XAxis-BGS0Ca2Y.js";import"./CartesianAxis-E0fusCD6.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-FnSKNyz2.js";import"./Legend-DO41PVJu.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
