import{R as r}from"./iframe-BKNwyRz1.js";import{R as c}from"./zIndexSlice-DBCEuj4g.js";import{C as d}from"./ComposedChart-GvOhY8Xn.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DAW7VSJV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BqXEabyw.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BjF9AVep.js";import"./index-D55xDFRp.js";import"./index-CTS12npi.js";import"./RechartsWrapper-CYXZ2H5A.js";import"./axisSelectors-p6opHVsf.js";import"./polarAxisSelectors-C2gMbriF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-7jLS-yAQ.js";import"./index-Bwn5-ZKK.js";import"./index-nC1g_A_K.js";import"./renderedTicksSlice-DFXPQfOi.js";import"./index-NhLAgtPO.js";import"./fillDefinitions-BqF_cGSG.js";import"./CartesianChart-Dd4SZbBn.js";import"./chartDataContext-hGfXx8ib.js";import"./CategoricalChart-DM_u-VM6.js";import"./getRadiusAndStrokeWidthFromDot-ZQyRHtzo.js";import"./Layer-S0rO_c0F.js";import"./dataEntryStyles-B96qHywY.js";import"./Label-C5AhTAAW.js";import"./Text-BXkIwJg5.js";import"./ZIndexLayer-CX6LPgwO.js";import"./ActivePoints-Bm0t3xLm.js";import"./Dot-DnA2uoor.js";import"./types-BBIyyuW7.js";import"./activeStyles-IvZPkK2U.js";import"./useAnimationId-BKnbz0bc.js";import"./Symbols-Dh3uD-g1.js";import"./symbol-DHsdVpe-.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DJ0CX63a.js";import"./ActiveShapeUtils-Df3neebv.js";import"./Curve-Bq8sKjt8.js";import"./step-BRyEjh7S.js";import"./useEffectiveDataKey-C52Ip2_p.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
