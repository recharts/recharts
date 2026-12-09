import{R as e}from"./iframe-CZ5xiJ6q.js";import{R as i}from"./zIndexSlice-C3eGtfxx.js";import{C as n}from"./ComposedChart-AsuZJk-f.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BE9FRyaz.js";import{X as s}from"./XAxis-CSOyFWhw.js";import{Y as c}from"./YAxis-BVhHZ0ij.js";import{L as d}from"./Line-LAuNajJZ.js";import{R as g}from"./ReferenceLine-BOkVOGet.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BLnI4okZ.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-BHFXMNUl.js";import"./index-DIFZssaW.js";import"./index-DU5DqQLf.js";import"./RechartsWrapper-CKtuQdxz.js";import"./axisSelectors-j_EVqmfd.js";import"./polarAxisSelectors-BpGi8N47.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DPNDjl_2.js";import"./index-CDdbeiXF.js";import"./renderedTicksSlice-Dqv5FLuD.js";import"./index-BUAGe03l.js";import"./fillDefinitions-DZsTLDIW.js";import"./CartesianChart-D2s_iE6p.js";import"./chartDataContext-o41BzgSr.js";import"./CategoricalChart--0jE4Mck.js";import"./CartesianAxis-Coqd12AB.js";import"./Layer-BxU8y9n8.js";import"./Text-Dj56mS2F.js";import"./ZIndexLayer-BDETzVAN.js";import"./Label-CPys_uBI.js";import"./types-RlU8NY48.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./getRadiusAndStrokeWidthFromDot-CsELyo9y.js";import"./Curve-rJfCPYJO.js";import"./step-BCs0ZWKx.js";import"./path-BBMZd4YL.js";import"./useAnimationId-_8_cCcUM.js";import"./dataEntryStyles-BOmhksy-.js";import"./ActivePoints-B9n8DwM-.js";import"./Dot-6N7PbPQ_.js";import"./activeStyles-DHSbA_rm.js";import"./Symbols--w_kSC-m.js";import"./symbol-DRvJpH-E.js";import"./ErrorBarContext-C4TJBWQ1.js";import"./SetGraphicalItem-CsraHITA.js";import"./ActiveShapeUtils-CA9-QFn5.js";import"./useEffectiveDataKey-DF3aCD_X.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
