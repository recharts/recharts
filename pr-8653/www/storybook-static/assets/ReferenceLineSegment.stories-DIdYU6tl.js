import{R as e}from"./iframe-Dny54qar.js";import{R as i}from"./zIndexSlice-CKwOp7a8.js";import{C as n}from"./ComposedChart-CgZAynu0.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-B5p7r82h.js";import{X as s}from"./XAxis-otBuYWEA.js";import{Y as c}from"./YAxis-DBbnAFfr.js";import{L as d}from"./Line-BtZhpGTp.js";import{R as g}from"./ReferenceLine-DbsKZYSW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CBIwPB2i.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DYYITQ74.js";import"./index-CQeBt0Qp.js";import"./index-BeudN6lf.js";import"./RechartsWrapper-C8nIHdEM.js";import"./axisSelectors-BEjWoCu7.js";import"./polarAxisSelectors-CZgRit3B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BAI5l1bp.js";import"./index-m4-HPrGi.js";import"./renderedTicksSlice-4TccMNMi.js";import"./index-B_FhtDwT.js";import"./fillDefinitions-DHVBlL3e.js";import"./CartesianChart-ByHwD3Yy.js";import"./chartDataContext-BKiowa_y.js";import"./CategoricalChart-DPejQ982.js";import"./CartesianAxis-DdLfRC_i.js";import"./tags-1ets24TJ.js";import"./Layer-D1PxC9tQ.js";import"./Text-C-prtLPF.js";import"./ZIndexLayer-DIj6FLvO.js";import"./Label-BT3IJ1HC.js";import"./types-DdLpoW3_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-D4diwwJi.js";import"./dataEntryStyles-CuqdZv5D.js";import"./Curve-C1viyaRE.js";import"./step-D8z678gm.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Dl_ucOQh.js";import"./ActivePoints-Cbsfe29X.js";import"./Dot-BGVuJxer.js";import"./Symbols-BZBXkgce.js";import"./symbol-Bec7sHhx.js";import"./activeStyles-A5B8H3Fj.js";import"./ErrorBarContext-Dgb4jvTl.js";import"./SetGraphicalItem-Dm5ey-2x.js";import"./ActiveShapeUtils-1ceXnKHR.js";import"./useEffectiveDataKey-B9ThkuSK.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,ge as __namedExportsOrder,de as default};
