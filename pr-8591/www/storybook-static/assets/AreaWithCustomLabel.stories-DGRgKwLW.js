import{R as r}from"./iframe-C7OksGVC.js";import{R as c}from"./zIndexSlice-CiL0sSmV.js";import{C as d}from"./ComposedChart-Dh3PEaL8.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-xk8rz5ll.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CXkZUbLH.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B07V3gAV.js";import"./index-RlnYUDMJ.js";import"./index-A1YsO_AI.js";import"./RechartsWrapper-F3Ay88qj.js";import"./axisSelectors-Cg_M-QDm.js";import"./polarAxisSelectors-9ecwrGTV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D-PAThIN.js";import"./index-Bd6pWoWy.js";import"./renderedTicksSlice-Cfv_RqJd.js";import"./index-CKJVaGKM.js";import"./fillDefinitions-Bz_5fqfQ.js";import"./CartesianChart-8MxDWDzk.js";import"./chartDataContext-CcfvLoA1.js";import"./CategoricalChart-CYF0DSwS.js";import"./getRadiusAndStrokeWidthFromDot-BzhGp7AM.js";import"./Layer-CYAIr57f.js";import"./dataEntryStyles-D3tRXXI2.js";import"./Label-CCs-Gsvr.js";import"./Text-BDYnsBmv.js";import"./ZIndexLayer-Ci1i8Z75.js";import"./ActivePoints-BDspAW0V.js";import"./Dot-NKJpqPVc.js";import"./types-BVDByU0-.js";import"./activeStyles-DGz2MfSk.js";import"./useAnimationId-sdtlKdnD.js";import"./Symbols-BgggDR45.js";import"./symbol-XGrI5WXs.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-B-3xM5bo.js";import"./ActiveShapeUtils-CYCA7Czk.js";import"./Curve-R6XxYHcy.js";import"./step-BCTc_6uh.js";import"./useEffectiveDataKey-BdM8sPjI.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
