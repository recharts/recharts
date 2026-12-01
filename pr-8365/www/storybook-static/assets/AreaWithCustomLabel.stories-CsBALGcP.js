import{R as r}from"./iframe-CQCHoacD.js";import{R as c}from"./zIndexSlice-C-r1f8hb.js";import{C as d}from"./ComposedChart-OVQl0xRT.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DJbsNCCa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmoRpUpZ.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-S8AQYZmv.js";import"./index-CW-gH5Wa.js";import"./index-DGDDvMP8.js";import"./RechartsWrapper-DElUt5IE.js";import"./axisSelectors-D9k1x4sg.js";import"./polarAxisSelectors-B0AXIJ6u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D7Qfm4RK.js";import"./index-BUCsJgGW.js";import"./index-CdiV6UXg.js";import"./renderedTicksSlice-CXuMLIvN.js";import"./index-BeE2t3Yk.js";import"./fillDefinitions-DGdw97In.js";import"./CartesianChart-ZchmToXp.js";import"./chartDataContext-OOpMCpAM.js";import"./CategoricalChart-CvMlSYiB.js";import"./getRadiusAndStrokeWidthFromDot-lWSY-45V.js";import"./Layer-BcLgp8Sh.js";import"./dataEntryStyles-DSZ9Z7ue.js";import"./Label-FdL-laeu.js";import"./Text-CdezWe5P.js";import"./ZIndexLayer-DVFmYNIi.js";import"./ActivePoints-CIyyD-dw.js";import"./Dot-Ce6W6_qU.js";import"./types-D4215Agn.js";import"./activeStyles-C_e0Gb3b.js";import"./useAnimationId-DWBksYm2.js";import"./Symbols-Bj1yyiju.js";import"./symbol-G5Jil8xH.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CIN6vzMJ.js";import"./ActiveShapeUtils-CQ-SPu-i.js";import"./Curve-1NQk-pox.js";import"./step-BRpXnKya.js";import"./useZoomAwareAnimation-LUavkYXb.js";import"./useEffectiveDataKey-CUeWlh9m.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
