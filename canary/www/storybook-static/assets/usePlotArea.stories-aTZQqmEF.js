import{R as t}from"./iframe-JM72F1Sa.js";import{E as a}from"./RechartsWrapper-BoH10ey3.js";import{R as p}from"./zIndexSlice-B9GomPeq.js";import{C as n}from"./ComposedChart-BGxbValX.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Ggldaya3.js";import{X as l}from"./XAxis-CJlrnCfv.js";import{Y as h}from"./YAxis-E9cMDzmW.js";import{L as c}from"./Legend-D2DEJlDh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DLkgwWUp.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BruZzWIN.js";import"./redux-toolkit.esm-CyNCZEXq.js";import"./index-DpywHXEf.js";import"./index-BXSvCEQ0.js";import"./viewport-DhOfJVBU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bbp20cez.js";import"./index-DjHkISQa.js";import"./renderedTicksSlice-oayBxs1M.js";import"./index-D5xuqwQA.js";import"./fillDefinitions-Dyvj0SXi.js";import"./CartesianChart-COuM1E7f.js";import"./chartDataContext-CZcPGBe6.js";import"./CategoricalChart-BPAtCmB_.js";import"./once-Cymp7K-m.js";import"./Layer-BSz83lEY.js";import"./Curve-DTB3-UvZ.js";import"./types-BleA0igh.js";import"./step-CU6g2b6k.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Quynuvzz.js";import"./useAnimationId-CpEyv01l.js";import"./dataEntryStyles-DFqv3yfa.js";import"./Label-Dz5CpRWf.js";import"./Text-B2IPzFVf.js";import"./ZIndexLayer-DyZBrmW-.js";import"./ActivePoints-BP66RvmH.js";import"./Dot-tW8yIF8B.js";import"./Symbols-DFJ-zIEU.js";import"./symbol-BmUZlZTm.js";import"./activeStyles-B77PHig1.js";import"./ErrorBarContext-hT3hp6yE.js";import"./SetGraphicalItem-Cl7-hTzy.js";import"./useIsDotOffScreen-CUN1Sm1D.js";import"./ActiveShapeUtils-DuFMB3Ch.js";import"./useEffectiveDataKey-BySj-hrB.js";import"./CartesianAxis-DS4gOFSz.js";import"./tags-1ets24TJ.js";import"./getTicks-JOIZ3cNE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
