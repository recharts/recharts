import{R as e}from"./iframe-C_J7XnBE.js";import{R as i}from"./zIndexSlice-ByreKK3A.js";import{C as n}from"./ComposedChart-DnPoxDS0.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DQz7Ya3K.js";import{X as s}from"./XAxis-Dgr-lQ8A.js";import{Y as c}from"./YAxis-B6NwUvD5.js";import{L as d}from"./Line-CgeC6B8C.js";import{R as g}from"./ReferenceLine-BiZpmJoE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BxXNlIcp.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BVLz91Mr.js";import"./index-BCcP4THf.js";import"./index-Y3cvZYhP.js";import"./RechartsWrapper-CqYxhCwe.js";import"./axisSelectors-BWuQbjYG.js";import"./polarAxisSelectors-CnmbRbS2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BGBcoE8z.js";import"./index-CYeH3who.js";import"./renderedTicksSlice-K-1X2j0f.js";import"./index-Z0q_YEAG.js";import"./fillDefinitions-dx86vhil.js";import"./CartesianChart-DbzXeVnr.js";import"./chartDataContext-BXAdyThn.js";import"./CategoricalChart-DaOZywDA.js";import"./CartesianAxis-gb3Q86Pn.js";import"./tags-1ets24TJ.js";import"./Layer-DRo_QJJQ.js";import"./Text-CGwrZlci.js";import"./ZIndexLayer-D8aSAKS1.js";import"./Label-CPvD7v5o.js";import"./types-ps1qSV4B.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-Bap_O9YQ.js";import"./step-XkKktcZr.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B4bjjAC2.js";import"./dataEntryStyles-n-D8Cf0Q.js";import"./ActivePoints-DvQLEGVl.js";import"./Dot-Cug0bPny.js";import"./Symbols-DCD_lvgF.js";import"./symbol-C-wFPFxj.js";import"./activeStyles-C3mgvGmO.js";import"./ErrorBarContext-bb6aMmGO.js";import"./SetGraphicalItem-BXCAmgTJ.js";import"./useIsDotOffScreen-BTKNJPX8.js";import"./ActiveShapeUtils-TYirxnrJ.js";import"./useEffectiveDataKey-Bsd4PnGp.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
