import{R as t}from"./iframe-ChkOjVo1.js";import{x as a}from"./RechartsWrapper-BZvmXymE.js";import{R as p}from"./zIndexSlice-B5qPy-HU.js";import{C as n}from"./ComposedChart-BlvBSE1b.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DFkGmg8B.js";import{X as l}from"./XAxis-CnYqOYu4.js";import{Y as h}from"./YAxis-bie8czvr.js";import{L as c}from"./Legend-DiFSpOnh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ca3O8AjA.js";import"./get-cmkoey9f.js";import"./axisSelectors-CZ-kxmSp.js";import"./redux-toolkit.esm-BAIYnOg6.js";import"./index-DPDj6d14.js";import"./index-H0NdMV2N.js";import"./polarAxisSelectors-BGlbFgQC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bet9mRpx.js";import"./index-Bqt61pMX.js";import"./index-DnEmlp4P.js";import"./renderedTicksSlice-CtxvbLR8.js";import"./index-CgkFDrKP.js";import"./fillDefinitions-CzowOK6Z.js";import"./CartesianChart-CAa7cVUP.js";import"./chartDataContext-CxJv8uUQ.js";import"./CategoricalChart-B6d7mTJM.js";import"./getRadiusAndStrokeWidthFromDot-DLcBzzKU.js";import"./Layer-B8osybbB.js";import"./Curve-CsGDquzK.js";import"./types-D9-Ld5Gu.js";import"./step-D6W8sHvW.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CD5qWXpd.js";import"./dataEntryStyles-BL9EraQi.js";import"./Label-qTcsspJg.js";import"./Text-C9Up6lBM.js";import"./ZIndexLayer-DvDVjHuZ.js";import"./ActivePoints-B3AB0fH_.js";import"./Dot-DBLbWSLf.js";import"./activeStyles-D0gk6oxA.js";import"./useAnimationId-DjPSVErI.js";import"./Symbols-C7hxtaPN.js";import"./symbol-T9dmNZU2.js";import"./ErrorBarContext-DTXVhoWv.js";import"./SetGraphicalItem-NA4Iy81E.js";import"./ActiveShapeUtils-TItXN5zQ.js";import"./useEffectiveDataKey-DYBQo0jT.js";import"./CartesianAxis-B843MIDA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-anacnsV1.js";import"./uniqBy-D8NDXk1n.js";import"./iteratee-DGw9VqHE.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
