import{R as t}from"./iframe-CmRgD399.js";import{z as a}from"./RechartsWrapper-WdjS1FFC.js";import{R as p}from"./zIndexSlice-B73vcrtS.js";import{C as n}from"./ComposedChart-DLMcvBUm.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-pOkB8uac.js";import{X as l}from"./XAxis-CUkCn6uc.js";import{Y as h}from"./YAxis-DwKs3EIb.js";import{L as c}from"./Legend-CmUd5jxc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ct4ZhpZg.js";import"./get-CjriyByo.js";import"./axisSelectors-CVBh2ZmV.js";import"./redux-toolkit.esm-cD3C730f.js";import"./index-CFiqg9VJ.js";import"./index-COoev-mg.js";import"./polarAxisSelectors-DUkB9GQe.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-De9mOPKj.js";import"./index-zr-0PG8C.js";import"./index-N8UVGYoE.js";import"./renderedTicksSlice-C3u-RNM3.js";import"./index-LCIhVhqK.js";import"./fillDefinitions-WuGUMZHg.js";import"./CartesianChart-BAfIxIM3.js";import"./chartDataContext-6ETsal6o.js";import"./CategoricalChart-D8bq8NZe.js";import"./getRadiusAndStrokeWidthFromDot-t0NfrwOw.js";import"./Layer-Chg0BFk_.js";import"./Curve-CNwmlEG1.js";import"./types-DIYavr-a.js";import"./step-BiMt83dw.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-KMBfCxyP.js";import"./Label-C47qwOUR.js";import"./Text-DPcL0PwZ.js";import"./ZIndexLayer-CcRFu1CL.js";import"./ActivePoints-EixdLZT_.js";import"./Dot-BIEdy3s5.js";import"./activeStyles-DILV6qON.js";import"./useAnimationId-8c3c4Ew8.js";import"./Symbols-BogCKT-f.js";import"./symbol-CceCFxYL.js";import"./ErrorBarContext-B9eXcttM.js";import"./SetGraphicalItem-CqXo-M5K.js";import"./ActiveShapeUtils-BwA1f0yg.js";import"./useEffectiveDataKey-CCx2eMth.js";import"./CartesianAxis-DVV5YGNZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-Bwps61Y2.js";import"./uniqBy-C11OQ2Ve.js";import"./iteratee-CpQpX6CF.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
