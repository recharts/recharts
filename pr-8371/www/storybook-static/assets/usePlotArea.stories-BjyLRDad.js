import{R as t}from"./iframe-u1xCTAW2.js";import{z as a}from"./RechartsWrapper-DwrQi-1d.js";import{R as p}from"./zIndexSlice-BuBApvkl.js";import{C as n}from"./ComposedChart-DADK0PYi.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DSPBC2pl.js";import{X as l}from"./XAxis-DtuVrTc_.js";import{Y as h}from"./YAxis-DONpnTyB.js";import{L as c}from"./Legend-DdVHOK-k.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cw7JMETi.js";import"./get-cmkoey9f.js";import"./axisSelectors-Bp7MKrku.js";import"./redux-toolkit.esm-BgVjGbC9.js";import"./index-Cg0cU_uw.js";import"./index-C6DwbUyl.js";import"./polarAxisSelectors-DPnnWi84.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BOsEBQmo.js";import"./index-RzvIT3DF.js";import"./index-92KwmuRc.js";import"./renderedTicksSlice-CsT9hj6E.js";import"./index-BGvo_Mkz.js";import"./fillDefinitions-qbJJd4kg.js";import"./CartesianChart-B-KwrFm1.js";import"./chartDataContext-ClF65Mmp.js";import"./CategoricalChart-y76Q3jeo.js";import"./getRadiusAndStrokeWidthFromDot-Do0we-vZ.js";import"./Layer-CaQKJFkG.js";import"./Curve-B8qUWD5P.js";import"./types-CUKKA6L7.js";import"./step-DWKfUSYT.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BKu6fE8y.js";import"./dataEntryStyles-WstE-dSO.js";import"./Label-CxV6AjGt.js";import"./Text-CWLns9Dt.js";import"./ZIndexLayer-Do12BoKr.js";import"./ActivePoints-DIy9IpG7.js";import"./Dot-0eUAQZVH.js";import"./activeStyles-in0opgbm.js";import"./useAnimationId-BTQzrLH6.js";import"./Symbols-sMIlV0cB.js";import"./symbol-Bk6FPoQI.js";import"./ErrorBarContext-Cy665MFW.js";import"./SetGraphicalItem-BbxXO6a3.js";import"./ActiveShapeUtils-R88qMPyv.js";import"./useEffectiveDataKey-DL1rIyOy.js";import"./CartesianAxis-Mj97baEt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DwxYRAl6.js";import"./uniqBy-C7tCd9PP.js";import"./iteratee-QhEAgeIw.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
