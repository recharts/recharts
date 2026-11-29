import{R as r}from"./iframe-bB0cDTBL.js";import{R as c}from"./zIndexSlice-DqbCFDXz.js";import{C as d}from"./ComposedChart-ChizXbWF.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DqfKmXRS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DoG-0kKT.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DhncJqI1.js";import"./index-CHO8p4-G.js";import"./index-CWtCAmdX.js";import"./RechartsWrapper-DKF0IyS0.js";import"./axisSelectors-DAJSnSeY.js";import"./polarAxisSelectors-C2Grm3A1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DuzC7WEz.js";import"./index-B2eoqpMC.js";import"./index-D8txxe3A.js";import"./renderedTicksSlice-BECU31Wn.js";import"./index-BPvqFQtx.js";import"./fillDefinitions-DmEKbtFd.js";import"./CartesianChart-EQ03atCx.js";import"./chartDataContext-v2ZKgwDn.js";import"./CategoricalChart-BPcSteSz.js";import"./getRadiusAndStrokeWidthFromDot-CZ0mE4Rp.js";import"./Layer-DcmsiV0T.js";import"./dataEntryStyles-B5TcromY.js";import"./Label-CxyjnMJs.js";import"./Text-VDNWFpGD.js";import"./ZIndexLayer-vJw3oKKK.js";import"./ActivePoints-C2sG0br_.js";import"./Dot-C22xynF5.js";import"./types-2sSXk3IX.js";import"./activeStyles-DTgxlq63.js";import"./useAnimationId-ByOqcYdd.js";import"./Symbols-Bmuy6sQw.js";import"./symbol-DJVxO0G5.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-D8saqWML.js";import"./ActiveShapeUtils-BlQiRRa5.js";import"./Curve-BbwucfUY.js";import"./step-C2YdJwIy.js";import"./useEffectiveDataKey-B4n_7t5x.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,mt as __namedExportsOrder,at as default};
