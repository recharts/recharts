import{R as t}from"./iframe-B5wG1DGO.js";import{A as p}from"./RechartsWrapper-CL9iIAay.js";import{R as a}from"./zIndexSlice-BM200zDc.js";import{C as n}from"./ComposedChart-BUOSs-hr.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-BY6F4lc8.js";import{X as d}from"./XAxis-C8Db6NYA.js";import{Y as h}from"./YAxis-BdgW7t21.js";import{L as g}from"./Legend-ZmSciK_b.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BaSANxdI.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CKO7CUbO.js";import"./redux-toolkit.esm-BtOZLqQ0.js";import"./index-Qhu_1pLA.js";import"./index-bUMrhyZ4.js";import"./polarAxisSelectors-BXQ1dtKL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CBsBZjPB.js";import"./index-D1_TVXRM.js";import"./renderedTicksSlice-C36e-KjR.js";import"./index-BOrYv3rA.js";import"./fillDefinitions-CcG4_QtB.js";import"./CartesianChart-D29VpMv5.js";import"./chartDataContext-CieJVtGw.js";import"./CategoricalChart-CEIAQh29.js";import"./once-Cymp7K-m.js";import"./Layer-BPxUxepr.js";import"./Curve-CR_t1Vdr.js";import"./types-6k351zsd.js";import"./step-DuTFZaa4.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CHBHgBrD.js";import"./useAnimationId-CAkIchYa.js";import"./dataEntryStyles-DO9xqNSu.js";import"./Label-CaNWQqC0.js";import"./Text-eWp_mWh1.js";import"./ZIndexLayer-BSNLlyjO.js";import"./ActivePoints-Dro5yJcA.js";import"./Dot-CqUJJDaz.js";import"./Symbols-Ba0r_Io5.js";import"./symbol-Ditm2VKR.js";import"./activeStyles-CyAFJtGg.js";import"./ErrorBarContext-BQhomEbq.js";import"./SetGraphicalItem-B2v-n5Ay.js";import"./useIsDotOffScreen-9fbH7tCR.js";import"./ActiveShapeUtils-zKj-fEko.js";import"./useEffectiveDataKey-DGa-17PP.js";import"./CartesianAxis-35m535Pc.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ct={title:"API/hooks/useOffset",component:p,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},r={name:"useOffset",render:e=>t.createElement(a,{width:e.width,height:e.height},t.createElement(n,{data:s,margin:e.margin},t.createElement(f,{dataKey:"pv"}),t.createElement(d,{dataKey:"name"}),t.createElement(h,null),t.createElement(g,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},lt=["UseOffset"];var o,i,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'useOffset',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin}>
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
    }
  }
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{r as UseOffset,lt as __namedExportsOrder,ct as default};
