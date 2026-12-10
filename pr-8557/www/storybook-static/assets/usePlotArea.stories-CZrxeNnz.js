import{R as t}from"./iframe-BolOLLeG.js";import{x as a}from"./RechartsWrapper-DZzXQygx.js";import{R as p}from"./zIndexSlice-QOs94_CR.js";import{C as n}from"./ComposedChart-FAoEqWoK.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CDVpXIUG.js";import{X as l}from"./XAxis-DCUTrsPG.js";import{Y as h}from"./YAxis-BcStUS7S.js";import{L as c}from"./Legend-Y5BWX49E.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmzY2Ux5.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DaG8gU40.js";import"./redux-toolkit.esm-DeOB0Bvk.js";import"./index-CcqPOhkV.js";import"./index-Dn8uRLEU.js";import"./polarAxisSelectors-BFO7qubN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-hBAnySH5.js";import"./index-BxOR-aQN.js";import"./renderedTicksSlice-DboKefxg.js";import"./index-DIlzQS6S.js";import"./fillDefinitions-Xt5hZ9Rp.js";import"./CartesianChart-Cm4hG8e7.js";import"./chartDataContext-DJN6YwXn.js";import"./CategoricalChart-DkvidNqd.js";import"./getRadiusAndStrokeWidthFromDot-Cs82gnTe.js";import"./Layer-D3qv75IC.js";import"./Curve-DB9NQ1Dz.js";import"./types-CoWrQwE8.js";import"./step-CSlOLLEs.js";import"./path-BBMZd4YL.js";import"./useAnimationId-hohNbZxP.js";import"./dataEntryStyles-C_WOYYQY.js";import"./Label-DWG1xa-I.js";import"./Text-BLE6izu3.js";import"./ZIndexLayer-Ciq5irxS.js";import"./ActivePoints-D7UyjOyk.js";import"./Dot-DYUb1JwM.js";import"./activeStyles-DIwzImz2.js";import"./Symbols-BNforFvn.js";import"./symbol-B3C74wkj.js";import"./ErrorBarContext-CpLc34-o.js";import"./SetGraphicalItem-CPypnAa3.js";import"./ActiveShapeUtils-DfHfBvD5.js";import"./useEffectiveDataKey-DxguCrlz.js";import"./CartesianAxis-CvkO8fBn.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
