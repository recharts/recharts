import{R as t}from"./iframe--UuyRERj.js";import{x as a}from"./RechartsWrapper-D5rdYYeG.js";import{R as p}from"./zIndexSlice-B5n7GjQ-.js";import{C as n}from"./ComposedChart-Do3uc3kR.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DmHUcpWm.js";import{X as l}from"./XAxis-DFbZo59S.js";import{Y as h}from"./YAxis-D9Z4KRKb.js";import{L as c}from"./Legend-DH9gfrjf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CbucHmTZ.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CtRXKw0L.js";import"./redux-toolkit.esm-BOZ4Wwfx.js";import"./index-BHU3mp2Z.js";import"./index-D5U73YV_.js";import"./polarAxisSelectors-CvKBFLic.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CnA5D13D.js";import"./index-C6sD-Z8z.js";import"./renderedTicksSlice-CoQvOnOx.js";import"./index-Bh-D7Ol0.js";import"./fillDefinitions-66E_OzaM.js";import"./CartesianChart-DZcyOivp.js";import"./chartDataContext-B73dBLeh.js";import"./CategoricalChart-D0rty2h-.js";import"./getRadiusAndStrokeWidthFromDot-CDoTOIkr.js";import"./Layer-BZn3XUZm.js";import"./Curve-CEROmeTv.js";import"./types-B9590-h_.js";import"./step-Bit9X0qo.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DXNvmcM1.js";import"./dataEntryStyles-DC99ItmK.js";import"./Label-D0d-GNkI.js";import"./Text-CIQ7w_ge.js";import"./ZIndexLayer-D3kvkm1s.js";import"./ActivePoints-D80NdqEr.js";import"./Dot-uqYrhB04.js";import"./activeStyles-DbNOpgUx.js";import"./Symbols-DurbBfCE.js";import"./symbol-VdMZWKfM.js";import"./ErrorBarContext-CIf-x85_.js";import"./SetGraphicalItem-BLJpGRph.js";import"./ActiveShapeUtils-C72gh34d.js";import"./useEffectiveDataKey-BiW6GRzU.js";import"./CartesianAxis-Bkzglt8X.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
