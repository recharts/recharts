import{R as e}from"./iframe-DOiK2aPI.js";import{R as i}from"./zIndexSlice-By14QTQN.js";import{C as n}from"./ComposedChart-FE1pEU3E.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-SKGTVnNM.js";import{X as s}from"./XAxis-__zCfcwC.js";import{Y as c}from"./YAxis-BWHAxRmf.js";import{L as d}from"./Line-CHk_D8F1.js";import{R as g}from"./ReferenceLine-W87vXref.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-puZZcn8z.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BkNLaEqt.js";import"./index-a6zC5OwM.js";import"./index-VwKEcnBk.js";import"./RechartsWrapper-CXmxJ01Y.js";import"./axisSelectors-VDqjMCQk.js";import"./polarAxisSelectors-BWCQx1Pb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-NPX7j2Zh.js";import"./index-qnKRFQGB.js";import"./index-CDBP0q5u.js";import"./renderedTicksSlice-Cy7BrhpN.js";import"./index-BkEDgzZL.js";import"./fillDefinitions-NOYTCYdM.js";import"./CartesianChart-CDA2w9kd.js";import"./chartDataContext-PiLdeGcB.js";import"./CategoricalChart-DV2liegb.js";import"./CartesianAxis-CPqN59iq.js";import"./Layer-D3q8lgri.js";import"./Text-DHER5hyi.js";import"./ZIndexLayer-DGfPxYSf.js";import"./Label-BkSLrTd_.js";import"./types-DOOZrly5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BwaRAqvL.js";import"./Curve-DE7tAGs_.js";import"./step-pgFilF3a.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D6Z0PDVN.js";import"./dataEntryStyles-VMmwkDtE.js";import"./ActivePoints-CnTxrG9E.js";import"./Dot-DBpwOLYv.js";import"./activeStyles-DC46qW-Y.js";import"./useAnimationId-CIshetnU.js";import"./Symbols-B4W48Arf.js";import"./symbol-CWfKnGqX.js";import"./ErrorBarContext-C4KTs_yR.js";import"./SetGraphicalItem-CCm3jmNd.js";import"./ActiveShapeUtils-DXoSsRld.js";import"./useEffectiveDataKey-CTi6BF4v.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
