import{R as r}from"./iframe-BV3uPq3Z.js";import{R as c}from"./zIndexSlice-DOGfxn9T.js";import{C as d}from"./ComposedChart-D6pAJoYh.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DmHnmbBn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-1RM_cW0V.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-NLEvpZ5x.js";import"./index-Ch6ycLiO.js";import"./index-fewoIw0k.js";import"./RechartsWrapper-DdufEpzM.js";import"./axisSelectors-BlaCygCG.js";import"./polarAxisSelectors-DCU15e9B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BrHYtsGv.js";import"./index-D6OiTUF4.js";import"./index-BR_xgLs4.js";import"./renderedTicksSlice-DPJscTdZ.js";import"./index-q-WPP4U6.js";import"./fillDefinitions-DM11dGE_.js";import"./CartesianChart-DvW27bXR.js";import"./chartDataContext-DwguIrad.js";import"./CategoricalChart-BF4nUuRe.js";import"./getRadiusAndStrokeWidthFromDot-CavP3Uii.js";import"./Layer-v8FGsGER.js";import"./dataEntryStyles-BqnDYU2f.js";import"./Label-Bcq65vzu.js";import"./Text-CYeMfyDS.js";import"./ZIndexLayer-D6SPdl2O.js";import"./ActivePoints-QL5PLtHp.js";import"./Dot-CvBtiTF2.js";import"./types-NsiM-6Or.js";import"./activeStyles-BvqS5Nop.js";import"./useAnimationId-fyBAxvoZ.js";import"./Symbols-3xEX52FK.js";import"./symbol-DDfQQwEI.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-brin6YPv.js";import"./ActiveShapeUtils-rQVSMS5d.js";import"./Curve-BU66ntO1.js";import"./step-DE_Gk9il.js";import"./useZoomAwareAnimation-BWn6OreW.js";import"./useEffectiveDataKey-CL8f3Iug.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,pt as __namedExportsOrder,at as default};
