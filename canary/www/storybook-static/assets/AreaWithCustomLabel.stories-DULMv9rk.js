import{R as r}from"./iframe-DPZ7261C.js";import{R as c}from"./zIndexSlice-ClFFxSep.js";import{C as d}from"./ComposedChart-DuBLGpjy.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-I4WS2_Vn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BOEiL9p7.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm--FsaCbQU.js";import"./index-CT0T4gGu.js";import"./index-BCqedBB7.js";import"./RechartsWrapper-IMUyoUwK.js";import"./axisSelectors-BQFU3JT-.js";import"./polarAxisSelectors-Cqh-s8Iu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-WUUfLezB.js";import"./index-GE5QqDRN.js";import"./index-BisMcsd8.js";import"./renderedTicksSlice-D5JQ6VCZ.js";import"./index-CmBUTU9N.js";import"./fillDefinitions-Dd2L0aeX.js";import"./CartesianChart-Bi0rwh2F.js";import"./chartDataContext-DDwGmNwY.js";import"./CategoricalChart-B9BbZpj4.js";import"./getRadiusAndStrokeWidthFromDot-w9Tv3oRj.js";import"./Layer-CXWtDzVy.js";import"./dataEntryStyles-Cgw3cHkN.js";import"./Label-BatKWQrk.js";import"./Text-Btx8V-bM.js";import"./ZIndexLayer-zor8vGua.js";import"./ActivePoints-COg1rymg.js";import"./Dot-DrclzESb.js";import"./types-D3v6C0vl.js";import"./activeStyles-Cn-22yhV.js";import"./useAnimationId-CQOQthIh.js";import"./Symbols-MDDijgHC.js";import"./symbol-D2mk9cTO.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DQWw8R5Y.js";import"./ActiveShapeUtils-BfwQrST3.js";import"./Curve-B1-h177o.js";import"./step-jECMUAh0.js";import"./useEffectiveDataKey-BDd8J9w0.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
