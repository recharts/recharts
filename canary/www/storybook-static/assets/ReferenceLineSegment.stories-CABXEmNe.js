import{R as e}from"./iframe-BwShuw20.js";import{R as i}from"./zIndexSlice-BIYFiB11.js";import{C as n}from"./ComposedChart-DctdBaKI.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CKZSiMjn.js";import{X as s}from"./XAxis-zWnc6Vqf.js";import{Y as c}from"./YAxis-BvuAkcAv.js";import{L as d}from"./Line-Czkq689C.js";import{R as g}from"./ReferenceLine-BjhE3Y6y.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cm6dCf_d.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CT1E7Gjm.js";import"./index-C3o_lukT.js";import"./index-BvRixKHy.js";import"./RechartsWrapper-De91PBa7.js";import"./axisSelectors-CTzdDjJP.js";import"./polarAxisSelectors-DmGthGiF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BF8-0AZn.js";import"./index-CKS_tTX8.js";import"./index-DIbCPd2d.js";import"./renderedTicksSlice-BAqwjAN7.js";import"./index-CTV7WVM-.js";import"./fillDefinitions-Dzzh0JlE.js";import"./CartesianChart-No_w-Dj3.js";import"./chartDataContext-CHzdxGy7.js";import"./CategoricalChart-D6aI9DHt.js";import"./CartesianAxis-DTIcoepO.js";import"./Layer-Fe7oNeRj.js";import"./Text-D1RjNneD.js";import"./ZIndexLayer-v3tQm00q.js";import"./Label-Cq6qNYYz.js";import"./types-Dap9mHlR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BJC_0rev.js";import"./Curve-DJoSeQx-.js";import"./step-BA-a8aX3.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-B-cDaBOv.js";import"./ActivePoints-Brr0LXnn.js";import"./Dot-zv4uP2VO.js";import"./activeStyles-Uo921qYA.js";import"./useAnimationId-B_KTNZ4P.js";import"./Symbols-BBhsO_aU.js";import"./symbol-XftDno71.js";import"./ErrorBarContext-K5qwuqtL.js";import"./SetGraphicalItem-CWN0qG-m.js";import"./ActiveShapeUtils-LV-vO659.js";import"./useEffectiveDataKey-PrpSV3WP.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
