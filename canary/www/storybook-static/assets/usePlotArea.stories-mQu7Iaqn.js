import{R as t}from"./iframe-CU5nsyqM.js";import{E as a}from"./RechartsWrapper-DW5rarFW.js";import{R as p}from"./zIndexSlice-DVnMkz-c.js";import{C as n}from"./ComposedChart-DBDb3jMw.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Boa_3TRb.js";import{X as l}from"./XAxis-DlPZbLMB.js";import{Y as h}from"./YAxis-BwRlA3XP.js";import{L as c}from"./Legend-CUQZwGQh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DSKtdfZB.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Ce6G_bZq.js";import"./redux-toolkit.esm-CC_1QuUM.js";import"./index-DBxfR7aX.js";import"./index-CwCmMSmn.js";import"./viewport-CDyasren.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-O4O7-udP.js";import"./index-CoZKBeqo.js";import"./renderedTicksSlice-iWwIX_ZR.js";import"./index-Co59G4Mz.js";import"./fillDefinitions-DCFtuGHY.js";import"./CartesianChart-COTjKIJd.js";import"./chartDataContext-DaNwEthG.js";import"./CategoricalChart-mB9sbr8L.js";import"./once-Cymp7K-m.js";import"./Layer-B9yQtoEO.js";import"./Curve-PTht170f.js";import"./types-DJiHeotk.js";import"./step-SZLjtZFH.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CuWmjr8j.js";import"./useAnimationId-0eMnfK1g.js";import"./dataEntryStyles-6XMucK_8.js";import"./Label-YoWZdKlv.js";import"./Text-BcgdaiiD.js";import"./ZIndexLayer-C0Wj8kPR.js";import"./ActivePoints-j_37YkCT.js";import"./Dot-BJllcpYa.js";import"./Symbols-DOdnxXoj.js";import"./symbol-Dah_HMsn.js";import"./activeStyles-CyQs7ON-.js";import"./ErrorBarContext-DXXe2sjU.js";import"./SetGraphicalItem-hQrY0laX.js";import"./useIsDotOffScreen-C4wR22ui.js";import"./ActiveShapeUtils-CMMb8lQa.js";import"./useEffectiveDataKey-wmMDT1ox.js";import"./CartesianAxis-B7giTbzL.js";import"./tags-1ets24TJ.js";import"./getTicks-CbOlofoo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
