import{R as e}from"./iframe-CSijFwV3.js";import{R as i}from"./zIndexSlice-Dw-7aQJV.js";import{C as n}from"./ComposedChart-BZ0ASlf2.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-BxAsiWSD.js";import{X as s}from"./XAxis-CHM91RyJ.js";import{Y as c}from"./YAxis-7JbDs8sP.js";import{L as d}from"./Line-DPEvrBN9.js";import{R as g}from"./ReferenceLine-C_ffIVZn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-tis3psYp.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Du81hOmP.js";import"./index-BhyJh3s1.js";import"./index-Dbs69KU0.js";import"./RechartsWrapper-nejAiWbv.js";import"./axisSelectors-3wJu5_mf.js";import"./viewport-BDfKbzUs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-AkOdXOtE.js";import"./index-B-1k-TXL.js";import"./renderedTicksSlice-CIXDMRBi.js";import"./index-CBV8dz36.js";import"./fillDefinitions-C4k5lcg5.js";import"./CartesianChart-Cy8AIt4g.js";import"./chartDataContext-Bp2CTJcs.js";import"./CategoricalChart-nnDLH4mW.js";import"./getTicks-BD3evxjE.js";import"./Text-Aekqp0QS.js";import"./ZIndexLayer-BPGJn1pO.js";import"./CartesianAxis-Bh1sABIM.js";import"./tags-1ets24TJ.js";import"./Layer-CVCk8XjY.js";import"./Label-JYxfgNKl.js";import"./types-RsWW5nZc.js";import"./zoomAnimationRegistry-DPNbWwa9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-DMF_6zyx.js";import"./step-DVOc2YFW.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DpeMZ_G-.js";import"./dataEntryStyles-IuV3p9JX.js";import"./ActivePoints-Basf0CBe.js";import"./Dot-DxWPZ0Ck.js";import"./Symbols-mNbbYfQx.js";import"./symbol-D7FSjnae.js";import"./activeStyles-DQncVUeJ.js";import"./ErrorBarContext-DTzss2qQ.js";import"./SetGraphicalItem-DzEyt2KM.js";import"./useIsDotOffScreen-DlLs3s-j.js";import"./ActiveShapeUtils-Dqvagd2a.js";import"./useEffectiveDataKey-CX-CEsuD.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
