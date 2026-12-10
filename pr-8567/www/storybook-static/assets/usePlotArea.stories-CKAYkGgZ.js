import{R as t}from"./iframe-oNmM-53W.js";import{x as a}from"./RechartsWrapper-CtpKzvWd.js";import{R as p}from"./zIndexSlice-CkBSb8D6.js";import{C as n}from"./ComposedChart-BlAvKu1m.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BRL_WgcT.js";import{X as l}from"./XAxis-DJeCVvM1.js";import{Y as h}from"./YAxis-C_kGO-tO.js";import{L as c}from"./Legend-BgED7H4y.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CdOEG0B8.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DdmP9FAk.js";import"./redux-toolkit.esm-DTdDgsXo.js";import"./index-DWVT5TUk.js";import"./index-Bbn-fQIE.js";import"./polarAxisSelectors-COT5qunJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-JOyJnM2M.js";import"./index-AB-WhSIk.js";import"./renderedTicksSlice-CJCtjk0y.js";import"./index-D9euYToe.js";import"./fillDefinitions-BOjeUXRf.js";import"./CartesianChart-B7espF8B.js";import"./chartDataContext-Cb_EyGaI.js";import"./CategoricalChart-DyxC2e_O.js";import"./getRadiusAndStrokeWidthFromDot-BA6g2EF3.js";import"./Layer-Cvu2YcsP.js";import"./Curve-DhS3xSQF.js";import"./types-BZh8jxlK.js";import"./step-DN44I0NL.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CqITdkeR.js";import"./dataEntryStyles-D0Kby7Bt.js";import"./Label-AmC0xs2v.js";import"./Text-o_6iJ_6E.js";import"./ZIndexLayer-FFywd3yM.js";import"./ActivePoints-C96JVGjF.js";import"./Dot-B9owlaOM.js";import"./activeStyles-dnqImqsE.js";import"./Symbols-BqCPxzZC.js";import"./symbol-DAul6ecX.js";import"./ErrorBarContext-RNpgnVOM.js";import"./SetGraphicalItem-CyNXu8YZ.js";import"./ActiveShapeUtils-CwVgL7fW.js";import"./useEffectiveDataKey-Bw-1fs6Q.js";import"./CartesianAxis-LGmcbH5M.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
