import{R as t}from"./iframe-J-4ClwUK.js";import{z as a}from"./RechartsWrapper-ClKPYD9d.js";import{R as p}from"./zIndexSlice-CwQiaR1h.js";import{C as n}from"./ComposedChart-C14mJkwv.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BCSoQPRR.js";import{X as l}from"./XAxis-B7bGP9Fi.js";import{Y as h}from"./YAxis-pz4IXaY3.js";import{L as c}from"./Legend-DmtuN4r9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BHoOmbHV.js";import"./get-CjriyByo.js";import"./axisSelectors-rqmL79Ja.js";import"./redux-toolkit.esm-CiCnDurc.js";import"./index-CbKDgKtz.js";import"./index-BFuodRwZ.js";import"./polarAxisSelectors-BRhxoweP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DnGYl3-d.js";import"./index-DMuN7CeT.js";import"./index-nZGcz6aJ.js";import"./renderedTicksSlice-DYsXI6TU.js";import"./index-Mp1ixcps.js";import"./fillDefinitions-DittcQS6.js";import"./CartesianChart-BNl7-oj0.js";import"./chartDataContext-4D53O55z.js";import"./CategoricalChart-Beg5OUx2.js";import"./getRadiusAndStrokeWidthFromDot-BDEV-IOS.js";import"./Layer-DF09xhci.js";import"./Curve-DkmJn-Z8.js";import"./types-BKREQDDY.js";import"./step-D7E9c9EN.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-COt1_hxB.js";import"./Label-CUC5p2EF.js";import"./Text-DFqO7OcH.js";import"./ZIndexLayer-BV1Nibj0.js";import"./ActivePoints-C2yR9GH0.js";import"./Dot-DV__w91_.js";import"./activeStyles-Blu-GUwl.js";import"./useAnimationId-tnbpkSUI.js";import"./Symbols-D-RXn51K.js";import"./symbol-DSD_Ky-L.js";import"./ErrorBarContext-DUdysckz.js";import"./SetGraphicalItem-BqTmdPxr.js";import"./ActiveShapeUtils-u4IpRhOO.js";import"./useEffectiveDataKey-4cKohzl0.js";import"./CartesianAxis-LS60JqxQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-DB9qf7jq.js";import"./uniqBy-BL73bwSZ.js";import"./iteratee-BMVN8-xH.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};
