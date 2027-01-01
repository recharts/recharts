import{R as t}from"./iframe-CzRqf1VG.js";import{E as a}from"./RechartsWrapper-h-0P6gFS.js";import{R as p}from"./zIndexSlice-dm2tYaTO.js";import{C as n}from"./ComposedChart-CezZMhSK.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Cb6FzxTU.js";import{X as l}from"./XAxis-BqdG6Bkk.js";import{Y as h}from"./YAxis-BTvRRjyM.js";import{L as c}from"./Legend-Ce_yazq6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D24ogZDc.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C-0n85Li.js";import"./redux-toolkit.esm-CcU1rvlY.js";import"./index-CATk9euX.js";import"./index-G97c_3XR.js";import"./viewport-fiTXw5ds.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BVWQRdM2.js";import"./index-CfbmfIQm.js";import"./renderedTicksSlice-C0irHMiY.js";import"./index-aa8QseeC.js";import"./fillDefinitions-BHTBhBkJ.js";import"./CartesianChart-DmifJm7b.js";import"./chartDataContext-BSYWW9RP.js";import"./CategoricalChart-1mDvBA9Y.js";import"./once-Cymp7K-m.js";import"./Layer-D8nKJeCI.js";import"./Curve-DX1b1yVd.js";import"./types-BDhzc4gc.js";import"./step-BK1DSkvD.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Dbtlsz0S.js";import"./useAnimationId-CCMTw3EL.js";import"./dataEntryStyles-8pdNPTLb.js";import"./Label-JEg1r5ST.js";import"./Text-BO1E4dF1.js";import"./ZIndexLayer-DhLhucrU.js";import"./ActivePoints-Dm4WoLW2.js";import"./Dot-B338owqj.js";import"./Symbols-MV7jYYQy.js";import"./symbol-DETzyOk2.js";import"./activeStyles-DI5P6US1.js";import"./ErrorBarContext-Cmq8WBOF.js";import"./SetGraphicalItem-diJxBfLt.js";import"./useIsDotOffScreen-BamiRjJ8.js";import"./ActiveShapeUtils-CV6ow5jK.js";import"./useEffectiveDataKey-DQ_1PJF9.js";import"./CartesianAxis-BLSGureN.js";import"./tags-1ets24TJ.js";import"./getTicks-B8JcWAiP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
