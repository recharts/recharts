import{R as e}from"./iframe-Up88LqYZ.js";import{R as i}from"./zIndexSlice-Bqzv1Vrs.js";import{C as n}from"./ComposedChart-BRIIlsgF.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BPpSoIBh.js";import{X as s}from"./XAxis-v0ZrILeK.js";import{Y as c}from"./YAxis-hiVOYM70.js";import{L as d}from"./Line-C94Ho38l.js";import{R as g}from"./ReferenceLine-DE1wEj0B.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4Yil-QUk.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DEhFLHS4.js";import"./index-BGe_RtLx.js";import"./index-DjfPzfVK.js";import"./RechartsWrapper-YZWAHoL3.js";import"./axisSelectors-CZobvgA8.js";import"./polarAxisSelectors-DrqEztzP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Cq1Dx5il.js";import"./index-BxPzB5G4.js";import"./index-Dx-DA6zb.js";import"./renderedTicksSlice-DFC_ZSD_.js";import"./index-BPFhjkAq.js";import"./fillDefinitions-8TQ_7ohY.js";import"./CartesianChart-DeouivKB.js";import"./chartDataContext-0Fyhbx96.js";import"./CategoricalChart-BWtUqWMw.js";import"./CartesianAxis-C7RKxyTT.js";import"./Layer-BM2PQyEP.js";import"./Text-DvWsY1wO.js";import"./ZIndexLayer-BAhFtwe0.js";import"./Label-DXSXJGA_.js";import"./types-DmRbSPeI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-Dvd9y3u-.js";import"./Curve-CY7Id-qZ.js";import"./step-pJ2KIKCV.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BmUh89J2.js";import"./dataEntryStyles-BJbRcmSj.js";import"./ActivePoints-DeqYAhxC.js";import"./Dot-B1U2ql5z.js";import"./activeStyles-BELCiaeB.js";import"./useAnimationId-CfdE7oEX.js";import"./Symbols-tGXfs6Y4.js";import"./symbol-WWZTB1LB.js";import"./ErrorBarContext-B6QbeAXx.js";import"./SetGraphicalItem-BpjMToiT.js";import"./ActiveShapeUtils-CCxWQbVQ.js";import"./useEffectiveDataKey-ffA8vEmV.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,fe as __namedExportsOrder,ge as default};
