import{R as r}from"./iframe-BQuQf-_C.js";import{R as c}from"./zIndexSlice-ChFLwOWW.js";import{C as d}from"./ComposedChart-tznHaHnt.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CTMgNU97.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CD9cqm4f.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D-dIouTB.js";import"./index-BBuamjEv.js";import"./index-B3AqEf65.js";import"./RechartsWrapper-CkWuNeSQ.js";import"./axisSelectors-dt6vU28N.js";import"./polarAxisSelectors-BTzcG8Zo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BxBqtnHC.js";import"./index-kLMD1fWd.js";import"./renderedTicksSlice-CMJWSazh.js";import"./index-DuFR1qMU.js";import"./fillDefinitions-_VNbgx2b.js";import"./CartesianChart-D9nUfS4V.js";import"./chartDataContext-BOojKRQS.js";import"./CategoricalChart-olnCsR4b.js";import"./getRadiusAndStrokeWidthFromDot-DX4w6A1a.js";import"./Layer-CQPvILty.js";import"./dataEntryStyles-DH6C5Zp8.js";import"./Label-JYcbHtfC.js";import"./Text-JqyC4B9c.js";import"./ZIndexLayer-CeMqIXzM.js";import"./ActivePoints-BGN-i3hj.js";import"./Dot-B54ka4yk.js";import"./types-RBiYJc71.js";import"./activeStyles-DQop2Xsr.js";import"./useAnimationId-DfcOQyMU.js";import"./Symbols-rMxVZ9BG.js";import"./symbol--gRScv8Z.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-UdljUljB.js";import"./ActiveShapeUtils-CgvgwgL3.js";import"./Curve-SxA7h-6q.js";import"./step-CZYw-xmh.js";import"./useEffectiveDataKey-CdG7Pfmp.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
