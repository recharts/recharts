import{R as r}from"./iframe-CnHBErZP.js";import{R as c}from"./zIndexSlice-D8bRGdqu.js";import{C as d}from"./ComposedChart-BFVGONpH.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-jWPWDVgL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFuZL2FR.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B0TdJgHx.js";import"./index-C0wEowCW.js";import"./index-Igi17d_M.js";import"./RechartsWrapper-BsOIxC0T.js";import"./axisSelectors-CPEkDDl9.js";import"./polarAxisSelectors-CFlGBGns.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BN4FGTtD.js";import"./index-DKAiSXlQ.js";import"./index-ZhcGyP8v.js";import"./renderedTicksSlice-CeoIg3_0.js";import"./index-BE9_dK_V.js";import"./fillDefinitions-D8DiO8sh.js";import"./CartesianChart-Cw7BBLV6.js";import"./chartDataContext-cqu8cDje.js";import"./CategoricalChart-DEovEIRw.js";import"./getRadiusAndStrokeWidthFromDot-DUQWvfBa.js";import"./Layer-gGVSn6_D.js";import"./dataEntryStyles-B80gy-7p.js";import"./Label-DBO28X7V.js";import"./Text-BLVvkBGv.js";import"./ZIndexLayer-B1gQQKU0.js";import"./ActivePoints-COhIGSuA.js";import"./Dot-DqgRkjzF.js";import"./types-DeXIhCLj.js";import"./activeStyles-CdT17Vc2.js";import"./useAnimationId-D7i8gVLi.js";import"./Symbols-aPwTak1X.js";import"./symbol-OLhKE67T.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BLFArc4k.js";import"./ActiveShapeUtils-BglqV0BD.js";import"./Curve-DlR6rGE8.js";import"./step-ByHZyFYS.js";import"./useZoomAwareAnimation-C9mZoGjB.js";import"./useEffectiveDataKey-Br8WJoO1.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
