import{R as t}from"./iframe-bB0cDTBL.js";import{z as a}from"./RechartsWrapper-DKF0IyS0.js";import{R as p}from"./zIndexSlice-DqbCFDXz.js";import{C as n}from"./ComposedChart-ChizXbWF.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DECmdK1-.js";import{X as l}from"./XAxis-Dl1ifIq_.js";import{Y as h}from"./YAxis-CsyQIgoD.js";import{L as c}from"./Legend-o-l1r3zD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DoG-0kKT.js";import"./get-CjriyByo.js";import"./axisSelectors-DAJSnSeY.js";import"./redux-toolkit.esm-DhncJqI1.js";import"./index-CHO8p4-G.js";import"./index-CWtCAmdX.js";import"./polarAxisSelectors-C2Grm3A1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DuzC7WEz.js";import"./index-B2eoqpMC.js";import"./index-D8txxe3A.js";import"./renderedTicksSlice-BECU31Wn.js";import"./index-BPvqFQtx.js";import"./fillDefinitions-DmEKbtFd.js";import"./CartesianChart-EQ03atCx.js";import"./chartDataContext-v2ZKgwDn.js";import"./CategoricalChart-BPcSteSz.js";import"./getRadiusAndStrokeWidthFromDot-CZ0mE4Rp.js";import"./Layer-DcmsiV0T.js";import"./Curve-BbwucfUY.js";import"./types-2sSXk3IX.js";import"./step-C2YdJwIy.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-B5TcromY.js";import"./Label-CxyjnMJs.js";import"./Text-VDNWFpGD.js";import"./ZIndexLayer-vJw3oKKK.js";import"./ActivePoints-C2sG0br_.js";import"./Dot-C22xynF5.js";import"./activeStyles-DTgxlq63.js";import"./useAnimationId-ByOqcYdd.js";import"./Symbols-Bmuy6sQw.js";import"./symbol-DJVxO0G5.js";import"./ErrorBarContext-hRXcl-UW.js";import"./SetGraphicalItem-D8saqWML.js";import"./ActiveShapeUtils-BlQiRRa5.js";import"./useEffectiveDataKey-B4n_7t5x.js";import"./CartesianAxis-VLF3XgcJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-DhpLyKeb.js";import"./uniqBy-T_eM-QO9.js";import"./iteratee-VEStcReI.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
