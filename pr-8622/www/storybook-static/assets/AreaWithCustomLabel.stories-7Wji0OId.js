import{R as r}from"./iframe-C045b97_.js";import{R as c}from"./zIndexSlice-CUGTgTRL.js";import{C as d}from"./ComposedChart-r4Mk1O-U.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-D3QTKZ4G.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2Cw5hPn.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BAf6EHAk.js";import"./index-Co97z7da.js";import"./index-BLdZTOCx.js";import"./RechartsWrapper-BRblSMFy.js";import"./axisSelectors-B1vzaFTB.js";import"./polarAxisSelectors-Cih1s9j3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CB3dQIh5.js";import"./index-BEa3bH68.js";import"./renderedTicksSlice-DFxxuamw.js";import"./index-CgzoDGXe.js";import"./fillDefinitions-D4D1ctI8.js";import"./CartesianChart-D06Ksf-z.js";import"./chartDataContext-C_48pjhs.js";import"./CategoricalChart-DvdJLOEG.js";import"./getRadiusAndStrokeWidthFromDot-CuchiQM2.js";import"./Layer-Dhd6qB_4.js";import"./dataEntryStyles-D8gmWJAH.js";import"./Label-Bki_M3De.js";import"./Text-DScYN5Jc.js";import"./ZIndexLayer-DBn4yI0J.js";import"./ActivePoints-D70qAi7-.js";import"./Dot-BVrwjp3Z.js";import"./types-vgBtEILQ.js";import"./activeStyles-fEbFyB0x.js";import"./useAnimationId-D26d14i4.js";import"./Symbols-DlWu-Eq9.js";import"./symbol-EE7LIu8N.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CM7EV7p8.js";import"./ActiveShapeUtils-DStI7q4C.js";import"./Curve-BHwcHsn4.js";import"./step-CaF2SAdP.js";import"./useEffectiveDataKey-Cr_1usDh.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
