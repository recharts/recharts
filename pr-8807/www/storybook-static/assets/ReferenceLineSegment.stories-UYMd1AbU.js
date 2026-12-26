import{R as e}from"./iframe-W7Q1ZYjc.js";import{R as i}from"./zIndexSlice-BPKllCDM.js";import{C as n}from"./ComposedChart-Ddx4e6xj.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-tXAznTIX.js";import{X as s}from"./XAxis-BjNFCLW4.js";import{Y as c}from"./YAxis-DnXiRJwp.js";import{L as d}from"./Line-Chx_V6ZP.js";import{R as g}from"./ReferenceLine-DbA7myu_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DpD7DWIQ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CXC9j9cf.js";import"./index-DmcpjPkE.js";import"./index-BQ_1GRMT.js";import"./RechartsWrapper-BTffVlQR.js";import"./axisSelectors-C9ssCWuX.js";import"./polarAxisSelectors-_HKpLUVq.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B1N6fq36.js";import"./index-B_Mi1lMf.js";import"./renderedTicksSlice-D1PNXWtt.js";import"./index-TdOVFMM3.js";import"./fillDefinitions-CUtL_5tI.js";import"./CartesianChart-DHaVVeAF.js";import"./chartDataContext-D7TS-6sn.js";import"./CategoricalChart-SAZPNFzC.js";import"./CartesianAxis-CsHp1NDi.js";import"./tags-1ets24TJ.js";import"./Layer-B2133daG.js";import"./Text-CoZd8uzj.js";import"./ZIndexLayer-D-wCqNeV.js";import"./Label-BbUGnVZB.js";import"./types-Cs8LM5L_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-D57RRIEp.js";import"./step-DJUzpM-l.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CRMXcc0P.js";import"./useAnimationId-PRrp8teP.js";import"./dataEntryStyles-BDKk4g2j.js";import"./ActivePoints-ita5miH4.js";import"./Dot-DUIgJOjL.js";import"./Symbols-BMdDI-xO.js";import"./symbol-CxRQIs1a.js";import"./activeStyles-BK4Z36F5.js";import"./ErrorBarContext-COWfQXYh.js";import"./SetGraphicalItem-unPl77Y9.js";import"./useIsDotOffScreen-Dekx5Ray.js";import"./ActiveShapeUtils-B75YPzyE.js";import"./useEffectiveDataKey-2ya0bDQr.js";import"./CartesianScaleHelper-C9Oze4oB.js";const fe={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},he=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,he as __namedExportsOrder,fe as default};
