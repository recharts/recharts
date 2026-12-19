import{R as e}from"./iframe-QX-bQRsU.js";import{R as i}from"./zIndexSlice-DEGv2dDo.js";import{C as n}from"./ComposedChart-DFniAMXk.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CNvj8Bq7.js";import{X as s}from"./XAxis-CqzKjEa9.js";import{Y as c}from"./YAxis-CRFN8kf0.js";import{L as d}from"./Line-3meFECOO.js";import{R as g}from"./ReferenceLine-NTOgO6QA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-uHapTr83.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CHCSlcbQ.js";import"./index-DsljJ1a8.js";import"./index-CHJp3GS-.js";import"./RechartsWrapper-BxThTVOI.js";import"./axisSelectors-CwCpZfMO.js";import"./polarAxisSelectors-nw-DU_r8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-XYgcbepz.js";import"./index-BlDslW80.js";import"./renderedTicksSlice-BgUDZIn1.js";import"./index-Cni-jCcN.js";import"./fillDefinitions-DB49e9J3.js";import"./CartesianChart-DYrwJXPl.js";import"./chartDataContext-GGEwBszj.js";import"./CategoricalChart-9il-ZWIq.js";import"./CartesianAxis-C1ydxxop.js";import"./tags-1ets24TJ.js";import"./Layer-PG0n9F4U.js";import"./Text-3yCeb6WP.js";import"./ZIndexLayer-BLROuyEU.js";import"./Label-6akp9AwF.js";import"./types-B4tkb_c1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-B4pJYeks.js";import"./dataEntryStyles-CkLM9C4Q.js";import"./Curve-PtRZAwqi.js";import"./step-BfYUg_Ub.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D9GnBv9l.js";import"./ActivePoints-ptprUIK7.js";import"./Dot-BhsrTl53.js";import"./Symbols-Bt0W_aga.js";import"./symbol-CDa_0UUA.js";import"./activeStyles-CLOKCw78.js";import"./ErrorBarContext-CZIKqM99.js";import"./SetGraphicalItem-CXoqBTFe.js";import"./ActiveShapeUtils-CDIa3G6s.js";import"./useEffectiveDataKey-CVP1cgNe.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
