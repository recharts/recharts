import{R as t}from"./iframe-De6ixBlQ.js";import{z as a}from"./RechartsWrapper-BGaVVsOx.js";import{R as p}from"./zIndexSlice-CPUpv7mz.js";import{C as n}from"./ComposedChart-Cr-HCLym.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CvdyVzUR.js";import{X as l}from"./XAxis-CuocypRp.js";import{Y as h}from"./YAxis-C6sHfNvN.js";import{L as c}from"./Legend-BRxZHfiv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CxtH85yf.js";import"./get-CjriyByo.js";import"./axisSelectors-CIJ_M7Ag.js";import"./redux-toolkit.esm-C6GANHpM.js";import"./index-a7LkD3TA.js";import"./index-COXk3YXK.js";import"./polarAxisSelectors-DKVk6D_7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-tr8OMB99.js";import"./index-ClmbjtjF.js";import"./index-Ckzvqs9s.js";import"./renderedTicksSlice-B1QMItVY.js";import"./index-BEwZwLoB.js";import"./fillDefinitions-CeYlGS3E.js";import"./CartesianChart-BSKbGFvw.js";import"./chartDataContext-Cks4JwNB.js";import"./CategoricalChart-IrJt1uCU.js";import"./getRadiusAndStrokeWidthFromDot-BsvLm7xT.js";import"./Layer-CXOHQknq.js";import"./Curve-WaAczhUF.js";import"./types-7n56HYB-.js";import"./step-V-WsPLN1.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BUEC4QAa.js";import"./dataEntryStyles-D6fFmwbe.js";import"./Label-CR2EuxdA.js";import"./Text-BNoMOoec.js";import"./ZIndexLayer-B70XrTLG.js";import"./ActivePoints-BgPGY9lH.js";import"./Dot-DvGQ7gao.js";import"./activeStyles-CWYsPoZO.js";import"./useAnimationId-CacLCVJo.js";import"./Symbols-kEG3Znr-.js";import"./symbol-CIjqThw7.js";import"./ErrorBarContext-f7iQY3YH.js";import"./SetGraphicalItem-CZKnDe4J.js";import"./ActiveShapeUtils-BbzGabfA.js";import"./useEffectiveDataKey-Det62Cri.js";import"./CartesianAxis-D3BxLFpk.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-7k8_NsA6.js";import"./uniqBy-DbYN9fc3.js";import"./iteratee-DBHIDl8b.js";import"./isArguments-yB-y1yaH.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
