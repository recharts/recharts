import{R as t}from"./iframe-C2-Lx8ko.js";import{z as a}from"./RechartsWrapper-CoMA8JzY.js";import{R as p}from"./zIndexSlice-Cs56HYfn.js";import{C as n}from"./ComposedChart-cnyZkC-J.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CKCcUV1V.js";import{X as l}from"./XAxis-BqSaoAtW.js";import{Y as h}from"./YAxis-c2CieNiq.js";import{L as c}from"./Legend-DTy4SbFQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-sQieaX07.js";import"./get-CjriyByo.js";import"./axisSelectors-CfPNsV3J.js";import"./redux-toolkit.esm-Bc5MAE-2.js";import"./index-BipzMehX.js";import"./index-ulsjqbtY.js";import"./polarAxisSelectors-WBuKtnbw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Civ1jxDW.js";import"./index-BVQxqir8.js";import"./index-CNYKzeuz.js";import"./renderedTicksSlice-BgvKdJoL.js";import"./index-4S5krY8b.js";import"./fillDefinitions-ZrLaWAi1.js";import"./CartesianChart-CtiFKSR2.js";import"./chartDataContext-DOIsUDkG.js";import"./CategoricalChart-C07jsRvD.js";import"./getRadiusAndStrokeWidthFromDot-BEfRskC4.js";import"./Layer-DP-Bkfcq.js";import"./Curve-CyFGaLv3.js";import"./types-CH6u5SkL.js";import"./step-CSEV5oPD.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CLYvOTtX.js";import"./Label-BTc3_6lN.js";import"./Text-G3lievnl.js";import"./ZIndexLayer-2QxLUTcE.js";import"./ActivePoints-DKJpcjUa.js";import"./Dot-BIYi_Ftr.js";import"./activeStyles-BS5qbdQg.js";import"./useAnimationId-DO1JSI5-.js";import"./Symbols-y-zi6y42.js";import"./symbol-CR2JSFRK.js";import"./ErrorBarContext-lxrtVPCL.js";import"./SetGraphicalItem-3rULPV0F.js";import"./ActiveShapeUtils-D2yr2MmE.js";import"./useEffectiveDataKey-5plEEUpQ.js";import"./CartesianAxis-DiGqGuC3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-BPNo0_GM.js";import"./uniqBy-BRlqfEFd.js";import"./iteratee-Ddqt4E5D.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};
