import{R as r}from"./iframe-BteyQLLi.js";import{R as c}from"./zIndexSlice-KkKnL4AF.js";import{C as d}from"./ComposedChart-BQLPms4-.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-gICPN2Oy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CbVM120X.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BC0Iet69.js";import"./index-NV8ISt1_.js";import"./index-CU3k8B4e.js";import"./RechartsWrapper-BCVUJ1Ld.js";import"./axisSelectors-tZD1Fyiq.js";import"./polarAxisSelectors-B3E7nJYn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnlF9MPc.js";import"./index-D9Ez1F5t.js";import"./index-BNQl_BkX.js";import"./renderedTicksSlice-Ct3kA9Qg.js";import"./index-YGGrwK1E.js";import"./fillDefinitions-CIZnlsdk.js";import"./CartesianChart-DYNP8xwX.js";import"./chartDataContext-CSE6SNDv.js";import"./CategoricalChart-DfH_srEx.js";import"./getRadiusAndStrokeWidthFromDot-BaDWOdjl.js";import"./Layer-DXDxu31H.js";import"./dataEntryStyles-BLtxkzVI.js";import"./Label-5uPbcXt-.js";import"./Text-iIQ8Wuz4.js";import"./ZIndexLayer-Bn2Wo9Nw.js";import"./ActivePoints-DaztyPz_.js";import"./Dot-C2HTeGKo.js";import"./types-By-Hwpik.js";import"./activeStyles-wYrn7Ry-.js";import"./useAnimationId-dPNz-GFJ.js";import"./Symbols-B46MYTU-.js";import"./symbol-jJ_GinOz.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-FW-A9RqM.js";import"./ActiveShapeUtils-CH6Io4qj.js";import"./Curve-CowvgeZo.js";import"./step-DUam-rx5.js";import"./useEffectiveDataKey-clWi7gnw.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
