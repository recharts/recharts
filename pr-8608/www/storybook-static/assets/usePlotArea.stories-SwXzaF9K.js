import{R as t}from"./iframe-B-uF-wJx.js";import{x as a}from"./RechartsWrapper-DcXV51UA.js";import{R as p}from"./zIndexSlice-BEpRwGy4.js";import{C as n}from"./ComposedChart-CyGiR2dA.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-ButQSfv2.js";import{X as l}from"./XAxis-Cu_Xva_M.js";import{Y as h}from"./YAxis-BtPoWC3U.js";import{L as c}from"./Legend-C0yZPfjk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Czughh5j.js";import"./get-DkFe6FfX.js";import"./axisSelectors-R98-G32A.js";import"./redux-toolkit.esm-BTnKKgoa.js";import"./index-BilgLi2K.js";import"./index-CLxsFS5W.js";import"./polarAxisSelectors-BM37Ha8E.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CY0Kt1Ei.js";import"./index-ClD3C6Me.js";import"./renderedTicksSlice-CRcD_9Kk.js";import"./index-BXP4hkV0.js";import"./fillDefinitions-DinXLPXi.js";import"./CartesianChart-DG_VhSij.js";import"./chartDataContext-BSMA2TOA.js";import"./CategoricalChart-D8GbXIGz.js";import"./getRadiusAndStrokeWidthFromDot-mXuw_oE7.js";import"./Layer-gwH-5kN2.js";import"./Curve-3Sdhq4cl.js";import"./types-BkQw3Fdx.js";import"./step-DtjYkQof.js";import"./path-BBMZd4YL.js";import"./useAnimationId-0L3ZWOVW.js";import"./dataEntryStyles-BjyICNiQ.js";import"./Label-2MAp4-QO.js";import"./Text-Dm286XJw.js";import"./ZIndexLayer-D_65TuzC.js";import"./ActivePoints-DWKC8spC.js";import"./Dot-CQCjlsiE.js";import"./activeStyles-m18c-ocS.js";import"./Symbols-Cxt4iHYR.js";import"./symbol-Bqs9bgPy.js";import"./ErrorBarContext-D6C8IQDU.js";import"./SetGraphicalItem-R4NfKKel.js";import"./ActiveShapeUtils-D0d5oSyD.js";import"./useEffectiveDataKey-B5oGExmp.js";import"./CartesianAxis-BR8KsJ_m.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ct as __namedExportsOrder,ht as default};
