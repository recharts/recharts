import{R as e}from"./iframe-CEDAM_OW.js";import{R as i}from"./zIndexSlice-DUvt0908.js";import{C as n}from"./ComposedChart-DHyyxp8e.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CfKBexq5.js";import{X as s}from"./XAxis-BUElD5q2.js";import{Y as c}from"./YAxis-D5w221WG.js";import{L as d}from"./Line-D7u0Y4wa.js";import{R as g}from"./ReferenceLine-B8-F_idx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CwrLkfpR.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D6EPPgnO.js";import"./index-BYUN4rDX.js";import"./index-adxZvUT6.js";import"./RechartsWrapper-Dzo2Y5Fn.js";import"./axisSelectors-pcMUuXJx.js";import"./polarAxisSelectors-CkTTsWR7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BdLHdyCo.js";import"./index-Dz06u99i.js";import"./renderedTicksSlice-BWblgyTL.js";import"./index-DAXjGHJ9.js";import"./fillDefinitions-8KuVGW6F.js";import"./CartesianChart-DKxQvnux.js";import"./chartDataContext-GKY-aOqG.js";import"./CategoricalChart-CWg98kt3.js";import"./CartesianAxis-BhQd_Ml9.js";import"./tags-1ets24TJ.js";import"./Layer-DMhnn03c.js";import"./Text-DnvPUf2T.js";import"./ZIndexLayer-DAS3_ORk.js";import"./Label-CFPndJbr.js";import"./types-eJ8ViW_u.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-C9uca2IH.js";import"./dataEntryStyles-9HYcITcs.js";import"./Curve-C1To5Do6.js";import"./step-D2Eq9Vf_.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CX4FsxfV.js";import"./ActivePoints-QYxdIlsy.js";import"./Dot-wDWpRDfn.js";import"./Symbols-BTqIZlOH.js";import"./symbol-CVxmN9mb.js";import"./activeStyles-DcrVcg1A.js";import"./ErrorBarContext-BYAZ02Cu.js";import"./SetGraphicalItem-D9MiaKKb.js";import"./ActiveShapeUtils-D5RrendE.js";import"./useEffectiveDataKey-26l42tJg.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
