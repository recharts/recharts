import{R as t}from"./iframe-fxXOGGFJ.js";import{E as a}from"./RechartsWrapper-BvzjDTss.js";import{R as p}from"./zIndexSlice-ANnOZCR4.js";import{C as n}from"./ComposedChart-B4wMaIF-.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-B58n6xCQ.js";import{X as l}from"./XAxis-CjGJWQ8W.js";import{Y as h}from"./YAxis-7xxPCl5s.js";import{L as c}from"./Legend-TlrM0yKl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D65PdDQf.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CUYPvWCK.js";import"./redux-toolkit.esm-NNfPfEDG.js";import"./index-BBAptbjI.js";import"./index-eqkRxEhB.js";import"./viewport-BGTmJTTH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C2WKMQmN.js";import"./index-VjyPOBY2.js";import"./renderedTicksSlice-CRe6YrOc.js";import"./index-C83H5wcw.js";import"./fillDefinitions-BgSeNuLm.js";import"./CartesianChart-82Ipb7N8.js";import"./chartDataContext-Bmp9FsS7.js";import"./CategoricalChart-CwOofm3n.js";import"./once-Cymp7K-m.js";import"./Layer-CMlCeTA1.js";import"./Curve-BbLOz4XG.js";import"./types-qibUZlb0.js";import"./step-Oc__9YEV.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-C36DQqXA.js";import"./useAnimationId-DewFjA9Z.js";import"./dataEntryStyles-BlFv6p-n.js";import"./Label-DYUQmiOV.js";import"./Text-DqUdGcjc.js";import"./ZIndexLayer-D5r5QeH4.js";import"./ActivePoints-DSOe3nu7.js";import"./Dot-C28C-x_M.js";import"./Symbols-C_ohCHGx.js";import"./symbol--OsKWJvr.js";import"./activeStyles-CljZQPjT.js";import"./ErrorBarContext-CaTBC_Bc.js";import"./SetGraphicalItem-Cr1ubbld.js";import"./useIsDotOffScreen-DLdOYbIx.js";import"./ActiveShapeUtils-C57bNLqn.js";import"./useEffectiveDataKey-DsNnBcB5.js";import"./CartesianAxis-9Lw_USqR.js";import"./tags-1ets24TJ.js";import"./getTicks-CTPIAhJe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
