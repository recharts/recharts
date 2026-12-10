import{R as t}from"./iframe-CHQYOZhB.js";import{x as a}from"./RechartsWrapper-DDSrr1to.js";import{R as p}from"./zIndexSlice-DYwvyUJ9.js";import{C as n}from"./ComposedChart-D5L8LTXn.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-C4yfPcGy.js";import{X as l}from"./XAxis-BEL3RkR5.js";import{Y as h}from"./YAxis-fJ1IrP1r.js";import{L as c}from"./Legend-WN_qrLAT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BSAmY9P5.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DiUNeKBY.js";import"./redux-toolkit.esm-DQ1BRsQ8.js";import"./index-C5RyAP1m.js";import"./index-_AC1cgI0.js";import"./polarAxisSelectors-CZWMlBbD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-a_EfKxQc.js";import"./index-D5V4FQqy.js";import"./renderedTicksSlice-DwqehTJc.js";import"./index-BP0MHMpF.js";import"./fillDefinitions-w-nhoJ-g.js";import"./CartesianChart-DrFfOh32.js";import"./chartDataContext-CNw7zgIn.js";import"./CategoricalChart-C0XhcWcE.js";import"./getRadiusAndStrokeWidthFromDot-BYy_jeEk.js";import"./Layer-BLrcE7t7.js";import"./Curve-BnuVu8BJ.js";import"./types-DUHJoVvR.js";import"./step-BIWBC6-w.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DGkpPcY6.js";import"./dataEntryStyles-B5XmDzV4.js";import"./Label-CcbpBu04.js";import"./Text-C5VEx6IU.js";import"./ZIndexLayer-D7Mr74e8.js";import"./ActivePoints-DCGJgBIS.js";import"./Dot-DuTIlmYi.js";import"./activeStyles-B2oUy4HP.js";import"./Symbols-BoLUGCZd.js";import"./symbol-ASjWEMxh.js";import"./ErrorBarContext-9sxaDoXt.js";import"./SetGraphicalItem-C6YiEFyx.js";import"./ActiveShapeUtils-DcroZtMY.js";import"./useEffectiveDataKey-Cl-pRJ7R.js";import"./CartesianAxis-D_jCvz0S.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
