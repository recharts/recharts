import{R as t}from"./iframe-CQXXqzwa.js";import{E as a}from"./RechartsWrapper-CMiHM1dI.js";import{R as p}from"./zIndexSlice-lnzk1ILe.js";import{C as n}from"./ComposedChart-CfHZCrT8.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CtNGER7Q.js";import{X as l}from"./XAxis-Dn7bkSW7.js";import{Y as h}from"./YAxis--4FFDwX5.js";import{L as c}from"./Legend--3yu6LTI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-q0SdDpEG.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C-nXOSPu.js";import"./redux-toolkit.esm-BNT7c9Gq.js";import"./index-DTvHnkQt.js";import"./index-CcbzFK7-.js";import"./viewport-BTG_4YTE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-_jjfwnIf.js";import"./index-BvtCuH3q.js";import"./renderedTicksSlice-SKAV8i-0.js";import"./index-BALLTw0C.js";import"./fillDefinitions-BdvR8DCG.js";import"./CartesianChart-B0M7jLkX.js";import"./chartDataContext-_8IsapUA.js";import"./CategoricalChart-BFn3iog1.js";import"./once-Cymp7K-m.js";import"./Layer-DZvqIsgN.js";import"./Curve-G_CsdYUb.js";import"./types-D1mAjIQv.js";import"./step-CfNpsxTC.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CU_ZecTS.js";import"./useAnimationId-BMFN-XA3.js";import"./dataEntryStyles-BfNWHOC_.js";import"./Label-BzqK2Dyb.js";import"./Text-DsTu2oSJ.js";import"./ZIndexLayer-CEhMjBSf.js";import"./ActivePoints-Cik-xDY8.js";import"./Dot-CdFgvBZi.js";import"./Symbols-CXnjCosP.js";import"./symbol-B_4zssf9.js";import"./activeStyles-BvNIwNmA.js";import"./ErrorBarContext-BBIy98Ju.js";import"./SetGraphicalItem-Fc5D5hwr.js";import"./useIsDotOffScreen-DMSHIvlh.js";import"./ActiveShapeUtils-e2SovjuO.js";import"./useEffectiveDataKey-C7JyPgsU.js";import"./CartesianAxis-DrMTWWc0.js";import"./tags-1ets24TJ.js";import"./getTicks-DEAj1IiR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
