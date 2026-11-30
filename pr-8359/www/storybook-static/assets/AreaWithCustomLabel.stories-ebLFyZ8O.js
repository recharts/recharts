import{R as r}from"./iframe-De6ixBlQ.js";import{R as c}from"./zIndexSlice-CPUpv7mz.js";import{C as d}from"./ComposedChart-Cr-HCLym.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BIrGw-_-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CxtH85yf.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C6GANHpM.js";import"./index-a7LkD3TA.js";import"./index-COXk3YXK.js";import"./RechartsWrapper-BGaVVsOx.js";import"./axisSelectors-CIJ_M7Ag.js";import"./polarAxisSelectors-DKVk6D_7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-tr8OMB99.js";import"./index-ClmbjtjF.js";import"./index-Ckzvqs9s.js";import"./renderedTicksSlice-B1QMItVY.js";import"./index-BEwZwLoB.js";import"./fillDefinitions-CeYlGS3E.js";import"./CartesianChart-BSKbGFvw.js";import"./chartDataContext-Cks4JwNB.js";import"./CategoricalChart-IrJt1uCU.js";import"./getRadiusAndStrokeWidthFromDot-BsvLm7xT.js";import"./Layer-CXOHQknq.js";import"./dataEntryStyles-D6fFmwbe.js";import"./Label-CR2EuxdA.js";import"./Text-BNoMOoec.js";import"./ZIndexLayer-B70XrTLG.js";import"./ActivePoints-BgPGY9lH.js";import"./Dot-DvGQ7gao.js";import"./types-7n56HYB-.js";import"./activeStyles-CWYsPoZO.js";import"./useAnimationId-CacLCVJo.js";import"./Symbols-kEG3Znr-.js";import"./symbol-CIjqThw7.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CZKnDe4J.js";import"./ActiveShapeUtils-BbzGabfA.js";import"./Curve-WaAczhUF.js";import"./step-V-WsPLN1.js";import"./useZoomAwareAnimation-BUEC4QAa.js";import"./useEffectiveDataKey-Det62Cri.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
