import{R as t}from"./iframe-BJZhRsyv.js";import{E as a}from"./RechartsWrapper-BfO54eN0.js";import{R as p}from"./zIndexSlice-C36yjPLH.js";import{C as n}from"./ComposedChart-CUFnkTcr.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-LTOAQ_GH.js";import{X as l}from"./XAxis-Ci-fO--U.js";import{Y as h}from"./YAxis-CxMrTe1N.js";import{L as c}from"./Legend-UVQGzbKd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BdQysUw-.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CJ9ekwVw.js";import"./redux-toolkit.esm-CVlviJTJ.js";import"./index-B2VYQxGA.js";import"./index-DUgek9zJ.js";import"./viewport-D0uYmcel.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D_rHVzk7.js";import"./index-CmWgBNAu.js";import"./renderedTicksSlice-D-CVZSFd.js";import"./index-CS5MT2bH.js";import"./fillDefinitions-Bd9iCntV.js";import"./CartesianChart-BjBr9hQD.js";import"./chartDataContext-DMvCyWgw.js";import"./CategoricalChart-DahoFsJL.js";import"./once-Cymp7K-m.js";import"./Layer-CjPbiK0t.js";import"./Curve-BBOoFadH.js";import"./types-DsUcbWsm.js";import"./step-6TQ9rSno.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-a6o5zbrv.js";import"./useAnimationId-CY4FKmMP.js";import"./dataEntryStyles-B7murptv.js";import"./Label-CrIJNSNW.js";import"./Text-BxdeqI6U.js";import"./ZIndexLayer-CkUF7nW3.js";import"./ActivePoints-E5iKfVPa.js";import"./Dot-wYYtqTU_.js";import"./Symbols-Bdt7pA3g.js";import"./symbol-vRnFI3FC.js";import"./activeStyles-CXQDFgPL.js";import"./ErrorBarContext-D9KKlgpL.js";import"./SetGraphicalItem-B4qtj8f1.js";import"./useIsDotOffScreen-CtsanVZj.js";import"./ActiveShapeUtils-CD0ahvdE.js";import"./useEffectiveDataKey-B0AzYyqH.js";import"./CartesianAxis-b49qkUUs.js";import"./tags-1ets24TJ.js";import"./getTicks-Bw0pKRoe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
