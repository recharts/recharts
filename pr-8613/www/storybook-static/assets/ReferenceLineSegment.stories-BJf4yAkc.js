import{R as e}from"./iframe-907sNDU3.js";import{R as i}from"./zIndexSlice-DTE8LQG9.js";import{C as n}from"./ComposedChart-BnyIQx48.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DmeslNiB.js";import{X as s}from"./XAxis-CTiE_ZSR.js";import{Y as c}from"./YAxis-Btq3stgF.js";import{L as d}from"./Line-CbmvxsIF.js";import{R as g}from"./ReferenceLine-7DQ8O4LN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQb9KGf3.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-sp_fJ8Ch.js";import"./index-BlWQy6yo.js";import"./index-CZU1cPyU.js";import"./RechartsWrapper-aictW2A6.js";import"./axisSelectors-4tlX4jnB.js";import"./polarAxisSelectors-D3I2qHH8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DriHLeXy.js";import"./index-Cjw6Hrwz.js";import"./renderedTicksSlice-lkVVqiio.js";import"./index-V8yZtY5H.js";import"./fillDefinitions-DAC8CP0o.js";import"./CartesianChart-D5he_Zwi.js";import"./chartDataContext-CmnNcfq0.js";import"./CategoricalChart-DYhRUe23.js";import"./CartesianAxis-BivoNhED.js";import"./tags-1ets24TJ.js";import"./Layer-DfzB-Kw2.js";import"./Text-CnNhVp3y.js";import"./ZIndexLayer-CZq6WDEc.js";import"./Label-9CNaZkAj.js";import"./types-DsI446lN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-C-dUja52.js";import"./dataEntryStyles-BKPioIpT.js";import"./Curve-Dt4WU97W.js";import"./step-dp0Z0TS0.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DFAIO_wb.js";import"./ActivePoints-UR00BXgB.js";import"./Dot-5HkX5HKI.js";import"./Symbols-C7BzPTwE.js";import"./symbol-CulpO1Q5.js";import"./activeStyles-2pGNI3-Q.js";import"./ErrorBarContext-BTw0jOXC.js";import"./SetGraphicalItem-CLALsfBx.js";import"./ActiveShapeUtils-C1IId3bt.js";import"./useEffectiveDataKey-Df9Y4xW6.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
