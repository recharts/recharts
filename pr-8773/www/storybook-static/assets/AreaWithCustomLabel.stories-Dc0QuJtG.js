import{R as r}from"./iframe-D0D_iXrS.js";import{R as c}from"./zIndexSlice-SMQN55OD.js";import{C as d}from"./ComposedChart-CjbgAr5q.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Ckwc7P_h.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CKlO2VEc.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-3ToEqKFE.js";import"./index-DqRTOHdo.js";import"./index-GSxUjyjS.js";import"./RechartsWrapper-C9zTm-SW.js";import"./axisSelectors-D5XIpYut.js";import"./polarAxisSelectors-BcoSgbmX.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dw1_4_cG.js";import"./index-Ru83-_Ir.js";import"./renderedTicksSlice-zUQq7F1x.js";import"./index-eR-k7jvF.js";import"./fillDefinitions-9B_sE2Tn.js";import"./CartesianChart-Bg4L0j1Z.js";import"./chartDataContext-Cl2_KnRN.js";import"./CategoricalChart-BU6bKDC9.js";import"./useIsDotOffScreen-D94j1s81.js";import"./dataEntryStyles-DFMJTKMj.js";import"./Label-B1jlxjMn.js";import"./Text-BVbEtUWW.js";import"./ZIndexLayer-BPFqDWvH.js";import"./Layer-BxmFr4ho.js";import"./ActivePoints-BOte6N28.js";import"./Dot-BhUlBK7R.js";import"./types-DrDA_eMh.js";import"./Symbols-T_21Eg6I.js";import"./symbol-DaN6_Eu0.js";import"./path-BBMZd4YL.js";import"./activeStyles-wGF8E_aH.js";import"./useAnimationId-BMtuM1n8.js";import"./SetGraphicalItem-CRCrbdmo.js";import"./ActiveShapeUtils-Dr098AZ2.js";import"./Curve-ChCoE1EN.js";import"./step-DvENTGRF.js";import"./useEffectiveDataKey-2w_7o8wM.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
