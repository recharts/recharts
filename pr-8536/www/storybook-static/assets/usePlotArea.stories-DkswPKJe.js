import{R as t}from"./iframe-SI6OK17z.js";import{x as a}from"./RechartsWrapper-DyLoLkfd.js";import{R as p}from"./zIndexSlice-C5vO6j7h.js";import{C as n}from"./ComposedChart-Dh4URUYs.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BvFQIKYs.js";import{X as l}from"./XAxis-CdUkcYh_.js";import{Y as h}from"./YAxis-B7AoDd9I.js";import{L as c}from"./Legend-NnVlUdBS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8EImc53.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CIVBtSZt.js";import"./redux-toolkit.esm-bLurMUnR.js";import"./index-CiIRfRMm.js";import"./index-BPcUfEAH.js";import"./polarAxisSelectors-H3IMkFGw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BQh87tu9.js";import"./index-B-4tcktX.js";import"./renderedTicksSlice-DBuKAXq9.js";import"./index-BeOmOFAh.js";import"./fillDefinitions-xqiiluf-.js";import"./CartesianChart-BWzL4vE_.js";import"./chartDataContext-D6zySURf.js";import"./CategoricalChart-BXfDzHRb.js";import"./getRadiusAndStrokeWidthFromDot-BaSHQYX3.js";import"./Layer-Gn-BqzN7.js";import"./Curve-BUSq0uu9.js";import"./types-Dyn2Ojds.js";import"./step-fBauRzRr.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D_Ffhzqi.js";import"./dataEntryStyles-BDr1e9Zn.js";import"./Label-BSn6NbXE.js";import"./Text-DUndA7Po.js";import"./ZIndexLayer-Mu3s3HEA.js";import"./ActivePoints-PXyogok9.js";import"./Dot-DNEbivSp.js";import"./activeStyles-Dyt8fYor.js";import"./Symbols-BUmrLwIz.js";import"./symbol-BKoYMP0P.js";import"./ErrorBarContext-C6YvrWrX.js";import"./SetGraphicalItem-Bba5jOSH.js";import"./ActiveShapeUtils-BOGsmKiY.js";import"./useEffectiveDataKey-BgpsuqhJ.js";import"./CartesianAxis-DGXUXju5.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
