import{u as n,j as e}from"./index-BGJvWwNE.js";import{M as o,C as h}from"./blocks-BTCuybix.js";import{C as d,W as s}from"./dimensions.stories-Dhok0Z2j.js";import"./iframe-Bow5URDp.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CBRkud_o.js";import"./index-BXc8X2xP.js";import"./index-DrTZG2Lp.js";import"./ChartSizeDimensions-De12rsxA.js";import"./zIndexSlice-4LtEBL3G.js";import"./resolveDefaultProps-Opb9jdW2.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-AYy3LSko.js";import"./ComposedChart-Bx_7FYy5.js";import"./RechartsWrapper-CxTpru01.js";import"./axisSelectors-GhFqvxCH.js";import"./viewport-G0s3x76o.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-xLH10JPE.js";import"./renderedTicksSlice-DxGJelBB.js";import"./index-BTD9yWSb.js";import"./fillDefinitions-aX1GEwqr.js";import"./CartesianChart-FdqIztZG.js";import"./chartDataContext-kdnKOsIq.js";import"./CategoricalChart-gsKXuRHX.js";import"./Page-Cj8EiXz7.js";import"./Line-Djsm_MnY.js";import"./once-Cymp7K-m.js";import"./Layer-b_A2lUDj.js";import"./Curve-DI8OE1dR.js";import"./types-B-zyuK0O.js";import"./step-D9p56-6E.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-DNVT_S_f.js";import"./useAnimationId-CiHz7TpG.js";import"./dataEntryStyles-DkRB6ob1.js";import"./Label-iWtLBzh8.js";import"./Text-CQXbbK7g.js";import"./ZIndexLayer-B__Yo06c.js";import"./ActivePoints-Bd906jlr.js";import"./Dot-CkCLzXFD.js";import"./Symbols-D5fAjuXq.js";import"./symbol-CVD5Na8X.js";import"./activeStyles-CL6yLh77.js";import"./ErrorBarContext-CTxNIblY.js";import"./SetGraphicalItem-Dko9zOoL.js";import"./useIsDotOffScreen-DJLqHkt5.js";import"./ActiveShapeUtils-C9DHHh8u.js";import"./useEffectiveDataKey-CMTcyPXo.js";import"./XAxis-p52gaetf.js";import"./CartesianAxis-COgq7PRg.js";import"./tags-1ets24TJ.js";import"./getTicks-BTRSiWZT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-Bg7UY89T.js";import"./Legend-COxxFSqO.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
