import{R as t}from"./iframe-BAEdY-UB.js";import{B as a}from"./RechartsWrapper-B28CHJLe.js";import{R as p}from"./zIndexSlice-CEDOkPPZ.js";import{C as n}from"./ComposedChart-DNmsZsI_.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CKDlEIDS.js";import{X as l}from"./XAxis-C9ZwEMKN.js";import{Y as h}from"./YAxis-DX4pgh1O.js";import{L as c}from"./Legend-DXt64HOT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-20xA80er.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CbO8QMxl.js";import"./redux-toolkit.esm-I56mrx0Y.js";import"./index-C-VClllc.js";import"./index-Dkxh3UPc.js";import"./polarAxisSelectors-BzYcvrR9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DK2LWjxp.js";import"./index-DCFln26a.js";import"./renderedTicksSlice-DsHYbH00.js";import"./index-DFgTYTsf.js";import"./fillDefinitions-_YsnRtdK.js";import"./CartesianChart-DuCkXIFL.js";import"./chartDataContext-BX2fpsZF.js";import"./CategoricalChart-1APGZb1y.js";import"./once-Cymp7K-m.js";import"./Layer-VosZ5swt.js";import"./Curve-D5VS5N5T.js";import"./types-IWSV7bPH.js";import"./step-CN2FWmKv.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CkEfY7eA.js";import"./useAnimationId-Dc2-r9ta.js";import"./dataEntryStyles-C4CCoXBA.js";import"./Label-GMmpwBsH.js";import"./Text-uykBUvNg.js";import"./ZIndexLayer-bmBFPXSo.js";import"./ActivePoints-Cau1NRfm.js";import"./Dot-Bw2xpxIB.js";import"./Symbols-BR_p2Zmb.js";import"./symbol-8u8v2_wE.js";import"./activeStyles-DMH_0hNp.js";import"./ErrorBarContext-o8ks4Ty_.js";import"./SetGraphicalItem-Dg7NWyxH.js";import"./useIsDotOffScreen-BE-p09pM.js";import"./ActiveShapeUtils-W58So4Bm.js";import"./useEffectiveDataKey-C0A5jIIW.js";import"./CartesianAxis-CobFRwgc.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
