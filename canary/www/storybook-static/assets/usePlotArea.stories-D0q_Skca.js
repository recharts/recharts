import{R as t}from"./iframe-4zf67emj.js";import{x as a}from"./RechartsWrapper-Dlp0hNs7.js";import{R as p}from"./zIndexSlice-CmnnOi26.js";import{C as n}from"./ComposedChart-CqFDIZGa.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-qg2m5cRz.js";import{X as l}from"./XAxis-P14lHDjg.js";import{Y as h}from"./YAxis-DdJVXvXR.js";import{L as c}from"./Legend-Cg4CbgbO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CihUTLhq.js";import"./get-DkFe6FfX.js";import"./axisSelectors-_Vyk1mmq.js";import"./redux-toolkit.esm-DZyS0Lr6.js";import"./index-BAEVwyXN.js";import"./index-PxkqdKd3.js";import"./polarAxisSelectors-BTopoysG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CuWI-LPT.js";import"./index-_cYtadyh.js";import"./renderedTicksSlice-67Voeft4.js";import"./index-BA_V5-FP.js";import"./fillDefinitions-B1fP5j6n.js";import"./CartesianChart-BOKfX9HA.js";import"./chartDataContext-Cw639oKW.js";import"./CategoricalChart-DtKeds1M.js";import"./getRadiusAndStrokeWidthFromDot-rGCVchZp.js";import"./Layer-Bdq-vJFd.js";import"./Curve-o8h9uAG7.js";import"./types-DeALNHLN.js";import"./step-CBFZxUxs.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DSlwhIlk.js";import"./dataEntryStyles-sjWgDQU3.js";import"./Label-CZvAgb7-.js";import"./Text-BT0ZFNGA.js";import"./ZIndexLayer-DdbU7yhm.js";import"./ActivePoints-B0pBxpcQ.js";import"./Dot-N9uOT-dQ.js";import"./activeStyles-CnGsf2vd.js";import"./Symbols-CV-PDJU9.js";import"./symbol-CkIbqGTB.js";import"./ErrorBarContext-B-R0yttX.js";import"./SetGraphicalItem-BQTJysrc.js";import"./ActiveShapeUtils-C3MK-2tG.js";import"./useEffectiveDataKey-D3QgqKrQ.js";import"./CartesianAxis-C2NzBTI_.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
