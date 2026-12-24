import{R as e}from"./iframe-CtulUv4G.js";import{R as i}from"./zIndexSlice-ZsWtqoy6.js";import{C as n}from"./ComposedChart-DEVTszgm.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Bn_I627z.js";import{X as s}from"./XAxis-QnfNhTI9.js";import{Y as c}from"./YAxis-BaIfLMu_.js";import{L as d}from"./Line-CAxU2oO8.js";import{R as g}from"./ReferenceLine-bV6B6jI9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BprNLFZP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bk7BLiIJ.js";import"./index-hWhLFGUV.js";import"./index-C0GMTYyz.js";import"./RechartsWrapper-DL0-5uqz.js";import"./axisSelectors-BiPiF0XT.js";import"./polarAxisSelectors-DpugXGbb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DDey-cEE.js";import"./index-BFtSMnI2.js";import"./renderedTicksSlice-BaVZ0Bh5.js";import"./index-BHvYEmga.js";import"./fillDefinitions-Cvxtk0yS.js";import"./CartesianChart-ov2yrkbv.js";import"./chartDataContext-Bk-_kNER.js";import"./CategoricalChart-CZreooen.js";import"./CartesianAxis-Emz91ozw.js";import"./tags-1ets24TJ.js";import"./Layer-DCKx1UVE.js";import"./Text-DN2TpXJi.js";import"./ZIndexLayer-DBXbtuOb.js";import"./Label-BmZxcZn9.js";import"./types-BmC3RI_j.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-CP3XFyNX.js";import"./dataEntryStyles-Gwnus6bL.js";import"./Curve-yBsx1U83.js";import"./step-DjmWGuCp.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CxVGMR2Z.js";import"./ActivePoints-C0EKXb6p.js";import"./Dot-CEw3PWp5.js";import"./Symbols-BZ1RoDQ3.js";import"./symbol-qOVMjO4X.js";import"./activeStyles-Ck9dFP2A.js";import"./ErrorBarContext-BI2mZnob.js";import"./SetGraphicalItem-BrMCrePp.js";import"./ActiveShapeUtils-BN1Z-zyX.js";import"./useEffectiveDataKey-IVs5Qbs2.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
