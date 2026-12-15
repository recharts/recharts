import{u as n,j as e}from"./index-BwS_Usn7.js";import{M as o,C as h}from"./blocks-GCB8YUG3.js";import{C as d,W as s}from"./dimensions.stories-6HUMrwpY.js";import"./iframe-C6rtdvrr.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C-3Q-qhz.js";import"./index-DRIVojrj.js";import"./index-BpDtn1Ab.js";import"./ChartSizeDimensions-qo7Ymgqk.js";import"./zIndexSlice-CAtbq6kZ.js";import"./resolveDefaultProps-D_TYd-U8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BJJWI0fs.js";import"./ComposedChart-BOAKUJpE.js";import"./RechartsWrapper-C6iFmszv.js";import"./axisSelectors-C__LBaES.js";import"./polarAxisSelectors-_YbKHbOK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-MNt2Kaw9.js";import"./renderedTicksSlice-C4i5u1o2.js";import"./index-DX7c2QvY.js";import"./fillDefinitions-D9Y3d7U0.js";import"./CartesianChart-BGXm9iJ5.js";import"./chartDataContext-Cy2bhdzf.js";import"./CategoricalChart-Dq6d53PN.js";import"./Page-Cj8EiXz7.js";import"./Line-BmHAJDFs.js";import"./getRadiusAndStrokeWidthFromDot-DcZvGdzc.js";import"./Layer-Difq_HEb.js";import"./Curve-DScvHuZL.js";import"./types-BYFbzAZG.js";import"./step-B1vmTUNL.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Cq4k_kMn.js";import"./dataEntryStyles-C8QHsINv.js";import"./Label-D8OibOcd.js";import"./Text-D-G6hgQz.js";import"./ZIndexLayer-Cwjfm-Td.js";import"./ActivePoints-CvMZP7yA.js";import"./Dot-C1VocsLl.js";import"./activeStyles-8d7Ue8H5.js";import"./Symbols-BS9bzdh4.js";import"./symbol-EfeLkonW.js";import"./ErrorBarContext-T0cux4L6.js";import"./SetGraphicalItem-C7p1M_XZ.js";import"./ActiveShapeUtils-DRO_6WAC.js";import"./useEffectiveDataKey-LFTnL6XV.js";import"./XAxis-DQIG-gZJ.js";import"./CartesianAxis-Bbz9fwX8.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-DuQ0HEAf.js";import"./Legend-Bf6Dzoac.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
