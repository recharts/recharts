import{R as r}from"./iframe-_oN8qlaB.js";import{R as c}from"./zIndexSlice-LAgLZdiR.js";import{C as d}from"./ComposedChart-Cap1zUfG.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-kJSyqNcc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DocPyE7Q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CwZe3eP1.js";import"./index-b23Wh1EV.js";import"./index-0gpxMmIP.js";import"./RechartsWrapper-DT2oHoSx.js";import"./axisSelectors-CLEpDDXY.js";import"./polarAxisSelectors-BPAvvJzR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cr7xkzwZ.js";import"./index-CW_ENX0d.js";import"./renderedTicksSlice-B3Zxu1sT.js";import"./index-BVSr5jNx.js";import"./fillDefinitions-DkeiImhb.js";import"./CartesianChart-CJOENLQc.js";import"./chartDataContext-HwIfxLnI.js";import"./CategoricalChart-BT2t0eFf.js";import"./getMaxDotSize-CeDcLJgh.js";import"./dataEntryStyles-DgLzIJCz.js";import"./Label-BVTTU7QA.js";import"./Text-CakVWRzC.js";import"./ZIndexLayer-CY1z7_7O.js";import"./Layer-CIBOJv0k.js";import"./ActivePoints-BIYLXNHh.js";import"./Dot-BPdSwiz_.js";import"./types-DFuaj5TJ.js";import"./Symbols-Bvjy6RRl.js";import"./symbol-JpOCX-wa.js";import"./path-BBMZd4YL.js";import"./activeStyles-BSYtPPK3.js";import"./useAnimationId-DjQ-Y_M9.js";import"./SetGraphicalItem-CGbnwWOp.js";import"./ActiveShapeUtils-DarHKRA6.js";import"./Curve-BhaN-skt.js";import"./step-DH6x52OP.js";import"./useEffectiveDataKey-G-UwKv1Q.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
