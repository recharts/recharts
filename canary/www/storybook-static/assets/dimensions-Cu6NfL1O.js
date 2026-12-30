import{u as n,j as e}from"./index-CMD_7GiV.js";import{M as o,C as h}from"./blocks-CIiPHYAs.js";import{C as d,W as s}from"./dimensions.stories-DoMk4r2N.js";import"./iframe-DZDrvK1Y.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DOAdxZIu.js";import"./index-CDhxNIcc.js";import"./index-BsVsIUvO.js";import"./ChartSizeDimensions-CG5s8H_h.js";import"./zIndexSlice-M9ttmtYv.js";import"./resolveDefaultProps-gZDdDty1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DbR9P35n.js";import"./ComposedChart-DFT77fG0.js";import"./RechartsWrapper-sJd4hLh1.js";import"./axisSelectors-DSyEGM1L.js";import"./viewport-B_ptTlOF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BzggtNDS.js";import"./renderedTicksSlice-Ciee5RmD.js";import"./index-W3y_eYZb.js";import"./fillDefinitions-CMD7IYRc.js";import"./CartesianChart-O4Iez95R.js";import"./chartDataContext-Cca0MUUv.js";import"./CategoricalChart-CzmtS6_o.js";import"./Page-Cj8EiXz7.js";import"./Line-CGauddV-.js";import"./once-Cymp7K-m.js";import"./Layer-QzFbAs49.js";import"./Curve-3Fw4h0Gh.js";import"./types-OF_kbAfo.js";import"./step-87Npeaze.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Dg4yrkfi.js";import"./useAnimationId-DOo5RkaZ.js";import"./dataEntryStyles-D4dlx2Ib.js";import"./Label-DdB4EfG3.js";import"./Text-Atd89saA.js";import"./ZIndexLayer-CTA7nHod.js";import"./ActivePoints-BZlDUTis.js";import"./Dot-B781q8Oh.js";import"./Symbols-CgbP8c73.js";import"./symbol-hotfgpRx.js";import"./activeStyles-BPmpmTie.js";import"./ErrorBarContext-DbgmGpPB.js";import"./SetGraphicalItem-BE9nfXjJ.js";import"./useIsDotOffScreen-DcgD8lsS.js";import"./ActiveShapeUtils-DG7Y5s1H.js";import"./useEffectiveDataKey-BUxooJfo.js";import"./XAxis-D7lev62a.js";import"./CartesianAxis-BFhNJNHe.js";import"./tags-1ets24TJ.js";import"./getTicks-Cr_BNLmP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-JbW6nS5I.js";import"./Legend-CUXSln-H.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
