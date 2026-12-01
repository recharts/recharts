import{R as t}from"./iframe-_edrTKo7.js";import{z as a}from"./RechartsWrapper-CWOoipnq.js";import{R as p}from"./zIndexSlice-CY3VzQSB.js";import{C as n}from"./ComposedChart-YTq9XGV_.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Ds9T5NA9.js";import{X as l}from"./XAxis-BzyJJJcB.js";import{Y as h}from"./YAxis-DevdFCaj.js";import{L as c}from"./Legend-9U1zvKcb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D5wU5R1X.js";import"./get-CjriyByo.js";import"./axisSelectors-hL14Rc6a.js";import"./redux-toolkit.esm-DG8fPjoI.js";import"./index-CzOP-yrG.js";import"./index-SVtwDsGa.js";import"./polarAxisSelectors-DX0nC5Da.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CUcZ0OFm.js";import"./index-BiI984_a.js";import"./index-BSkVJan1.js";import"./renderedTicksSlice-Bgkkj0Eo.js";import"./index-DH32WBOU.js";import"./fillDefinitions-CqZrwjM2.js";import"./CartesianChart-BhARzeBg.js";import"./chartDataContext-DkP3BqKL.js";import"./CategoricalChart-V8psX928.js";import"./getRadiusAndStrokeWidthFromDot-Bfcsa0tj.js";import"./Layer-DjLdTxe5.js";import"./Curve-B9ZkGiZ2.js";import"./types-CmeI-AS8.js";import"./step-F0oGY-UO.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Bdzhhwkz.js";import"./Label-C3gg6IX0.js";import"./Text-BVXPpqb-.js";import"./ZIndexLayer-DrZ_hTPq.js";import"./ActivePoints-R3dw3pQw.js";import"./Dot-DwvdcTfe.js";import"./activeStyles-gBpV9a92.js";import"./useAnimationId-BKW7o6wV.js";import"./Symbols-C0J6xNmi.js";import"./symbol-D2i6Ibgb.js";import"./ErrorBarContext-QQ7M9WvC.js";import"./SetGraphicalItem-DwS6UZko.js";import"./ActiveShapeUtils-BkFKfXEe.js";import"./useEffectiveDataKey-AoLjMwr0.js";import"./CartesianAxis-DdUgF-Fs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-DWhMk_2z.js";import"./uniqBy-B7qa-xJ6.js";import"./iteratee-lgyAkCig.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
