import{R as e}from"./iframe-CY4Z0_RA.js";import{R as i}from"./zIndexSlice-D2pY7E4H.js";import{C as n}from"./ComposedChart-CfKajTWX.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BAGwuz3z.js";import{X as s}from"./XAxis-nE41Rm65.js";import{Y as c}from"./YAxis-DCfi-uu7.js";import{L as d}from"./Line-CmnFA8As.js";import{R as g}from"./ReferenceLine-BdwU7m5L.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-m--B45hE.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C44__jzD.js";import"./index-Ej4RehL6.js";import"./index-DPYC6--v.js";import"./RechartsWrapper-zR0tgIma.js";import"./axisSelectors-l3Q36Ekl.js";import"./polarAxisSelectors-XDk_aKiL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DYvLCm7o.js";import"./index-DMG5AlQO.js";import"./renderedTicksSlice-CfEhw_RR.js";import"./index-CcMIWzN2.js";import"./fillDefinitions-D0U4cR6f.js";import"./CartesianChart-DKYMSPmI.js";import"./chartDataContext-BVaPhQzM.js";import"./CategoricalChart-DVYLVC76.js";import"./CartesianAxis-7L2NzYN4.js";import"./tags-1ets24TJ.js";import"./Layer-BDBljO_L.js";import"./Text-wKowEE15.js";import"./ZIndexLayer-D8ZHFKY5.js";import"./Label-RxhzHBvv.js";import"./types-D0q14qsf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-D1fEq0Js.js";import"./Curve-yv-gADZY.js";import"./step-D5lM4aVV.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BIYmaS9C.js";import"./dataEntryStyles-Bk06bQ8k.js";import"./ActivePoints-DraRhgUT.js";import"./Dot-CgpZwxTJ.js";import"./activeStyles-Cf1_gtoE.js";import"./Symbols-DQmahrbq.js";import"./symbol-Dkof8Q0d.js";import"./ErrorBarContext-DbONwNqj.js";import"./SetGraphicalItem-ToXDObS1.js";import"./ActiveShapeUtils-BiaOaI_n.js";import"./useEffectiveDataKey-xMYXK2mz.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
