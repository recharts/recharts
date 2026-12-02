import{R as t}from"./iframe-BfzIQHGG.js";import{z as a}from"./RechartsWrapper-B95_nW0E.js";import{R as p}from"./zIndexSlice-GBpCxI1D.js";import{C as n}from"./ComposedChart-DksB9m3M.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Cy5sERpf.js";import{X as l}from"./XAxis--zTm5vNr.js";import{Y as h}from"./YAxis-BRq_Or8T.js";import{L as c}from"./Legend-BaTC1lwh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-yOaJrwjR.js";import"./get-cmkoey9f.js";import"./axisSelectors-BGFsVo4l.js";import"./redux-toolkit.esm-DY1eJaNR.js";import"./index-BGr50Yd8.js";import"./index-CNjAtr_T.js";import"./polarAxisSelectors-fjTHClRI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CBLH7H9-.js";import"./index-CfotpF01.js";import"./index-C3rW0vIU.js";import"./renderedTicksSlice-DwhNS_Wp.js";import"./index-Dt7RoKV6.js";import"./fillDefinitions-t1v2mkly.js";import"./CartesianChart-C5GeVw46.js";import"./chartDataContext-C37yUBDb.js";import"./CategoricalChart-Cs6j6uEK.js";import"./getRadiusAndStrokeWidthFromDot-BVvIVXkJ.js";import"./Layer-CVKMKJCN.js";import"./Curve-BM8VgfVw.js";import"./types-DxKs4Dli.js";import"./step-4z-QjKKS.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-B0PGl5cm.js";import"./dataEntryStyles-CF4l4UwA.js";import"./Label-OfKf3V_n.js";import"./Text-17QF-C_w.js";import"./ZIndexLayer-ZqO_EFEX.js";import"./ActivePoints-D-yIrspl.js";import"./Dot-Zqf0qj73.js";import"./activeStyles-B2bcr51b.js";import"./useAnimationId-o4ZF7h-e.js";import"./Symbols-DDETMCdN.js";import"./symbol-DIRolr_G.js";import"./ErrorBarContext-DOjV6xsD.js";import"./SetGraphicalItem-CbC-_YXZ.js";import"./ActiveShapeUtils-DnmSEhB_.js";import"./useEffectiveDataKey-BoHjZXlv.js";import"./CartesianAxis-DWiEgWU7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-jlHAVYEa.js";import"./uniqBy-BpdceXP8.js";import"./iteratee-CBHOPHx8.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
