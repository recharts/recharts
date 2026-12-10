import{R as t}from"./iframe--UuyRERj.js";import{w as p}from"./RechartsWrapper-D5rdYYeG.js";import{R as a}from"./zIndexSlice-B5n7GjQ-.js";import{C as n}from"./ComposedChart-Do3uc3kR.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-DmHUcpWm.js";import{X as d}from"./XAxis-DFbZo59S.js";import{Y as h}from"./YAxis-D9Z4KRKb.js";import{L as g}from"./Legend-DH9gfrjf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CbucHmTZ.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CtRXKw0L.js";import"./redux-toolkit.esm-BOZ4Wwfx.js";import"./index-BHU3mp2Z.js";import"./index-D5U73YV_.js";import"./polarAxisSelectors-CvKBFLic.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CnA5D13D.js";import"./index-C6sD-Z8z.js";import"./renderedTicksSlice-CoQvOnOx.js";import"./index-Bh-D7Ol0.js";import"./fillDefinitions-66E_OzaM.js";import"./CartesianChart-DZcyOivp.js";import"./chartDataContext-B73dBLeh.js";import"./CategoricalChart-D0rty2h-.js";import"./getRadiusAndStrokeWidthFromDot-CDoTOIkr.js";import"./Layer-BZn3XUZm.js";import"./Curve-CEROmeTv.js";import"./types-B9590-h_.js";import"./step-Bit9X0qo.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DXNvmcM1.js";import"./dataEntryStyles-DC99ItmK.js";import"./Label-D0d-GNkI.js";import"./Text-CIQ7w_ge.js";import"./ZIndexLayer-D3kvkm1s.js";import"./ActivePoints-D80NdqEr.js";import"./Dot-uqYrhB04.js";import"./activeStyles-DbNOpgUx.js";import"./Symbols-DurbBfCE.js";import"./symbol-VdMZWKfM.js";import"./ErrorBarContext-CIf-x85_.js";import"./SetGraphicalItem-BLJpGRph.js";import"./ActiveShapeUtils-C72gh34d.js";import"./useEffectiveDataKey-BiW6GRzU.js";import"./CartesianAxis-Bkzglt8X.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/useOffset",component:p,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},r={name:"useOffset",render:e=>t.createElement(a,{width:e.width,height:e.height},t.createElement(n,{data:s,margin:e.margin},t.createElement(f,{dataKey:"pv"}),t.createElement(d,{dataKey:"name"}),t.createElement(h,null),t.createElement(g,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},gt=["UseOffset"];var o,i,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'useOffset',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin}>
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
    }
  }
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{r as UseOffset,gt as __namedExportsOrder,ht as default};
