import{R as t}from"./iframe-D_xwhJzd.js";import{E as a}from"./RechartsWrapper-Xb-iTo0V.js";import{R as p}from"./zIndexSlice-Ml2sXxYI.js";import{C as n}from"./ComposedChart-OBEogDZe.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CdifuSf3.js";import{X as l}from"./XAxis-DJ2j8wc6.js";import{Y as h}from"./YAxis-BlylEHsc.js";import{L as c}from"./Legend-C-kWNkxg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cy1AR6N7.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DBQKGx0e.js";import"./redux-toolkit.esm-zjbI3I_d.js";import"./index-DF7njhfL.js";import"./index-ChbpWzcJ.js";import"./polarAxisSelectors-DLEEf3Ov.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CJO0VnDb.js";import"./index-4guEvfL3.js";import"./renderedTicksSlice-A4YODRGJ.js";import"./index-D83UqydG.js";import"./fillDefinitions-CfL5MHbr.js";import"./CartesianChart-CLqxz7cY.js";import"./chartDataContext-2rYW_uzN.js";import"./CategoricalChart-CBiA3Cr0.js";import"./once-Cymp7K-m.js";import"./Layer-CqN2o7Ll.js";import"./Curve-uWLH52dE.js";import"./types-BLT8LD7A.js";import"./step-B56NuEQy.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CtgwYyWb.js";import"./useAnimationId-CgLdiVlg.js";import"./dataEntryStyles-WEzBXRAe.js";import"./Label-BrUGeWUJ.js";import"./Text-DhsVUAgr.js";import"./ZIndexLayer-Dtr-4hTx.js";import"./ActivePoints-CUvGEfw5.js";import"./Dot-D2hES-7K.js";import"./Symbols-B_8xAZov.js";import"./symbol-CCgNOUat.js";import"./activeStyles-CvmS7B6P.js";import"./ErrorBarContext-Dg7Uvc1r.js";import"./SetGraphicalItem-C3UNZxN3.js";import"./useIsDotOffScreen-CfOG-BJ4.js";import"./ActiveShapeUtils-CPkJ6ndH.js";import"./useEffectiveDataKey-Ducxumi9.js";import"./CartesianAxis-BTIV8mMa.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
