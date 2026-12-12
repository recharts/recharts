import{R as t}from"./iframe-Cl8ahVzh.js";import{x as a}from"./RechartsWrapper-DrOP0iCy.js";import{R as p}from"./zIndexSlice-wGXXZMhr.js";import{C as n}from"./ComposedChart-Sd6BEIwc.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CziizZg0.js";import{X as l}from"./XAxis-BBLH4e-N.js";import{Y as h}from"./YAxis-Bq1BCDR5.js";import{L as c}from"./Legend-Dp4TyoM2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dtt17sD1.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BVR3MIK4.js";import"./redux-toolkit.esm-DQmn9LHK.js";import"./index-0XSO-96B.js";import"./index-CuAgs42p.js";import"./polarAxisSelectors-D4evIT1j.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BZ0ysW9p.js";import"./index-J29_SwE5.js";import"./renderedTicksSlice-CNK9q0dq.js";import"./index-BI9YfXo3.js";import"./fillDefinitions-CozX01Ls.js";import"./CartesianChart-F1XMJloG.js";import"./chartDataContext-sSAGHY-O.js";import"./CategoricalChart-nyx6s0D7.js";import"./getRadiusAndStrokeWidthFromDot-BmMUmE9H.js";import"./Layer-BdKtCQBN.js";import"./Curve-CkNahZfS.js";import"./types-Cv2Rthn_.js";import"./step-CKCVYll_.js";import"./path-BBMZd4YL.js";import"./useAnimationId-kw2uBcLp.js";import"./dataEntryStyles-DXlfGFQS.js";import"./Label-CWVszOgI.js";import"./Text-Ne_6Fc6s.js";import"./ZIndexLayer-CSqe0lxP.js";import"./ActivePoints--70uDyfw.js";import"./Dot-BIxnMTSP.js";import"./activeStyles-DP6MNN7L.js";import"./Symbols-CytBByR4.js";import"./symbol-CjskKX_U.js";import"./ErrorBarContext-BCBEkvtq.js";import"./SetGraphicalItem-IxpxssEk.js";import"./ActiveShapeUtils-B0NxzrzT.js";import"./useEffectiveDataKey-BBlWQMLo.js";import"./CartesianAxis-B6aMLmTU.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
