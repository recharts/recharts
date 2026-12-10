import{R as e}from"./iframe-eiwuS-G-.js";import{R as i}from"./zIndexSlice-K8lktIyL.js";import{C as n}from"./ComposedChart-Blvffqwg.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Csd4xDms.js";import{X as s}from"./XAxis-COBp0ta6.js";import{Y as c}from"./YAxis-CS62Ub-o.js";import{L as d}from"./Line-vnM4xQ6x.js";import{R as g}from"./ReferenceLine-mcv7KE9j.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-wVhCKWfN.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-fvDXqqBA.js";import"./index-Dpg0ZOZM.js";import"./index-DHPzZhU4.js";import"./RechartsWrapper-CtOKEOJo.js";import"./axisSelectors-DNvo85Bi.js";import"./polarAxisSelectors-CeD5BhBM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-VDn1qscx.js";import"./index-D9cfwfgp.js";import"./renderedTicksSlice-DI5saaH-.js";import"./index-Ban1bYjp.js";import"./fillDefinitions-DmfJlNrY.js";import"./CartesianChart-DHFKT9fu.js";import"./chartDataContext-Z71RI9p3.js";import"./CategoricalChart-COQgXCrX.js";import"./CartesianAxis-Baknzsjc.js";import"./tags-1ets24TJ.js";import"./Layer-BJNg3O-f.js";import"./Text-DszJS5uA.js";import"./ZIndexLayer-B1R2P-kc.js";import"./Label-DE370Fx0.js";import"./types-CgxT86NL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-1S2dA438.js";import"./Curve-1JPyLtxM.js";import"./step-CvTWWDZp.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DtrrQbeZ.js";import"./dataEntryStyles-DOdTyVM5.js";import"./ActivePoints-904shHIT.js";import"./Dot-Dh68BpQZ.js";import"./activeStyles-DWfgxWxH.js";import"./Symbols-5PpEwMt7.js";import"./symbol-DAYgarYJ.js";import"./ErrorBarContext-BADiBCbY.js";import"./SetGraphicalItem-BQJTn6Ww.js";import"./ActiveShapeUtils-BV0geR-4.js";import"./useEffectiveDataKey-DWX8YxUr.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
