import{R as e}from"./iframe-BDaJQbzg.js";import{R as i}from"./zIndexSlice-BESaN0Wl.js";import{C as n}from"./ComposedChart-BUxr7Ttz.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DpRpEi-7.js";import{X as s}from"./XAxis-Vm4hOBPJ.js";import{Y as c}from"./YAxis-D0KkJFmB.js";import{L as d}from"./Line-DIAxnDra.js";import{R as g}from"./ReferenceLine-DoF_EWZH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DsMt8h5L.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-yj5FGjyZ.js";import"./index-C86PXW_2.js";import"./index-N6-2Qq3v.js";import"./RechartsWrapper-CM76ZKaP.js";import"./axisSelectors-CrwAckcy.js";import"./polarAxisSelectors-DOgS2uw_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-ChYsRLuH.js";import"./index-CIyZXlh-.js";import"./renderedTicksSlice-BAROkk03.js";import"./index-C-bj8sAu.js";import"./fillDefinitions-l4DqFYCz.js";import"./CartesianChart-D_scADem.js";import"./chartDataContext-uyUQ4toT.js";import"./CategoricalChart-DYrpxO3e.js";import"./CartesianAxis-CPjMqEC4.js";import"./tags-1ets24TJ.js";import"./Layer-oqrtvsn_.js";import"./Text-B4y-bwRz.js";import"./ZIndexLayer-DN7Sc_Pm.js";import"./Label-Dtc9rYB1.js";import"./types-BX7ln3AB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-Co6lnRez.js";import"./dataEntryStyles-CkaJlbHQ.js";import"./Curve-tz04dRlQ.js";import"./step-CO4fJMXH.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BeiQbVI8.js";import"./ActivePoints-CNUN-jab.js";import"./Dot-DLaIx6Yd.js";import"./Symbols-B-YSkEr8.js";import"./symbol-r5WrVDZr.js";import"./activeStyles-05vtQ2V_.js";import"./ErrorBarContext-C5Mfx0KN.js";import"./SetGraphicalItem-B1CdWaVo.js";import"./ActiveShapeUtils-CBP-piFr.js";import"./useEffectiveDataKey-EK6TGVgM.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
