import{R as e}from"./iframe-xSamMAt2.js";import{R as i}from"./zIndexSlice-B6D6nz-k.js";import{C as n}from"./ComposedChart-C7a_sLpP.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-B4aimlQm.js";import{X as s}from"./XAxis-BWXm8WcY.js";import{Y as c}from"./YAxis-5PmpudOZ.js";import{L as d}from"./Line-TMllpal6.js";import{R as g}from"./ReferenceLine-lU5DDT_I.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CtACSbDX.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CSe0YdrT.js";import"./index-BzYhw7Lt.js";import"./index-CWLdq_UW.js";import"./RechartsWrapper-D6nDSK0V.js";import"./axisSelectors-DpYndHRi.js";import"./polarAxisSelectors-YAUNslfK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DFzsg-L-.js";import"./index-CEUvqRlK.js";import"./index-COYBghZ-.js";import"./renderedTicksSlice-CDedQplA.js";import"./index-l1LLXQv5.js";import"./fillDefinitions-DCVd5027.js";import"./CartesianChart-DeImSvwo.js";import"./chartDataContext-Cw90ouW-.js";import"./CategoricalChart-hgi4u2Cj.js";import"./CartesianAxis-BmjIZ0ze.js";import"./Layer-CTGc-K0x.js";import"./Text-Bj5BgFXV.js";import"./ZIndexLayer-CcrcQCA5.js";import"./Label-BmcTDRwN.js";import"./types-Dtqsw26i.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-CJL8Ut-m.js";import"./Curve-DX4EHsBg.js";import"./step-CGNkKFow.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-C-5zgueW.js";import"./dataEntryStyles-7xRwLWjJ.js";import"./ActivePoints-o7DdhO5e.js";import"./Dot-ByAvfgcx.js";import"./activeStyles-DhY_mseZ.js";import"./useAnimationId-MZK6ttd2.js";import"./Symbols-8NcEaW1n.js";import"./symbol-CaD_siND.js";import"./ErrorBarContext-DbhMGC4y.js";import"./SetGraphicalItem-Jn4xtAjv.js";import"./ActiveShapeUtils-8tt5vLaA.js";import"./useEffectiveDataKey-Cw5fZiBr.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
