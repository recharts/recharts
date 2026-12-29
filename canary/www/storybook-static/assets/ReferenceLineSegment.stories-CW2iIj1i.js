import{R as e}from"./iframe-CocPDhRV.js";import{R as i}from"./zIndexSlice-CTWtPMrj.js";import{C as n}from"./ComposedChart-Bn5Y8CL_.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-Bg36JbB2.js";import{X as s}from"./XAxis-BxTLA6YZ.js";import{Y as c}from"./YAxis-D141JMDK.js";import{L as d}from"./Line-C51L9tqh.js";import{R as g}from"./ReferenceLine-C5mVhXr4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-1uXrS6-a.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-A9wJ7wKk.js";import"./index-CUPPTFrk.js";import"./index-_TuFAVUo.js";import"./RechartsWrapper-Dv1VfJqu.js";import"./axisSelectors-ukH921Af.js";import"./viewport-Ck7mhuvb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-L2x6_Pra.js";import"./index-CC313Eci.js";import"./renderedTicksSlice-BiLwU9cf.js";import"./index-BSJrL8lI.js";import"./fillDefinitions-dhgs_pBV.js";import"./CartesianChart-DdtEYs0f.js";import"./chartDataContext-CppsAYpw.js";import"./CategoricalChart-ebC7-OKb.js";import"./getTicks-CF59rqEw.js";import"./Text-DoaIf7vv.js";import"./ZIndexLayer-CeEGVNNl.js";import"./CartesianAxis-ChcaLfQk.js";import"./tags-1ets24TJ.js";import"./Layer-DidPKJ0b.js";import"./Label-CCE1kSlf.js";import"./types-CjZZ-sAz.js";import"./zoomAnimationRegistry-PyuO3N-a.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CQuoN38e.js";import"./step-BereEEdC.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BvzP2p5N.js";import"./dataEntryStyles-DqI9p5bV.js";import"./ActivePoints-BATfdKV7.js";import"./Dot-CziHc4Bt.js";import"./Symbols-DHU-BpkM.js";import"./symbol-Bk7BpuwY.js";import"./activeStyles-CnGjfdnZ.js";import"./ErrorBarContext-KpvStwZk.js";import"./SetGraphicalItem-Bb45b0k6.js";import"./useIsDotOffScreen-C9BBT2Kr.js";import"./ActiveShapeUtils-DyREu9gi.js";import"./useEffectiveDataKey-CMg-fH27.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,le as __namedExportsOrder,he as default};
