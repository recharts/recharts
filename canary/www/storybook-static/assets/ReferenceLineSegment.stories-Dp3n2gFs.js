import{R as e}from"./iframe-bB0cDTBL.js";import{R as i}from"./zIndexSlice-DqbCFDXz.js";import{C as n}from"./ComposedChart-ChizXbWF.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DLPKlY2y.js";import{X as s}from"./XAxis-Dl1ifIq_.js";import{Y as c}from"./YAxis-CsyQIgoD.js";import{L as d}from"./Line-DECmdK1-.js";import{R as g}from"./ReferenceLine-CASt2cRP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DoG-0kKT.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DhncJqI1.js";import"./index-CHO8p4-G.js";import"./index-CWtCAmdX.js";import"./RechartsWrapper-DKF0IyS0.js";import"./axisSelectors-DAJSnSeY.js";import"./polarAxisSelectors-C2Grm3A1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DuzC7WEz.js";import"./index-B2eoqpMC.js";import"./index-D8txxe3A.js";import"./renderedTicksSlice-BECU31Wn.js";import"./index-BPvqFQtx.js";import"./fillDefinitions-DmEKbtFd.js";import"./CartesianChart-EQ03atCx.js";import"./chartDataContext-v2ZKgwDn.js";import"./CategoricalChart-BPcSteSz.js";import"./CartesianAxis-VLF3XgcJ.js";import"./Layer-DcmsiV0T.js";import"./Text-VDNWFpGD.js";import"./ZIndexLayer-vJw3oKKK.js";import"./Label-CxyjnMJs.js";import"./types-2sSXk3IX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-CZ0mE4Rp.js";import"./Curve-BbwucfUY.js";import"./step-C2YdJwIy.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-B5TcromY.js";import"./ActivePoints-C2sG0br_.js";import"./Dot-C22xynF5.js";import"./activeStyles-DTgxlq63.js";import"./useAnimationId-ByOqcYdd.js";import"./Symbols-Bmuy6sQw.js";import"./symbol-DJVxO0G5.js";import"./ErrorBarContext-hRXcl-UW.js";import"./SetGraphicalItem-D8saqWML.js";import"./ActiveShapeUtils-BlQiRRa5.js";import"./useEffectiveDataKey-B4n_7t5x.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,ge as __namedExportsOrder,de as default};
