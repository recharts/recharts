import{R as r}from"./iframe-DHWBvlXi.js";import{R as c}from"./zIndexSlice-BcGk3Fc4.js";import{C as d}from"./ComposedChart-DAaqcA2r.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BMz_V1c3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bqqk4yoz.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B-q2SgOJ.js";import"./index-DBEH4e3K.js";import"./index-BMhYwxbm.js";import"./RechartsWrapper-XmiohhEx.js";import"./axisSelectors-BBOtORug.js";import"./polarAxisSelectors-BI5UiJ8r.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6iGtTLG.js";import"./index-fcwDqutU.js";import"./index-HTPsjNQo.js";import"./renderedTicksSlice-Dz8vjfaZ.js";import"./index-BakEhIlh.js";import"./fillDefinitions-DKQklaKS.js";import"./CartesianChart-Dolvc4yk.js";import"./chartDataContext-BgXFJGzY.js";import"./CategoricalChart-DqpgQ3rE.js";import"./getRadiusAndStrokeWidthFromDot-cjkR2GPc.js";import"./Layer-C0o-r4cQ.js";import"./dataEntryStyles-DeeYz7o-.js";import"./Label-Ce3j4fvX.js";import"./Text-BlFB4WQf.js";import"./ZIndexLayer--aAicxP1.js";import"./ActivePoints-CWemPrK4.js";import"./Dot-DbvtmlZO.js";import"./types-D3yZF-f4.js";import"./activeStyles-Dvi_WpPF.js";import"./useAnimationId-BJhcgvzm.js";import"./Symbols-G-X1PO2k.js";import"./symbol-BA_r60ES.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DbLQWiWM.js";import"./ActiveShapeUtils-CPGmVZf5.js";import"./Curve-DW3j8fJg.js";import"./step-CeNzJbxg.js";import"./useZoomAwareAnimation-DFB_N62P.js";import"./useEffectiveDataKey-CpI260r0.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
