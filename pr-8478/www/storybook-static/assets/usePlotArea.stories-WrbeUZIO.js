import{R as t}from"./iframe-Cj0Sfzfp.js";import{x as a}from"./RechartsWrapper-BdnjrGGe.js";import{R as p}from"./zIndexSlice-L2Gg6a5O.js";import{C as n}from"./ComposedChart-CYNr76_A.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CxkHIwyV.js";import{X as l}from"./XAxis-ybxxusJj.js";import{Y as h}from"./YAxis-DkKsfIHG.js";import{L as c}from"./Legend-hngUQxW4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dd-m7H8d.js";import"./get-cmkoey9f.js";import"./axisSelectors-BQpPxuA3.js";import"./redux-toolkit.esm-DeRJgS-U.js";import"./index-Bw2IwkXu.js";import"./index-DZpI-JJO.js";import"./polarAxisSelectors-_aKU8efK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnBcGPCa.js";import"./index-BZnE1LoA.js";import"./index-QDSrjLxO.js";import"./renderedTicksSlice-CGtENkhG.js";import"./index-CMKtQPcB.js";import"./fillDefinitions-CPBMySYV.js";import"./CartesianChart-DAV367Ig.js";import"./chartDataContext-zQffChOY.js";import"./CategoricalChart-2FJKxXry.js";import"./getRadiusAndStrokeWidthFromDot-D-eKGj3x.js";import"./Layer--iYCqVGs.js";import"./Curve-BeKLDF0k.js";import"./types-BTOK3bfD.js";import"./step-DIQVUG3R.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BQ_9y47O.js";import"./dataEntryStyles-BBKKcPlg.js";import"./Label-CYK0pNTO.js";import"./Text-Dmti1nfk.js";import"./ZIndexLayer-C5ZqiGx0.js";import"./ActivePoints-BwbmO3RC.js";import"./Dot-CVZYOwfS.js";import"./activeStyles-BLANvGGQ.js";import"./useAnimationId-D_FMIVt6.js";import"./Symbols-DcNMTVeT.js";import"./symbol-BVF0I8-X.js";import"./ErrorBarContext-CloZ3i_W.js";import"./SetGraphicalItem-CATKpuH1.js";import"./ActiveShapeUtils-BUTMKzIr.js";import"./useEffectiveDataKey-DS4tUgTy.js";import"./CartesianAxis-D6zlkVPY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-C1U1qkTJ.js";import"./uniqBy-DV8lR_pQ.js";import"./iteratee-BEQ2LsCH.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,At as __namedExportsOrder,ut as default};
