import{R as t}from"./iframe-DJbhjPvq.js";import{E as a}from"./RechartsWrapper-D1x_j8ZY.js";import{R as p}from"./zIndexSlice-CFrAguTh.js";import{C as n}from"./ComposedChart-CEAglfPK.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-HZx4xG67.js";import{X as l}from"./XAxis-CxRo1I_2.js";import{Y as h}from"./YAxis-Cw9xebq3.js";import{L as c}from"./Legend-Db1RCtSS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DcZ_95qM.js";import"./get-DkFe6FfX.js";import"./axisSelectors-OQZrqNTN.js";import"./redux-toolkit.esm-DUNsbCnr.js";import"./index-DgBQ0NU4.js";import"./index-D5Sk5MgU.js";import"./viewport-By60vb6z.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CKNFr0BT.js";import"./index-BT3NaH8h.js";import"./renderedTicksSlice-C_au7PX5.js";import"./index-DJtEKyra.js";import"./fillDefinitions-mQtGZLpx.js";import"./CartesianChart-Cb5HN5F4.js";import"./chartDataContext-KTjdwb23.js";import"./CategoricalChart-Bs2cAgtr.js";import"./once-Cymp7K-m.js";import"./Layer-DAZ7KzAZ.js";import"./Curve-DACTxFJZ.js";import"./types-beW9__6A.js";import"./step-CofvfgXS.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BcWHfz9H.js";import"./useAnimationId-uaNdQCag.js";import"./dataEntryStyles-BQkbalEF.js";import"./Label-DEqc5ZgL.js";import"./Text-Gf2dcKTK.js";import"./ZIndexLayer-0mnm_idR.js";import"./ActivePoints-Byy0apiy.js";import"./Dot-BoJbWOdN.js";import"./Symbols-r4t_PFjo.js";import"./symbol-DglkOnBc.js";import"./activeStyles-BtohoqKr.js";import"./ErrorBarContext-CaWe7WO7.js";import"./SetGraphicalItem-DRQgmBm7.js";import"./useIsDotOffScreen-CcITsn56.js";import"./ActiveShapeUtils-D2ND4Wq8.js";import"./useEffectiveDataKey-CMJJ0yUW.js";import"./CartesianAxis-B3nENN_s.js";import"./tags-1ets24TJ.js";import"./getTicks-Cl0ZJQZo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
