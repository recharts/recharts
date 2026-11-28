import{R as t}from"./iframe-CEOcKmGw.js";import{z as a}from"./RechartsWrapper-BhJ1CvlL.js";import{R as p}from"./zIndexSlice-CiEef8XQ.js";import{C as n}from"./ComposedChart-J85IyTIf.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CoBlTWiJ.js";import{X as l}from"./XAxis-B26ovWKq.js";import{Y as h}from"./YAxis-CKsx6WO7.js";import{L as c}from"./Legend-C_fjZ0mZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DYr_xqfR.js";import"./get-CjriyByo.js";import"./axisSelectors-CJM_8ex7.js";import"./redux-toolkit.esm-DC-2ZmEE.js";import"./index-BhfBOJlX.js";import"./index-B4GxfADJ.js";import"./polarAxisSelectors-DzXEN5ID.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C6Ieh2d1.js";import"./index-hUnwMjRM.js";import"./index-B3ZQyVBm.js";import"./renderedTicksSlice-Cm6rCEUi.js";import"./index-BUv9-mmF.js";import"./fillDefinitions-Dv-gC2h3.js";import"./CartesianChart-Cviz3rby.js";import"./chartDataContext-s_ipfXiv.js";import"./CategoricalChart-B3nyurDN.js";import"./getRadiusAndStrokeWidthFromDot-vYQw6F4M.js";import"./Layer-CilNGxkP.js";import"./Curve-B0hLVS70.js";import"./types-zV1beHdF.js";import"./step-BYzj8C4b.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-ByiL-qaM.js";import"./Label-117eeUsO.js";import"./Text-DjdyS2vT.js";import"./ZIndexLayer-HS0bB4v1.js";import"./ActivePoints-bOiEw6ra.js";import"./Dot-DbijbEhZ.js";import"./activeStyles-B6KbGipm.js";import"./useAnimationId-CQ4Nd2U5.js";import"./Symbols-DY5sZ9R9.js";import"./symbol-DSNnbMmd.js";import"./ErrorBarContext-B1CZAmJd.js";import"./SetGraphicalItem-C7zOwGOP.js";import"./ActiveShapeUtils-DIYH2Axb.js";import"./useEffectiveDataKey-C51dosGN.js";import"./CartesianAxis-C2htIN8U.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-BEwHOinF.js";import"./uniqBy-vBZdTYNH.js";import"./iteratee-CEWZ8Fz3.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
