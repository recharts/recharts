import{R as e}from"./iframe-l25xA_-Q.js";import{R as i}from"./zIndexSlice-DJs9DZNb.js";import{C as n}from"./ComposedChart-DEOu3Kx8.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DyJFmOHq.js";import{X as s}from"./XAxis-BgFpB8C_.js";import{Y as c}from"./YAxis-CgJAv6An.js";import{L as d}from"./Line-DnKh0mAD.js";import{R as g}from"./ReferenceLine-DftSLYOH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C9ppjGXT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B-ty8LzY.js";import"./index-B63a9zC6.js";import"./index-Dkz29XxM.js";import"./RechartsWrapper-RLsDUIUB.js";import"./axisSelectors-BdX5h_6K.js";import"./polarAxisSelectors-CRl2OgMo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D_VKHUi1.js";import"./index-CdaL8ncn.js";import"./renderedTicksSlice-1SMqkP4B.js";import"./index-BrmzQ4Qj.js";import"./fillDefinitions-BMX_xVYv.js";import"./CartesianChart-D71nIOnh.js";import"./chartDataContext-DysbXwxM.js";import"./CategoricalChart-BKySSQmv.js";import"./CartesianAxis-BTl06NAI.js";import"./tags-1ets24TJ.js";import"./Layer-BTKKQllw.js";import"./Text-B7Zh-jnW.js";import"./ZIndexLayer-Brg8baS6.js";import"./Label-B2JfdqQ4.js";import"./types-DGciVoIG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-CErGnpfH.js";import"./dataEntryStyles-D-IcUvbx.js";import"./Curve-5ulxLA78.js";import"./step-DWP2FplN.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C9cVYVIX.js";import"./ActivePoints-BiFcNyj_.js";import"./Dot-a6E9kAbn.js";import"./activeStyles-CCbPGDhH.js";import"./Symbols-L8HsEYFO.js";import"./symbol-DAvGlOoB.js";import"./ErrorBarContext-qkfxyG9y.js";import"./SetGraphicalItem-BZEiu7l3.js";import"./ActiveShapeUtils-CkepyH_t.js";import"./useEffectiveDataKey-DSz1yUNk.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
