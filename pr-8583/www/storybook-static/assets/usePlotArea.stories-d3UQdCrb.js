import{R as t}from"./iframe-BCSeGXH-.js";import{x as a}from"./RechartsWrapper-BzNRmi5s.js";import{R as p}from"./zIndexSlice-BsLI28d2.js";import{C as n}from"./ComposedChart-DZeYvfzz.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-L79Sk7IV.js";import{X as l}from"./XAxis-BAc2fKcs.js";import{Y as h}from"./YAxis-DMNZBjkB.js";import{L as c}from"./Legend-DYB5FF2c.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C1FTWPv8.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BLLpQPwB.js";import"./redux-toolkit.esm-DRCgzMSh.js";import"./index-nJpALAPJ.js";import"./index-CN-7q8K-.js";import"./polarAxisSelectors-CuuXhQkS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bo5YB0HF.js";import"./index-B4pkJZky.js";import"./renderedTicksSlice-BWZ5D3nw.js";import"./index-CsXjfxL8.js";import"./fillDefinitions-EzdXQGaD.js";import"./CartesianChart-CLuV8LN2.js";import"./chartDataContext-BxajOORo.js";import"./CategoricalChart-DVAFXxZT.js";import"./getRadiusAndStrokeWidthFromDot-7vvaAohl.js";import"./Layer-DSQHAp76.js";import"./Curve-en4BisUf.js";import"./types-BhYsPHJf.js";import"./step-CHw4S6Ov.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D6ntiiDx.js";import"./dataEntryStyles-BMQy8YoN.js";import"./Label-BVkLvt1k.js";import"./Text-CAa9_-mN.js";import"./ZIndexLayer-BvtYzSGt.js";import"./ActivePoints-CrzRfpbw.js";import"./Dot-Btum6z-u.js";import"./activeStyles-YJNcFyvu.js";import"./Symbols-BCOCoyME.js";import"./symbol-BC9nP4je.js";import"./ErrorBarContext-lZafSI9S.js";import"./SetGraphicalItem-s-qMPmtE.js";import"./ActiveShapeUtils-B1ky8bse.js";import"./useEffectiveDataKey-DoImFCMH.js";import"./CartesianAxis-QvGKuGSv.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
