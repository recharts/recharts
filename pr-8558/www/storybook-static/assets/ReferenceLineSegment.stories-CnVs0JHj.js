import{R as e}from"./iframe-CIMp-HkY.js";import{R as i}from"./zIndexSlice-DISLQLAT.js";import{C as n}from"./ComposedChart-BQgT8hNi.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-FQm4EU3m.js";import{X as s}from"./XAxis-CUO0oaUe.js";import{Y as c}from"./YAxis-aRd3xXhL.js";import{L as d}from"./Line-Ste2fdZ2.js";import{R as g}from"./ReferenceLine-nz4dD0lq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cpm5A8Sb.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DVOp4FvO.js";import"./index-DpdqKBfb.js";import"./index-CJ-ZEkC-.js";import"./RechartsWrapper-C-giC2GA.js";import"./axisSelectors-DjBr709o.js";import"./polarAxisSelectors-BNpkcZiG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D6CngCdM.js";import"./index-C0IyieNe.js";import"./renderedTicksSlice-BphhEPPG.js";import"./index-BHKxwkSS.js";import"./fillDefinitions-DORMw-eX.js";import"./CartesianChart-DqNMRKDi.js";import"./chartDataContext-D1_G-USB.js";import"./CategoricalChart-DPVj83AT.js";import"./CartesianAxis-CchmnNnQ.js";import"./tags-1ets24TJ.js";import"./Layer-DeG15ZTs.js";import"./Text-BDjBHG4o.js";import"./ZIndexLayer-5rt-DVi2.js";import"./Label-DpDWA95M.js";import"./types-C1JrZNsU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BjhCCgU5.js";import"./Curve-ZRu7ax33.js";import"./step-9xB8hErs.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BfDw3FAi.js";import"./dataEntryStyles-BPNoRycV.js";import"./ActivePoints-BMl_D1cr.js";import"./Dot-DmE4tN1b.js";import"./activeStyles-D58RloD1.js";import"./Symbols-D63v5HWL.js";import"./symbol-CM6Ymgnb.js";import"./ErrorBarContext-U9MIu6FQ.js";import"./SetGraphicalItem-D9Z8e6Mf.js";import"./ActiveShapeUtils-CNJGne9Z.js";import"./useEffectiveDataKey-FOpjEjCM.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
