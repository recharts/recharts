import{R as t}from"./iframe-907sNDU3.js";import{z as a}from"./RechartsWrapper-aictW2A6.js";import{R as p}from"./zIndexSlice-DTE8LQG9.js";import{C as n}from"./ComposedChart-BnyIQx48.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CbmvxsIF.js";import{X as l}from"./XAxis-CTiE_ZSR.js";import{Y as h}from"./YAxis-Btq3stgF.js";import{L as c}from"./Legend-DojgxCke.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQb9KGf3.js";import"./get-DkFe6FfX.js";import"./axisSelectors-4tlX4jnB.js";import"./redux-toolkit.esm-sp_fJ8Ch.js";import"./index-BlWQy6yo.js";import"./index-CZU1cPyU.js";import"./polarAxisSelectors-D3I2qHH8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DriHLeXy.js";import"./index-Cjw6Hrwz.js";import"./renderedTicksSlice-lkVVqiio.js";import"./index-V8yZtY5H.js";import"./fillDefinitions-DAC8CP0o.js";import"./CartesianChart-D5he_Zwi.js";import"./chartDataContext-CmnNcfq0.js";import"./CategoricalChart-DYhRUe23.js";import"./getMaxDotSize-C-dUja52.js";import"./dataEntryStyles-BKPioIpT.js";import"./Label-9CNaZkAj.js";import"./Text-CnNhVp3y.js";import"./ZIndexLayer-CZq6WDEc.js";import"./Layer-DfzB-Kw2.js";import"./Curve-Dt4WU97W.js";import"./types-DsI446lN.js";import"./step-dp0Z0TS0.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DFAIO_wb.js";import"./ActivePoints-UR00BXgB.js";import"./Dot-5HkX5HKI.js";import"./Symbols-C7BzPTwE.js";import"./symbol-CulpO1Q5.js";import"./activeStyles-2pGNI3-Q.js";import"./ErrorBarContext-BTw0jOXC.js";import"./SetGraphicalItem-CLALsfBx.js";import"./ActiveShapeUtils-C1IId3bt.js";import"./useEffectiveDataKey-Df9Y4xW6.js";import"./CartesianAxis-BivoNhED.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ct as __namedExportsOrder,ht as default};
