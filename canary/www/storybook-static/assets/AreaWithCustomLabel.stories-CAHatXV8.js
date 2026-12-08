import{R as r}from"./iframe-DZINKfPY.js";import{R as c}from"./zIndexSlice-CFaVavg0.js";import{C as d}from"./ComposedChart-BdIEGLkQ.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DAOqRWe4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-x2m14igr.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-s_TalxOt.js";import"./index-Qs4YxE0o.js";import"./index-Df4IvVd9.js";import"./RechartsWrapper-BUR_mbAO.js";import"./axisSelectors-BH6mfSLi.js";import"./polarAxisSelectors-BnZAt-6F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D0TIAMDo.js";import"./index-fvwtUHQH.js";import"./renderedTicksSlice-kaiLoZE8.js";import"./index-CHouF2X6.js";import"./fillDefinitions-BVZWrUf4.js";import"./CartesianChart-CIwHkm9F.js";import"./chartDataContext-DRlG8uud.js";import"./CategoricalChart-BDXGPVLM.js";import"./getRadiusAndStrokeWidthFromDot-X59xC1xQ.js";import"./Layer-CfD2Veag.js";import"./dataEntryStyles-sPy5urH7.js";import"./Label-BeKYLepr.js";import"./Text-D5gzQGih.js";import"./ZIndexLayer-BiHjJTQe.js";import"./ActivePoints-C3wInPU8.js";import"./Dot-I8h6-HFA.js";import"./types-D1Qu4GYC.js";import"./activeStyles-5_EzUruF.js";import"./useAnimationId-CoFmrZej.js";import"./Symbols-B2FvqL9D.js";import"./symbol-fpNLalrN.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DbD8APbb.js";import"./ActiveShapeUtils-Bb8xpV0p.js";import"./Curve-C4eU2pjP.js";import"./step-DJZztBOO.js";import"./useZoomAwareAnimation-D_1YHVO0.js";import"./useEffectiveDataKey-CsRoPRzI.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
